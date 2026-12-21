#!/usr/bin/env node
// Screenshot sample pages with headless Chrome on macOS. Needs Node 22 or later.
//   node shoot.mjs 2017-angled-gradient [more-slugs...]
// Reads <slug>.html in this folder and writes <slug>.jpg: the first 1440x900 screen.
// A slug with a slash in it is a path to an HTML file anywhere: node shoot.mjs ../../samples/page.html
// --width=390 and --height=3000 change the screen size.
// It captures at 2x and scales down, so text stays sharp.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const args = process.argv.slice(2);
const size = (name, fallback) => Number((args.find((a) => a.startsWith(`--${name}=`)) || '').split('=')[1]) || fallback;
const WIDTH = size('width', 1440);
const HEIGHT = size('height', 900);
const slugs = args.filter((a) => !a.startsWith('--'));
// The file path without its extension.
const baseOf = (slug) => (slug.includes('/') ? resolve(slug.replace(/\.html$/, '')) : join(here, slug));

if (!slugs.length) {
  console.error('usage: node shoot.mjs <slug> [more-slugs...]');
  process.exit(1);
}
for (const slug of slugs) {
  if (!existsSync(`${baseOf(slug)}.html`)) {
    console.error(`missing ${slug}.html`);
    process.exit(1);
  }
}

const tmp = mkdtempSync(join(tmpdir(), 'shoot-'));
const proc = spawn(chrome, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'profile')}`,
  '--no-first-run', '--hide-scrollbars', '--disable-gpu', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

let failed = false;
try {
  // Chrome prints its DevTools address on stderr once it is ready.
  const address = await new Promise((resolve, reject) => {
    let text = '';
    proc.stderr.on('data', (chunk) => {
      text += chunk;
      const found = text.match(/DevTools listening on (ws:\/\/\S+)/);
      if (found) resolve(found[1]);
    });
    proc.on('exit', () => reject(new Error('Chrome exited before it was ready')));
    setTimeout(() => reject(new Error('Chrome did not start in 30 seconds')), 30000);
  });

  const socket = new WebSocket(address);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error('could not connect to Chrome'));
  });

  let lastId = 0;
  const replies = new Map();
  const listeners = [];
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && replies.has(message.id)) {
      const { resolve, reject } = replies.get(message.id);
      replies.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    for (const listener of [...listeners]) {
      if (listener.method === message.method && listener.sessionId === message.sessionId) {
        listeners.splice(listeners.indexOf(listener), 1);
        listener.resolve(message.params);
      }
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++lastId;
    replies.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const once = (method, sessionId) => new Promise((resolve) => listeners.push({ method, sessionId, resolve }));
  const within = (promise, ms, message) => Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms)),
  ]);

  for (const slug of slugs) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    await send('Page.enable', {}, sessionId);
    await send('Emulation.setDeviceMetricsOverride',
      { width: WIDTH, height: HEIGHT, deviceScaleFactor: 2, mobile: false }, sessionId);

    // Virtual time runs the page's first 8 seconds at once and waits for fonts to load.
    const loaded = once('Page.loadEventFired', sessionId);
    await send('Page.navigate', { url: pathToFileURL(`${baseOf(slug)}.html`).href }, sessionId);
    await within(loaded, 30000, `${slug} did not load`);
    const settled = once('Emulation.virtualTimeBudgetExpired', sessionId);
    await send('Emulation.setVirtualTimePolicy',
      { policy: 'pauseIfNetworkFetchesPending', budget: 8000 }, sessionId);
    await within(settled, 30000, `${slug} did not settle`);
    // CSS animations do not follow virtual time. Hold each one at the same 8 second mark.
    await send('Runtime.evaluate', {
      expression: 'document.getAnimations().forEach((a) => { try { a.currentTime = 8000; a.pause(); } catch (e) {} })',
    }, sessionId);

    const { data } = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
    }, sessionId);
    await send('Target.closeTarget', { targetId });

    const png = join(tmp, `${basename(baseOf(slug))}.png`);
    writeFileSync(png, Buffer.from(data, 'base64'));
    execFileSync('sips', ['--resampleWidth', String(WIDTH), '-s', 'format', 'jpeg', '-s', 'formatOptions', '85',
      png, '--out', `${baseOf(slug)}.jpg`], { stdio: 'ignore' });
    console.log(`${basename(baseOf(slug))}.jpg`);
  }
  socket.close();
} catch (error) {
  failed = true;
  console.error(error.message);
} finally {
  proc.kill();
  await new Promise((resolve) => setTimeout(resolve, 300));
  rmSync(tmp, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
