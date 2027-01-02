#!/usr/bin/env node
// Builds the static site into site/dist from the Markdown prompts and their samples.
//   cd site && npm install && node build.mjs
// Thumbnails are made with sips, so the build needs macOS. Share images and videos need Google Chrome and ffmpeg.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { makeShare } from './share.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const dist = join(here, 'dist');
const REPO = 'https://github.com/natemcguire/nates-software-prompts';
const FORGE = 'https://forge.nates-software.com/nate/nates-software-prompts';
const SITE = 'https://nates-software-prompts.pages.dev';
const SITE_NAME = "Nate's Software Prompts";

const WRITING = ['business-writing', 'anti-slop-writing', 'creative-writing-without-slop', 'readme-writing', 'business-ux-writing', 'slack-prompt', 'social-media-posts'];
const DESIGN = ['business-dashboard', 'enterprise-dashboard', 'the-list', 'creative-advertising', 'visual-style-guide', 'style-guide-example'];
const SOFTWARE = ['web-application-setup', 'stop-anthropic-spyware'];
const VISUAL = ['graphical-excellence', 'graphical-integrity', 'data-ink', 'chart-critique', 'time-series',
  'relational-graphics', 'data-maps', 'small-multiples', 'tables', 'words-and-graphics', 'sparklines'];
const ERAS = readdirSync(join(root, 'web-eras')).filter((f) => /^\d{4}-.*\.md$/.test(f)).map((f) => f.slice(0, -3)).sort();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = (s) => marked.parseInline(s);

// Markdown to HTML, with links to other prompts pointed at their pages.
function render(md) {
  return marked.parse(md, { gfm: true })
    .replace(/href="(?!https?:|#|mailto:)([^"]*?)README\.md"/g, 'href="$1index.html"')
    .replace(/href="(?!https?:|#|mailto:)([^"]*?)\.md"/g, 'href="$1.html"')
    .replace(/href="(?!https?:|#|mailto:)([^"]*?)\/"/g, 'href="$1/index.html"')
    .replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/<a href="(https?:[^"]+)"/g, '<a href="$1" rel="noopener"');
}

// One prompt file: its title, its one-line use, its sample image and the text to copy.
function load(folder, slug) {
  const text = readFileSync(join(root, folder, `${slug}.md`), 'utf8');
  const cut = text.indexOf('\n---\n');
  const head = cut === -1 ? text : text.slice(0, cut);
  let body = cut === -1 ? text.slice(text.indexOf('\n') + 1).trim() : text.slice(cut + 5).trim();
  // A prompt kept whole in one code block is plain text: the page shows it as written and the button copies the text without the fence.
  const fenced = body.match(/^(`{3,}|~{3,})[^\n]*\n([\s\S]*)\n\1$/);
  const plain = Boolean(fenced) && !fenced[2].split('\n').some((line) => line.startsWith(fenced[1]));
  if (plain) body = fenced[2];
  const blocks = head.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const fullTitle = blocks.shift().replace(/^#\s+/, '');
  const title = fullTitle.replace(/\s+Prompt$/, '');
  let use = '';
  let image = null;
  let how = '';
  const extra = [];
  for (const block of blocks) {
    const img = block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (img) image = { alt: img[1], src: img[2] };
    else if (/below the line/.test(block)) how = block;
    else if (!use && cut !== -1) use = block;
    else if (cut !== -1) extra.push(block);
  }
  const year = folder === 'web-eras' ? slug.slice(0, 4) : '';
  const name = year ? title.replace(/^\d{4}\s+/, '') : title;
  const sample = existsSync(join(root, folder, 'samples', `${slug}.html`)) ? `samples/${slug}.html` : '';
  if (!image && sample) image = { alt: `Sample built from the ${name} prompt`, src: `samples/${slug}.jpg` };
  return { folder, slug, title, name, year, use, how, extra, image, sample, body, plain, isPrompt: cut !== -1 };
}

const pages = {
  writing: WRITING.map((s) => load('', s)),
  design: DESIGN.map((s) => load('', s)),
  software: SOFTWARE.map((s) => load('', s)),
  eras: ERAS.map((s) => load('web-eras', s)),
  visual: VISUAL.map((s) => load('visual-display', s)),
};
const promptCount = [...pages.writing, ...pages.design, ...pages.software, ...pages.eras, ...pages.visual].filter((p) => p.isPrompt).length;

// ---------------------------------------------------------------- templates
// The look follows business-dashboard.md: white page, thin left sidebar, hairlines. It keeps the larger light headings.
const NAV = [
  ['overview', 'Overview', 'index.html'],
  ['writing', 'Writing', 'index.html#writing'],
  ['design', 'Design', 'index.html#design'],
  ['software', 'Software', 'index.html#software'],
  ['web-eras', 'Web design by year', 'web-eras/index.html'],
  ['visual-display', 'Data graphics', 'visual-display/index.html'],
];

// Everything a shared link and a search engine read. `share` names the image and video in dist/share.
function meta({ title, description, path, share, alt }) {
  const media = `${SITE}/share/${share}`;
  return `<link rel="canonical" href="${SITE}${path}">
<meta property="og:site_name" content="${esc(SITE_NAME)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${media}.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta property="og:video" content="${media}.mp4">
<meta property="og:video:secure_url" content="${media}.mp4">
<meta property="og:video:type" content="video/mp4">
<meta property="og:video:width" content="1200">
<meta property="og:video:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${media}.png">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`;
}
const shareKey = (p) => `${p.folder ? `${p.folder}-` : ''}${p.slug}`;
const plainUse = (p) => (p.use || 'A finished style guide made with the visual style guide prompt.').replace(/[`*]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
const useLine = (p) => { const t = plainUse(p).replace(/^Use this (for|to) /, ''); return t[0].toUpperCase() + t.slice(1); };
const sectionName = (p) => (p.folder === 'web-eras' ? `Web design, ${p.year}` : p.folder === 'visual-display' ? 'Data graphics'
  : WRITING.includes(p.slug) ? 'Writing' : SOFTWARE.includes(p.slug) ? 'Software' : 'Design');

function shell({ title, shareTitle, description, path, share = 'home', noindex = false, depth, content, active = '', home = false }) {
  const up = '../'.repeat(depth);
  const links = NAV.map(([key, label, href]) => {
    const to = home && key !== 'overview' ? `#${key}` : home ? '#top' : `${up}${href}`;
    return `<a href="${to}" data-nav="${key}"${key === active ? ' aria-current="true"' : ''}>${label}</a>`;
  }).join('\n      ');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#ffffff">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}${meta({ title: shareTitle, description, path, share, alt: `${shareTitle}. ${description}` })}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300..600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body id="top"${home ? ' data-home' : ''}>
<a class="skip" href="#main">Skip to the content</a>
<aside class="side">
  <div class="side-in">
    <a class="brand" href="${up}index.html">Nate's Software<span>Prompts</span></a>
    <nav aria-label="Sections">
      ${links}
    </nav>
    <div class="side-links">
      <a class="side-out" href="${FORGE}" rel="noopener">Self-hosted GitForge</a>
      <a class="side-out" href="${REPO}" rel="noopener">GitHub</a>
    </div>
  </div>
</aside>
<div class="page">
<main id="main">
${content}
</main>
<footer class="foot">
  <p>${promptCount} prompts as Markdown files. Every company, person and number in the samples is invented.</p>
  <p>Self-hosted on <a href="${FORGE}" rel="noopener">GitForge</a> and mirrored on <a href="${REPO}" rel="noopener">GitHub</a>.</p>
  <p><code>git clone ${REPO}.git</code></p>
</footer>
</div>
<script src="${up}assets/site.js" defer></script>
</body>
</html>
`;
}

const thumb = (p) => `thumbs/${p.folder ? `${p.folder}-` : ''}${p.slug}.jpg`;
// "Use this for proposals and memos." reads as "Proposals and memos." in a table.
const useFor = (p) => {
  const text = (p.use || 'A finished style guide made with the visual style guide prompt.').replace(/^Use this (for|to) /, '');
  return inline(text[0].toUpperCase() + text.slice(1));
};

// A card: the sample image in a hairline frame, with its name under it.
function card(p, up, hrefBase) {
  return `<a class="card" href="${hrefBase}${p.slug}.html">
  <img src="${up}${thumb(p)}" width="720" height="450" loading="lazy" alt="${esc(p.image.alt)}">
  <span class="card-name">${esc(p.name)}</span>
  ${p.year ? `<span class="card-note">${p.year}</span>` : ''}
</a>`;
}

function listTable(list, hrefBase) {
  return `<div class="table-wrap"><table class="list">
  <thead><tr><th>Prompt</th><th>Use it for</th></tr></thead>
  <tbody>
    ${list.map((p) => `<tr><td><a href="${hrefBase}${p.slug}.html">${esc(p.name)}</a></td><td>${useFor(p)}</td></tr>`).join('\n    ')}
  </tbody>
</table></div>`;
}

function home() {
  const [bd, ed, ...restDesign] = pages.design;
  const writingSampled = pages.writing.filter((p) => p.sample);
  const samples = [...pages.writing, ...pages.design, ...pages.eras, ...pages.visual].filter((p) => p.sample).length;
  const content = `
<header class="top">
  <p class="eyebrow">Prompt library</p>
  <h1>Prompts for writing, design and software</h1>
  <p class="point">${promptCount} prompts for Claude, ChatGPT or any other AI tool. Open one, copy it, paste it in and fill in the brief. ${samples} of them come with a sample of the work they produce.</p>
  <div class="stats">
    <div><span class="stat-label">Prompts</span><span class="stat-value">${promptCount}</span><span class="stat-note">Markdown files</span></div>
    <div><span class="stat-label">Web design styles</span><span class="stat-value">${pages.eras.length}</span><span class="stat-note">2006 to 2025</span></div>
    <div><span class="stat-label">Data graphics</span><span class="stat-value">${pages.visual.length}</span><span class="stat-note">After Tufte</span></div>
    <div><span class="stat-label">Sample pages</span><span class="stat-value">${samples}</span><span class="stat-note">Built from the prompts</span></div>
  </div>
</header>

<section class="sec" id="writing">
  <p class="eyebrow">Writing</p>
  <h2>Prose that reads as plain and specific</h2>
  <p class="lede">${pages.writing.length} prompts for business documents, everyday prose, persuasive data stories, project READMEs, software copy, Slack messages and social media posts.</p>
  ${writingSampled.length ? `<div class="cards cards-2">
    ${writingSampled.map((p) => `<a class="card" href="${p.slug}.html">
      <img src="samples/${p.slug}.jpg" width="1440" height="900" loading="lazy" alt="${esc(p.image.alt)}">
      <span class="card-name">${esc(p.name)}</span>
      <span class="card-note">${useFor(p)}</span>
    </a>`).join('\n    ')}
  </div>` : ''}
  ${listTable(pages.writing, '')}
</section>

<section class="sec" id="design">
  <p class="eyebrow">Design</p>
  <h2>Dashboards, style guides and advertising</h2>
  <p class="lede">The two dashboard prompts come with a sample screen.</p>
  <div class="cards cards-2">
    ${[bd, ed].map((p) => `<a class="card" href="${p.slug}.html">
      <img src="samples/${p.slug}.jpg" width="1440" height="900" loading="lazy" alt="${esc(p.image.alt)}">
      <span class="card-name">${esc(p.name)}</span>
      <span class="card-note">${useFor(p)}</span>
    </a>`).join('\n    ')}
  </div>
  ${listTable(restDesign, '')}
</section>

<section class="sec" id="software">
  <p class="eyebrow">Software</p>
  <h2>Application setup and machine privacy</h2>
  <p class="lede">For a coding agent that builds a multi-user application or locks down a machine against client telemetry.</p>
  ${listTable(pages.software, '')}
</section>

<section class="sec" id="web-eras">
  <p class="eyebrow">Web design by year</p>
  <h2>${pages.eras.length} styles from 2006 to 2025</h2>
  <p class="lede">Each prompt builds a page in the style of one year. Each image is the first screen of a page built from its prompt.</p>
  <div class="cards">
    ${pages.eras.map((p) => card(p, '', 'web-eras/')).join('\n    ')}
  </div>
  <p class="more"><a href="web-eras/index.html">See each year with its reference sites</a></p>
</section>

<section class="sec" id="visual-display">
  <p class="eyebrow">Data graphics</p>
  <h2>${pages.visual.length} prompts for charts, maps and tables</h2>
  <p class="lede">Each one makes or checks a data graphic by the principles in Edward Tufte's book The Visual Display of Quantitative Information.</p>
  <div class="cards">
    ${pages.visual.map((p) => card(p, '', 'visual-display/')).join('\n    ')}
  </div>
  <p class="more"><a href="visual-display/index.html">See which prompt to start with</a></p>
</section>`;
  return shell({
    title: "Nate's Software Prompts",
    description: `${promptCount} writing, design and software prompts for Claude, ChatGPT or any other AI tool, with the work each one produces.`,
    shareTitle: 'Prompts for writing, design and software', path: '/', depth: 0, content, active: 'overview', home: true,
  });
}

function promptPage(p, list) {
  const depth = p.folder ? 1 : 0;
  const i = list.indexOf(p);
  const prev = list[i - 1];
  const next = list[i + 1];
  const file = `${p.folder ? `${p.folder}/` : ''}${p.slug}.md`;
  const copyLabel = p.isPrompt ? 'Copy the prompt' : 'Copy the guide';
  const section = p.folder === 'web-eras' ? ['web-eras', 'Web design by year', 'index.html']
    : p.folder === 'visual-display' ? ['visual-display', 'Data graphics', 'index.html']
      : WRITING.includes(p.slug) ? ['writing', 'Writing', 'index.html#writing']
        : SOFTWARE.includes(p.slug) ? ['software', 'Software', 'index.html#software'] : ['design', 'Design', 'index.html#design'];
  const how = p.how.replace(/Copy everything below the line into your AI tool\.\s*/, 'Paste it into your AI tool. ').replace(/Copy everything below the line\.?/, 'Copy the prompt.')
    .replace(/Copy the text in the box below the line/, 'Copy the prompt');
  const content = `
<header class="top">
  <p class="eyebrow"><a href="${section[2]}">${section[1]}</a>${p.year ? `, ${p.year}` : ''}</p>
  <h1>${esc(p.name)}</h1>
  ${p.use ? `<p class="point">${inline(p.use)}</p>` : ''}
  <p class="acts">
    <button class="btn btn-main" type="button" data-copy>${copyLabel}</button>
    ${p.sample ? `<a class="btn" href="${p.sample}">Open the sample page</a>` : ''}
    <a class="btn" href="${FORGE}/blob/${file}" rel="noopener">View on self-hosted GitForge</a>
    <a class="btn" href="${REPO}/blob/main/${file}" rel="noopener">View the file on GitHub</a>
  </p>
  ${how ? `<p class="callout">${inline(how)}</p>` : ''}
</header>
${p.image ? `<figure class="plate">
  ${p.sample ? `<a href="${p.sample}">` : ''}<img src="${p.image.src}" width="1440" height="900" alt="${esc(p.image.alt)}">${p.sample ? '</a>' : ''}
  <figcaption>${esc(p.image.alt)}. Every name and number in it is invented.</figcaption>
</figure>` : ''}
<section class="sec sec-read">
  <p class="eyebrow">${p.isPrompt ? 'The prompt' : 'The guide'}</p>
  ${p.extra.length ? `<div class="note">${render(p.extra.join('\n\n'))}</div>` : ''}
  <div class="prose">
${p.plain ? `<pre class="plain">${esc(p.body)}</pre>` : render(p.body)}
  </div>
  <p class="acts acts-end"><button class="btn btn-main" type="button" data-copy>${copyLabel}</button></p>
  <textarea id="raw" hidden>${esc(p.body)}</textarea>
</section>
<nav class="turn" aria-label="More prompts">
  ${prev ? `<a href="${prev.slug}.html"><span>Before</span>${prev.year ? `${prev.year} ` : ''}${esc(prev.name)}</a>` : '<span></span>'}
  ${next ? `<a class="turn-next" href="${next.slug}.html"><span>Next</span>${next.year ? `${next.year} ` : ''}${esc(next.name)}</a>` : '<span></span>'}
</nav>`;
  return shell({ title: `${p.title} | Nate's Software Prompts`, shareTitle: p.title, description: plainUse(p), path: `/${file.slice(0, -3)}`, share: shareKey(p), depth, content, active: section[0] });
}

// A folder page: its cards, then the reference parts of the folder's README.
function folderPage(folder, heading, lede, list, keep) {
  const readme = readFileSync(join(root, folder, 'README.md'), 'utf8');
  const parts = readme.split(/\n(?=## )/).filter((part) => keep.some((k) => part.startsWith(`## ${k}`)));
  const content = `
<header class="top">
  <p class="eyebrow"><a href="../index.html">All prompts</a></p>
  <h1>${heading}</h1>
  <p class="point">${lede}</p>
</header>
<section class="sec sec-first">
  <div class="cards">
    ${list.map((p) => card(p, '../', '')).join('\n    ')}
  </div>
</section>
<section class="sec">
  <div class="prose prose-wide">
${render(parts.join('\n'))}
  </div>
</section>`;
  return shell({ title: `${heading} | Nate's Software Prompts`, shareTitle: heading, description: lede, path: `/${folder}/`, share: folder, depth: 1, content, active: folder });
}

// A sample page as built, plus the tags a shared link needs. The file in the repo stays free of them.
function samplePage(folder, file) {
  const slug = file.slice(0, -5);
  const p = [...pages.writing, ...pages.design, ...pages.eras, ...pages.visual].find((q) => q.slug === slug && join(q.folder, 'samples') === folder);
  let html = readFileSync(join(root, folder, file), 'utf8');
  if (!p) throw new Error(`${folder}/${file} has no prompt`);
  const title = `${p.title} sample`;
  const description = `A sample page built from the ${p.title} prompt. Every name and number in it is invented.`;
  const add = [meta({ title, description, path: `/${folder}/${slug}`, share: shareKey(p), alt: `${p.title}. ${plainUse(p)}` })];
  if (!/<title>/i.test(html)) add.unshift(`<title>${esc(title)}</title>`);
  if (!/name="description"/i.test(html)) add.unshift(`<meta name="description" content="${esc(description)}">`);
  if (!/name="theme-color"/i.test(html)) add.unshift('<meta name="theme-color" content="#ffffff">');
  if (!/name="viewport"/i.test(html)) add.unshift('<meta name="viewport" content="width=device-width, initial-scale=1">');
  if (!/<html[^>]* lang=/i.test(html) || !/<\/head>/i.test(html)) throw new Error(`${folder}/${file} needs a lang and a head`);
  return html.replace(/<\/head>/i, () => `${add.join('\n')}\n</head>`);
}

// ---------------------------------------------------------------- write
rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'assets'), { recursive: true });
mkdirSync(join(dist, 'thumbs'), { recursive: true });
cpSync(join(here, 'site.css'), join(dist, 'assets', 'site.css'));
cpSync(join(here, 'site.js'), join(dist, 'assets', 'site.js'));

// Sample pages and images keep their paths, so links inside the prompts still work.
for (const folder of ['samples', 'web-eras/samples', 'visual-display/samples']) {
  mkdirSync(join(dist, folder), { recursive: true });
  for (const f of readdirSync(join(root, folder))) {
    if (/\.jpg$/.test(f)) cpSync(join(root, folder, f), join(dist, folder, f));
    if (/\.html$/.test(f)) writeFileSync(join(dist, folder, f), samplePage(folder, f));
  }
}

const cache = join(here, 'node_modules', '.thumbs');
mkdirSync(cache, { recursive: true });
for (const p of [...pages.writing, ...pages.design, ...pages.eras, ...pages.visual]) {
  if (!p.image) continue;
  const src = join(root, p.folder, p.image.src);
  const name = thumb(p).slice('thumbs/'.length);
  const kept = join(cache, name);
  if (!existsSync(kept) || statSync(kept).mtimeMs < statSync(src).mtimeMs) {
    execFileSync('sips', ['--resampleWidth', '720', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', src, '--out', kept], { stdio: 'ignore' });
  }
  cpSync(kept, join(dist, 'thumbs', name));
}

writeFileSync(join(dist, 'index.html'), home());
for (const p of pages.writing) writeFileSync(join(dist, `${p.slug}.html`), promptPage(p, pages.writing));
for (const p of pages.design) writeFileSync(join(dist, `${p.slug}.html`), promptPage(p, pages.design));
for (const p of pages.software) writeFileSync(join(dist, `${p.slug}.html`), promptPage(p, pages.software));
for (const p of pages.eras) writeFileSync(join(dist, 'web-eras', `${p.slug}.html`), promptPage(p, pages.eras));
for (const p of pages.visual) writeFileSync(join(dist, 'visual-display', `${p.slug}.html`), promptPage(p, pages.visual));
writeFileSync(join(dist, 'web-eras', 'index.html'), folderPage('web-eras', 'Web design by year',
  `${pages.eras.length} prompts that each build a web page in the style of one year, from 2006 to 2025.`, pages.eras, ['Prompts', 'Notes']));
writeFileSync(join(dist, 'visual-display', 'index.html'), folderPage('visual-display', 'Data graphics',
  `${pages.visual.length} prompts that make or check a data graphic by the principles in Edward Tufte's book The Visual Display of Quantitative Information.`,
  pages.visual, ['Which one to use', 'Prompts', 'Notes']));
writeFileSync(join(dist, '404.html'), shell({
  title: "Page not found | Nate's Software Prompts", shareTitle: 'Page not found', description: 'This page does not exist.', path: '/', noindex: true, depth: 0,
  content: `<header class="top"><p class="eyebrow">Not found</p><h1>This page does not exist</h1><p class="point">The prompt may have been renamed.</p><p class="acts"><a class="btn btn-main" href="/">See all the prompts</a></p></header>`,
}).replace(/(href|src)="(assets\/|index\.html|web-eras\/|visual-display\/)/g, '$1="/$2'));

const all = [...pages.writing, ...pages.design, ...pages.software, ...pages.eras, ...pages.visual];
const samplesOf = (list) => list.filter((p) => p.image).map((p) => join(root, p.folder, p.image.src));
const mixed = samplesOf(pages.eras).flatMap((f, i) => (i % 5 === 0 ? [f, samplesOf(pages.visual)[i / 5]] : [])).filter(Boolean);
const made = await makeShare([
  { key: 'home', eyebrow: `${promptCount} prompts`, title: 'Prompts for writing, design and software', line: 'For Claude, ChatGPT or any other AI tool. Open one, copy it and paste it in.', grid: mixed },
  { key: 'web-eras', eyebrow: `${pages.eras.length} prompts`, title: 'Web design by year', line: 'Each one builds a web page in the style of one year, from 2006 to 2025.', grid: samplesOf(pages.eras) },
  { key: 'visual-display', eyebrow: `${pages.visual.length} prompts`, title: 'Data graphics', line: 'Charts, maps and tables by the principles in Edward Tufte\'s book.', grid: samplesOf(pages.visual) },
  ...all.map((p) => ({ key: shareKey(p), eyebrow: sectionName(p), title: p.name, line: useLine(p), ...(p.image ? { image: join(root, p.folder, p.image.src) } : { text: p.body.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') }) })),
], (size) => `<!doctype html><style>body{margin:0;width:${size}px;height:${size}px;background:#4c5fe0;color:#fff;display:grid;place-items:center;font:600 ${Math.round(size * 0.62)}px/1 "Hanken Grotesk",-apple-system,sans-serif}</style><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@600&display=swap">N`,
join(here, 'node_modules', '.share'), dist);

const paths = ['/', '/web-eras/', '/visual-display/', ...all.map((p) => `/${p.folder ? `${p.folder}/` : ''}${p.slug}`), ...all.filter((p) => p.sample).map((p) => `/${p.folder ? `${p.folder}/` : ''}samples/${p.slug}`)];
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);

console.log(`${made} share images and videos made, the rest kept`);
console.log(`${promptCount} prompts, ${readdirSync(dist, { recursive: true }).length} files in site/dist`);
