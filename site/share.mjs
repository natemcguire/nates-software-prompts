// Makes what a link shows when it is shared: a 1200x630 PNG and a 6 second silent loop whose first frame is that PNG.
// The left half holds the title. The right half is a sample or the prompt text, which moves slowly and comes back.
// Needs Google Chrome and ffmpeg. Results are kept in node_modules/.share and remade when their content changes.
import { execFile, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const self = readFileSync(fileURLToPath(import.meta.url));
const chromePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1200, H = 630, PANEL = 620, X = W - PANEL, SECONDS = 6;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const css = `@import url("https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300..600&display=swap");
*{box-sizing:border-box}body{margin:0;background:#fff;color:#1e1e2a;font:400 20px/1.5 "Hanken Grotesk",-apple-system,sans-serif;-webkit-font-smoothing:antialiased}`;

const cardHtml = (c) => `<!doctype html><meta charset="utf-8"><style>${css}
.l{position:absolute;left:0;top:0;width:${X}px;height:${H}px;padding:56px 48px 52px 60px;border-right:1px solid #e3e3ec;display:flex;flex-direction:column}
.e{color:#3a4bc4;font-size:21px;font-weight:500}h1{font-weight:300;font-size:68px;line-height:1.06;letter-spacing:-.02em;margin:18px 0 22px;overflow-wrap:break-word}
p{margin:0;color:#5c5d70;font-size:24px;line-height:1.42;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.b{margin-top:auto;font-weight:600;font-size:21px}</style>
<div class="l"><div class="e">${esc(c.eyebrow)}</div><h1>${esc(c.title)}</h1><p>${esc(c.line)}</p><div class="b">Nate's Software Prompts</div></div>
<script>const h=document.querySelector('h1');let s=68;while(s>38&&(h.offsetHeight>s*1.06*3+2||h.scrollWidth>h.clientWidth)){s-=2;h.style.fontSize=s+'px'}</script>`;

function panel(c) {
  const url = (f) => pathToFileURL(f).href;
  if (c.image) return { w: 1008, h: H, html: `<!doctype html><meta charset="utf-8"><style>${css}img{display:block;width:1008px;height:${H}px}</style><img src="${url(c.image)}">` };
  if (c.grid) return { w: PANEL, h: 1080, html: `<!doctype html><meta charset="utf-8"><style>${css}body{background:#f7f7fb}.g{padding:26px;display:grid;grid-template-columns:1fr 1fr;gap:18px}img{display:block;width:100%;border:1px solid #e3e3ec;border-radius:8px}</style><div class="g">${c.grid.slice(0, 12).map((f) => `<img src="${url(f)}">`).join('')}</div>` };
  return { w: PANEL, h: 1000, html: `<!doctype html><meta charset="utf-8"><style>${css}body{background:#f7f7fb;height:1000px;overflow:hidden}pre{margin:34px 34px 0;padding:30px 32px;height:1100px;overflow:hidden;background:#fff;border:1px solid #e3e3ec;border-radius:12px;font:400 19px/1.55 "Hanken Grotesk",sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}</style><pre>${esc(c.text.slice(0, 2600))}</pre>` };
}

async function browser(tmp) {
  const proc = spawn(chromePath, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(tmp, 'profile')}`,
    '--no-first-run', '--hide-scrollbars', '--disable-gpu', '--allow-file-access-from-files', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const address = await new Promise((ok, no) => {
    let text = '';
    proc.stderr.on('data', (d) => { text += d; const m = text.match(/DevTools listening on (ws:\/\/\S+)/); if (m) ok(m[1]); });
    proc.on('exit', () => no(new Error('Chrome exited before it was ready')));
    setTimeout(() => no(new Error('Chrome did not start in 30 seconds')), 30000).unref();
  });
  const socket = new WebSocket(address);
  await new Promise((ok, no) => { socket.onopen = ok; socket.onerror = () => no(new Error('could not connect to Chrome')); });
  let last = 0; const waiting = new Map(); const loads = new Map();
  socket.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
    else if (m.method === 'Page.loadEventFired') loads.get(m.sessionId)?.();
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
    const id = ++last; waiting.set(id, { ok, no }); socket.send(JSON.stringify({ id, method, params, sessionId }));
    setTimeout(() => waiting.delete(id) && no(new Error(`${method} timed out`)), 30000).unref();
  });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, sessionId);
  return {
    async shot(html, w, h, out) {
      const page = join(tmp, 'page.html'); writeFileSync(page, html);
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }, sessionId);
      const loaded = new Promise((ok, no) => { loads.set(sessionId, ok); setTimeout(() => no(new Error(`${out} did not load`)), 30000).unref(); });
      await send('Page.navigate', { url: pathToFileURL(page).href }, sessionId);
      await loaded;
      await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => 1)', awaitPromise: true }, sessionId);
      const { data } = await send('Page.captureScreenshot', { format: 'png' }, sessionId);
      writeFileSync(out, Buffer.from(data, 'base64'));
    },
    async close() { socket.close(); const gone = new Promise((ok) => proc.on('exit', ok)); proc.kill(); await gone; },
  };
}

export async function makeShare(cards, icon, cache, dist) {
  mkdirSync(cache, { recursive: true }); mkdirSync(join(dist, 'share'), { recursive: true });
  const jobs = cards.map((c) => {
    const h = createHash('sha256').update(self).update(JSON.stringify([c.eyebrow, c.title, c.line, c.text || '']));
    for (const f of [c.image, ...(c.grid || [])].filter(Boolean)) h.update(readFileSync(f));
    return { ...c, kept: join(cache, `${c.key}-${h.digest('hex').slice(0, 12)}`) };
  });
  const icons = [['favicon.png', 48], ['apple-touch-icon.png', 180]];
  const todo = jobs.filter((j) => !existsSync(`${j.kept}.png`) || !existsSync(`${j.kept}.mp4`));
  const needIcons = icons.some(([n]) => !existsSync(join(cache, n)));
  if (todo.length || needIcons) {
    const tmp = mkdtempSync(join(tmpdir(), 'share-'));
    try {
      const b = await browser(tmp);
      try {
        for (const [name, size] of icons) await b.shot(icon(size), size, size, join(cache, name));
        for (const [i, j] of todo.entries()) {
          j.p = panel(j); j.base = join(tmp, `${i}-card.png`); j.side = join(tmp, `${i}-side.png`);
          await b.shot(cardHtml(j), W, H, j.base);
          await b.shot(j.p.html, j.p.w, j.p.h, j.side);
        }
      } finally { await b.close(); }
      const queue = [...todo.entries()];
      await Promise.all([1, 2, 3].map(async () => {
        for (let next; (next = queue.shift());) {
          const [i, j] = next;
          const move = (d) => (d ? `${d}*(1-cos(2*PI*t/${SECONDS}))/2` : '0');
          const place = (xe, ye) => `[1:v]crop=${PANEL}:${H}:x='${xe}':y='${ye}'[s];[0:v][s]overlay=${X}:0:format=gbrp`;
          await run('ffmpeg', ['-v', 'error', '-y', '-i', j.base, '-i', j.side, '-filter_complex', `${place('0', '0')},format=rgb24`, '-frames:v', '1', join(tmp, `${i}.png`)]);
          await run('ffmpeg', ['-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-t', String(SECONDS), '-i', j.base, '-loop', '1', '-framerate', '30', '-t', String(SECONDS), '-i', j.side,
            '-filter_complex', `${place(move(j.p.w - PANEL), move(j.p.h - H))},format=yuv420p`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-threads', '2', '-an', '-movflags', '+faststart', join(tmp, `${i}.mp4`)]);
          for (const ext of ['png', 'mp4']) { copyFileSync(join(tmp, `${i}.${ext}`), `${j.kept}.part`); renameSync(`${j.kept}.part`, `${j.kept}.${ext}`); }
        }
      }));
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
  for (const j of jobs) for (const ext of ['png', 'mp4']) copyFileSync(`${j.kept}.${ext}`, join(dist, 'share', `${j.key}.${ext}`));
  for (const [n] of icons) copyFileSync(join(cache, n), join(dist, n));
  return todo.length;
}
