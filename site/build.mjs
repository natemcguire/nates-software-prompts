#!/usr/bin/env node
// Builds the static site into site/dist from the Markdown prompts and their samples.
//   cd site && npm install && node build.mjs
// Thumbnails are made with sips, so the build needs macOS.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const dist = join(here, 'dist');
const REPO = 'https://github.com/natemcguire/nates-software-prompts';

const WRITING = ['business-writing', 'anti-slop-writing', 'readme-writing'];
const DESIGN = ['business-dashboard', 'enterprise-dashboard', 'creative-advertising', 'visual-style-guide', 'style-guide-example'];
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
  const body = cut === -1 ? text.slice(text.indexOf('\n') + 1).trim() : text.slice(cut + 5).trim();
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
  return { folder, slug, title, name, year, use, how, extra, image, sample, body, isPrompt: cut !== -1 };
}

const pages = {
  writing: WRITING.map((s) => load('', s)),
  design: DESIGN.map((s) => load('', s)),
  eras: ERAS.map((s) => load('web-eras', s)),
  visual: VISUAL.map((s) => load('visual-display', s)),
};
const promptCount = [...pages.writing, ...pages.design, ...pages.eras, ...pages.visual].filter((p) => p.isPrompt).length;

// ---------------------------------------------------------------- templates
function shell({ title, description, depth, content, bodyClass = '' }) {
  const up = '../'.repeat(depth);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..800;1,6..96,400..800&family=Courier+Prime:wght@400;700&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to the content</a>
<header class="bar">
  <a class="brand" href="${up}index.html"><span>Nate's Software</span> Prompts</a>
  <nav aria-label="Sections">
    <a href="${up}index.html#writing">Writing</a>
    <a href="${up}index.html#design">Design</a>
    <a href="${up}web-eras/index.html">Web by year</a>
    <a href="${up}visual-display/index.html">Data graphics</a>
    <a class="bar-out" href="${REPO}" rel="noopener">GitHub</a>
  </nav>
</header>
<main id="main">
${content}
</main>
<footer class="foot">
  <div class="foot-in">
    <p class="foot-name">Nate's Software Prompts</p>
    <p>${promptCount} prompts as Markdown files. Every company, person and number in the samples is invented.</p>
    <pre><code>git clone ${REPO}.git</code></pre>
    <p><a href="${REPO}" rel="noopener">The repository on GitHub</a></p>
  </div>
</footer>
<script src="${up}assets/site.js" defer></script>
</body>
</html>
`;
}

const thumb = (p) => `thumbs/${p.folder ? `${p.folder}-` : ''}${p.slug}.jpg`;

// A proof: the sample image on a white card, with its name under it.
function proof(p, up, hrefBase) {
  const label = p.year ? `<b>${p.year}</b> ${esc(p.name)}` : esc(p.name);
  return `<a class="proof" href="${hrefBase}${p.slug}.html">
  <img src="${up}${thumb(p)}" width="720" height="450" loading="lazy" alt="${esc(p.image.alt)}">
  <span class="proof-cap">${label}</span>
</a>`;
}

function row(p, hrefBase) {
  return `<a class="row" href="${hrefBase}${p.slug}.html">
  <span class="row-name">${esc(p.name)}</span>
  <span class="row-use">${inline(p.use || 'A finished style guide made with the visual style guide prompt.')}</span>
  <span class="row-go">${p.isPrompt ? 'Open the prompt' : 'Open the example'}</span>
</a>`;
}

function home() {
  const [bd, ed, ...restDesign] = pages.design;
  const stack = [pages.visual[0], pages.eras.find((p) => p.slug === '2017-angled-gradient'), ed];
  const content = `
<section class="hero">
  <div class="blinds" aria-hidden="true"></div>
  <div class="hero-in">
    <div class="hero-copy">
      <h1>Prompts for writing and design, with the work each one produces.</h1>
      <p class="hero-sub">${promptCount} prompts for Claude, ChatGPT or any other AI tool. Open one, copy it, paste it in and fill in the brief.</p>
      <p class="hero-acts">
        <a class="btn btn-red" href="#writing">Browse the prompts</a>
        <a class="btn btn-line" href="${REPO}" rel="noopener">View on GitHub</a>
      </p>
    </div>
    <div class="hero-board" aria-hidden="true">
      ${stack.map((p, i) => `<img class="pin pin-${i + 1}" src="${thumb(p)}" width="720" height="450" alt="">`).join('\n      ')}
    </div>
  </div>
</section>

<section class="band band-paper" id="writing">
  <div class="band-in">
    <h2>Writing</h2>
    <p class="band-lede">Three prompts for prose that reads as plain and specific.</p>
    <div class="rows">
      ${pages.writing.map((p) => row(p, '')).join('\n      ')}
    </div>
  </div>
</section>

<section class="band band-ivory" id="design">
  <div class="band-in">
    <h2>Design</h2>
    <p class="band-lede">Dashboards, style guides and advertising. The two dashboard prompts come with a sample screen.</p>
    <div class="pair">
      ${[bd, ed].map((p) => `<a class="proof proof-big" href="${p.slug}.html">
        <img src="samples/${p.slug}.jpg" width="1440" height="900" loading="lazy" alt="${esc(p.image.alt)}">
        <span class="proof-cap">${esc(p.name)}</span>
        <span class="proof-use">${inline(p.use)}</span>
      </a>`).join('\n      ')}
    </div>
    <div class="rows">
      ${restDesign.map((p) => row(p, '')).join('\n      ')}
    </div>
  </div>
</section>

<section class="band band-walnut" id="web-eras">
  <div class="band-in">
    <h2>Web design by year</h2>
    <p class="band-lede">${pages.eras.length} prompts, each for a style that defined a year of the web from 2006 to 2025. Each image is the first screen of a page built from its prompt.</p>
    <div class="proofs">
      ${pages.eras.map((p) => proof(p, '', 'web-eras/')).join('\n      ')}
    </div>
    <p class="band-more"><a class="btn btn-line" href="web-eras/index.html">See the years with their reference sites</a></p>
  </div>
</section>

<section class="band band-teal" id="visual-display">
  <div class="band-in">
    <h2>Data graphics</h2>
    <p class="band-lede">${pages.visual.length} prompts that make or check a chart, a map or a table by the principles in Edward Tufte's book The Visual Display of Quantitative Information.</p>
    <div class="proofs proofs-3">
      ${pages.visual.map((p) => proof(p, '', 'visual-display/')).join('\n      ')}
    </div>
    <p class="band-more"><a class="btn btn-line" href="visual-display/index.html">See which prompt to start with</a></p>
  </div>
</section>`;
  return shell({
    title: "Nate's Software Prompts",
    description: `${promptCount} writing and design prompts for Claude, ChatGPT or any other AI tool, with the work each one produces.`,
    depth: 0, content, bodyClass: 'home',
  });
}

function promptPage(p, list) {
  const depth = p.folder ? 1 : 0;
  const up = '../'.repeat(depth);
  const i = list.indexOf(p);
  const prev = list[i - 1];
  const next = list[i + 1];
  const file = `${p.folder ? `${p.folder}/` : ''}${p.slug}.md`;
  const copyLabel = p.isPrompt ? 'Copy the prompt' : 'Copy the guide';
  const section = p.folder === 'web-eras' ? ['Web design by year', 'index.html']
    : p.folder === 'visual-display' ? ['Data graphics', 'index.html']
      : WRITING.includes(p.slug) ? ['Writing', 'index.html#writing'] : ['Design', 'index.html#design'];
  const tone = p.folder === 'visual-display' ? 'head-teal' : 'head-walnut';
  const content = `
<section class="head ${tone}">
  <div class="head-in">
    <p class="crumb"><a href="${section[1]}">${section[0]}</a></p>
    <h1>${p.year ? `<span class="year">${p.year}</span> ` : ''}${esc(p.name)}</h1>
    ${p.use ? `<p class="head-use">${inline(p.use)}</p>` : ''}
    <p class="head-acts">
      <button class="btn btn-red" type="button" data-copy>${copyLabel}</button>
      ${p.sample ? `<a class="btn btn-line" href="${p.sample}">Open the sample page</a>` : ''}
      <a class="btn btn-line" href="${REPO}/blob/main/${file}" rel="noopener">View the file on GitHub</a>
    </p>
    ${p.how ? `<p class="head-how">${inline(p.how.replace(/Copy everything below the line into your AI tool\.\s*/, 'Paste it into your AI tool. ').replace(/Copy everything below the line\.?/, 'Copy the prompt.'))}</p>` : ''}
  </div>
</section>
${p.image ? `<figure class="plate">
  ${p.sample ? `<a href="${p.sample}">` : ''}<img src="${p.image.src}" width="1440" height="900" alt="${esc(p.image.alt)}">${p.sample ? '</a>' : ''}
  <figcaption>${esc(p.image.alt)}. Every name and number in it is invented.</figcaption>
</figure>` : ''}
<article class="memo${p.image ? '' : ' memo-up'}">
  <dl class="memo-head">
    <div><dt>To:</dt><dd>Your AI tool</dd></div>
    <div><dt>From:</dt><dd>Nate's Software</dd></div>
    <div><dt>Re:</dt><dd>${esc(p.title)}</dd></div>
  </dl>
  ${p.extra.length ? `<div class="memo-note">${render(p.extra.join('\n\n'))}</div>` : ''}
  <div class="prose">
${render(p.body)}
  </div>
  <p class="memo-end"><button class="btn btn-red" type="button" data-copy>${copyLabel}</button></p>
  <textarea id="raw" hidden>${esc(p.body)}</textarea>
</article>
<nav class="turn" aria-label="More prompts">
  ${prev ? `<a class="turn-prev" href="${prev.slug}.html"><span>Before</span>${prev.year ? `${prev.year} ` : ''}${esc(prev.name)}</a>` : '<span></span>'}
  ${next ? `<a class="turn-next" href="${next.slug}.html"><span>Next</span>${next.year ? `${next.year} ` : ''}${esc(next.name)}</a>` : '<span></span>'}
</nav>`;
  return shell({ title: `${p.title} | Nate's Software Prompts`, description: p.use.replace(/[`*]/g, ''), depth, content, bodyClass: 'sheet' });
}

// A folder page: its proofs, then the reference parts of the folder's README.
function folderPage(folder, heading, lede, list, tone, keep) {
  const readme = readFileSync(join(root, folder, 'README.md'), 'utf8');
  const parts = readme.split(/\n(?=## )/).filter((part) => keep.some((k) => part.startsWith(`## ${k}`)));
  const content = `
<section class="head head-flat ${tone}">
  <div class="head-in">
    <p class="crumb"><a href="../index.html">All prompts</a></p>
    <h1>${heading}</h1>
    <p class="head-use">${lede}</p>
  </div>
</section>
<section class="band ${tone === 'head-teal' ? 'band-teal' : 'band-walnut'} band-flush">
  <div class="band-in">
    <div class="proofs${folder === 'visual-display' ? ' proofs-3' : ''}">
      ${list.map((p) => proof(p, '../', '')).join('\n      ')}
    </div>
  </div>
</section>
<article class="memo memo-wide memo-plain">
  <div class="prose">
${render(parts.join('\n'))}
  </div>
</article>`;
  return shell({ title: `${heading} | Nate's Software Prompts`, description: lede.replace(/<[^>]+>/g, ''), depth: 1, content, bodyClass: 'sheet' });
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
    if (/\.(html|jpg)$/.test(f)) cpSync(join(root, folder, f), join(dist, folder, f));
  }
}

const cache = join(here, 'node_modules', '.thumbs');
mkdirSync(cache, { recursive: true });
for (const p of [...pages.design, ...pages.eras, ...pages.visual]) {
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
for (const p of pages.eras) writeFileSync(join(dist, 'web-eras', `${p.slug}.html`), promptPage(p, pages.eras));
for (const p of pages.visual) writeFileSync(join(dist, 'visual-display', `${p.slug}.html`), promptPage(p, pages.visual));
writeFileSync(join(dist, 'web-eras', 'index.html'), folderPage('web-eras', 'Web design by year',
  `${pages.eras.length} prompts that each build a web page in the style of one year, from 2006 to 2025.`, pages.eras, 'head-walnut', ['Prompts', 'Notes']));
writeFileSync(join(dist, 'visual-display', 'index.html'), folderPage('visual-display', 'Data graphics',
  `${pages.visual.length} prompts that make or check a data graphic by the principles in Edward Tufte's book The Visual Display of Quantitative Information.`,
  pages.visual, 'head-teal', ['Which one to use', 'Prompts', 'Notes']));
writeFileSync(join(dist, '404.html'), shell({
  title: "Page not found | Nate's Software Prompts", description: 'This page does not exist.', depth: 0, bodyClass: 'sheet',
  content: `<section class="head head-walnut"><div class="head-in"><h1>This page does not exist.</h1><p class="head-use">The prompt may have been renamed.</p><p class="head-acts"><a class="btn btn-red" href="/">See all the prompts</a></p></div></section>`,
}));

console.log(`${promptCount} prompts, ${readdirSync(dist, { recursive: true }).length} files in site/dist`);
