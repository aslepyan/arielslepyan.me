// Builds index.html from src/content.mjs. No dependencies: run `node build.mjs`.
//
// The page used to be assembled in the browser from the same content. Generating it
// here means the text is in the HTML itself, so it is readable without JavaScript
// (search engines, link previews, screen readers, reader mode). site.js only adds
// the "show more" buttons and starts/stops the looping videos.

import { readFileSync, writeFileSync, openSync, readSync, closeSync } from 'node:fs';
import { imagePaths, siteContent as C } from './src/content.mjs';

const SITE_URL = 'https://arielslepyan.me/';

// Options for previewing alternatives without editing the content:
//   node build.mjs --out preview.html --no-highlights      (page without the highlight loops)
//   node build.mjs --out preview.html --highlights=hover   (loops play only on hover)
const argv = process.argv.slice(2);
const OUT_FILE = argv.includes('--out') ? argv[argv.indexOf('--out') + 1] : 'index.html';
if (argv.includes('--no-highlights')) C.highlights = { ...C.highlights, show: false };
if (argv.includes('--highlights=hover')) {
  for (const it of C.highlights.items) imagePaths[it.mediaKey] = { ...imagePaths[it.mediaKey], play: 'hover' };
}

// ---------- image sizes (PNG, JPEG, GIF, WebP headers) ----------
function imageSize(path) {
  const fd = openSync(path, 'r');
  const buf = Buffer.alloc(256 * 1024);
  const n = readSync(fd, buf, 0, buf.length, 0);
  closeSync(fd);
  const b = buf.subarray(0, n);
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('ascii', 0, 3) === 'GIF') return [b.readUInt16LE(6), b.readUInt16LE(8)];
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const marker = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      }
      i += 2 + len;
    }
  }
  throw new Error(`Cannot read image size: ${path}`);
}

// ---------- helpers ----------
const attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const stripTags = s => String(s).replace(/<[^>]+>/g, '').replace(/&dagger;/g, '').replace(/\s+/g, ' ').trim();
const join = (parts, sep) => parts.filter(Boolean).join(sep);

// One image or looping video. `cls` styles it; `eager` skips lazy loading (top of page).
function media(key, alt, { cls = '', eager = false, hover = false } = {}) {
  const m = imagePaths[key];
  if (!m) throw new Error(`No media for key "${key}"`);
  const altText = attr(stripTags(alt));
  if (typeof m === 'string') {
    const [w, h] = imageSize(m);
    return `<img src="${m}" alt="${altText}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${eager ? '' : ' loading="lazy"'} decoding="async">`;
  }
  const [w, h] = imageSize(m.poster);
  const play = (hover || m.play === 'hover') ? ' data-play="hover"' : '';
  const label = m.speed ? `${altText} (played ${m.speed} than real time)` : altText;
  const video = `<video class="loop${cls ? ' ' + cls : ''}" src="${m.video}" muted loop playsinline preload="none" poster="${m.poster}"${play} width="${w}" height="${h}" aria-label="${label}"></video>`;
  // Slow-motion label: an HTML overlay, so the video file itself is unchanged.
  return m.speed ? `<span class="speed-wrap">${video}<span class="speed speed-${m.speedCorner || 'tr'}" aria-hidden="true">${m.speed}</span></span>` : video;
}

const toggleButton = (id, target, label) => `<p class="toggle-wrap"><button id="${id}" class="toggle-button" data-target="${target}" data-label="${label}" hidden></button></p>`;

// ---------- sections ----------
function bioSection() {
  const social = C.socialLinks.map(l => `<a href="${l.url}">${l.text}</a>`).join(' &nbsp;/&nbsp; ');
  const sections = C.sectionLinks?.length
    ? `<p class="section-links">${C.sectionLinks.map(l => `<a href="${l.url}">${l.text}</a>`).join('<span class="sep"> &middot; </span>')}</p>` : '';
  return `
  <table class="bio"><tbody><tr>
    <td class="bio-text">
      <h1 class="name">${C.name}</h1>
      ${C.bio.map(p => `<p>${p}</p>`).join('\n      ')}
      <p class="social">${social}</p>
      ${sections}
    </td>
    <td class="bio-photo">
      <a href="${imagePaths.profilePhotoFull || imagePaths.profilePhoto}">${media('profilePhoto', 'Photo of Ariel Slepyan', { cls: 'portrait', eager: true })}</a>
    </td>
  </tr></tbody></table>`;
}

function highlightsSection() {
  const h = C.highlights;
  if (!h?.show) return '';
  const items = h.items.map(it => `
    <figure class="highlight">
      <a href="${it.link.url}" aria-label="${attr(it.link.text)}">${media(it.mediaKey, it.alt)}</a>
      <figcaption>${it.caption} <a href="${it.link.url}">${it.link.text}&nbsp;&rsaquo;</a></figcaption>
    </figure>`).join('');
  return `
  <section class="highlights" id="highlights" aria-label="Research highlights">${items}
  </section>`;
}

// Alt text for a news image: the item's own `alt`, else its first sentence with tags removed
// (strip first, then shorten, so no partial tags leak into the attribute).
function newsAlt(item) {
  if (item.alt) return item.alt;
  const text = stripTags(item.text).replace(/^[A-Z][a-z]{2,8} \d{4}:\s*|^\d{4}:\s*/, '');
  const first = text.split(/(?<=[.!?])\s/)[0];
  return first.length > 120 ? first.slice(0, first.lastIndexOf(' ', 117)) + '…' : first;
}

function newsSection() {
  const n = C.news;
  const rows = n.items.map((item, i) => {
    const extra = i >= n.visibleCount;
    const cls = join([item.highlighted && 'hl', extra && 'extra news-extra'], ' ');
    return `
    <tr${cls ? ` class="${cls}"` : ''}>
      <td class="news-img">${media(item.imageKey, newsAlt(item), { cls: item.isLogo ? 'logo' : '' })}</td>
      <td class="news-text"><p>${item.text}</p></td>
    </tr>`;
  }).join('');
  return `
  <h2 id="news" class="section">${n.title}</h2>
  <table class="news rows"><tbody>${rows}
  </tbody></table>
  ${toggleButton('news-toggle', 'news-extra', 'news')}`;
}

const linksHTML = item => item.links.map(l => `<a href="${l.url}">${l.text}</a>`).join(' / ');
const titleHTML = item => item.url
  ? `<a href="${item.url}"><span class="papertitle">${item.title}</span></a>`
  : `<span class="papertitle">${item.title}</span>`;

function fullRow(item) {
  return `
    <tr class="hl paper" id="${item.id}">
      <td class="paper-img">${media(item.imageKey, item.title, { cls: 'thumb' })}</td>
      <td class="paper-text">
        ${titleHTML(item)}
        <br>${item.authors}
        <br>${item.venue}${item.award ? `
        <br>${item.award}` : ''}
        <br>${linksHTML(item)}
        <p>${item.description}</p>
      </td>
    </tr>`;
}

function compactRow(item, hidden, rowClass) {
  const cls = join(['paper compact', hidden && `extra ${rowClass}`], ' ');
  const id = item.selected ? '' : ` id="${item.id}"`;
  return `
    <tr class="${cls}"${id}>
      <td class="paper-img">${media(item.imageKey, item.title, { cls: 'thumb small', hover: true })}</td>
      <td class="paper-text">
        ${titleHTML(item)}
        <br>${item.authors}
        <br>${item.venue}
        ${item.links.length ? `<br>${linksHTML(item)}` : ''}
      </td>
    </tr>`;
}

function researchSections() {
  const R = C.research;
  const byId = Object.fromEntries(R.items.map(i => [i.id, i]));
  const selected = (R.selectedOrder || R.items.filter(i => i.selected).map(i => i.id)).map(id => byId[id]);
  const pubs = R.items.filter(i => i.type !== 'workshop');
  const workshops = R.items.filter(i => i.type === 'workshop');

  // Collapsed lists skip Selected Work (already shown above); expanding shows everything in order.
  const compactList = (items, rowClass) => {
    let shown = 0;
    return items.map(item => {
      const hidden = item.selected || shown >= R.visibleCount;
      if (!hidden) shown++;
      return compactRow(item, hidden, rowClass);
    }).join('');
  };

  return `
  <h2 id="research" class="section">${R.title}</h2>
  <div class="intro">${R.intro}</div>
  <h3 class="subsection">Selected Work</h3>${R.legend ? `
  <p class="legend">${R.legend}</p>` : ''}
  <table class="papers rows"><tbody>${selected.map(fullRow).join('')}
  </tbody></table>

  <h2 id="publications" class="section">${R.publicationsTitle}</h2>
  <table class="papers rows"><tbody>${compactList(pubs, 'pubs-extra')}
  </tbody></table>
  ${toggleButton('pubs-toggle', 'pubs-extra', 'publications')}

  <h2 id="demos" class="section">${R.workshopsTitle}</h2>
  <table class="papers rows"><tbody>${compactList(workshops, 'workshops-extra')}
  </tbody></table>
  ${toggleButton('workshops-toggle', 'workshops-extra', 'demos and workshop papers')}`;
}

function visualizersSection() {
  const v = C.visualizers;
  if (!v) return '';
  return `
  <h2 id="visualizers" class="section">${v.title}</h2>
  ${v.intro ? `<p>${v.intro}</p>` : ''}
  <ul>${v.items.map(i => `<li><a href="${i.url}">${i.text}</a></li>`).join('')}</ul>`;
}

function patentsSection() {
  const P = C.patents;
  const rows = P.items.map((item, i) => `
    <tr${i >= P.visibleCount ? ' class="extra patents-extra"' : ''}>
      <td class="num">${P.items.length - i}.</td>
      <td><strong>${item.title}</strong><br>
        <span class="patent-meta"><em>${item.status}</em>${item.number ? `, ${item.number}` : ''} (${item.details})</span></td>
    </tr>`).join('');
  return `
  <h2 id="patents" class="section">${P.title}</h2>
  <table class="patents"><tbody>${rows}
  </tbody></table>
  ${toggleButton('patents-toggle', 'patents-extra', 'patents')}`;
}

function serviceSection() {
  const S = C.service;
  return `
  <h2 id="service" class="section">${S.title}</h2>
  <ul>
    ${S.workshops.map(w => `<li>${w}</li>`).join('\n    ')}
    <li>Reviewer: ${S.reviewing}</li>
    <li>${S.leadership}</li>
  </ul>`;
}

function teachingSection() {
  const T = C.teaching;
  const fig = m => `
      <figure class="course-media${m.portrait ? ' portrait' : ''}">
        ${media(m.key, m.alt)}${m.caption ? `
        <figcaption>${m.caption}</figcaption>` : ''}
      </figure>`;
  const row = (text, m, cls = '') => `
    <div class="course-row${cls ? ' ' + cls : ''}">
      <div class="course-text">${text}
      </div>${fig(m)}
    </div>`;
  const courses = T.courses.map(c => `
    <hr class="rule">
    <div class="course-head"><strong class="course-title">${c.title}</strong> <span class="course-when">${c.when}</span></div>${row(`
        <p>${c.description}</p>${c.note ? `
        <p class="note">${c.note}</p>` : ''}
        <blockquote><em>${c.quote}</em><br>– ${c.quoteSource}</blockquote>`, c.media)}`).join('');
  return `
  <h2 id="teaching" class="section">${T.title}</h2>
  <div class="teaching">${row(`
        <p>${T.intro.text}</p>`, T.intro.media, 'intro')}${courses}
  </div>`;
}

// ---------- page ----------
function jsonLD() {
  const sameAs = C.socialLinks.map(l => l.url).filter(u => u.startsWith('http'));
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ariel Slepyan',
    alternateName: 'Arik Slepyan',
    url: SITE_URL,
    image: SITE_URL + (imagePaths.profilePhotoFull || imagePaths.profilePhoto),
    jobTitle: 'ICoN Postdoctoral Fellow',
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Massachusetts Institute of Technology' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Johns Hopkins University' },
    email: 'mailto:aslepyan@mit.edu',
    description: stripTags(C.description),
    knowsAbout: ['Tactile sensing', 'Computational sensing', 'Robot learning'],
    sameAs
  });
}

const html = `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
  <meta charset="utf-8">
  <!-- Generated by build.mjs from src/content.mjs. Edit those files and run \`node build.mjs\`. -->
  <title>${stripTags(C.name)}</title>
  <meta name="author" content="Ariel Slepyan">
  <meta name="description" content="${attr(C.description)}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="canonical" href="${SITE_URL}">
  <link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
  <meta property="og:type" content="profile">
  <meta property="og:title" content="${attr(stripTags(C.name))}">
  <meta property="og:description" content="${attr(C.description)}">
  <meta property="og:url" content="${SITE_URL}">
  <meta property="og:image" content="${SITE_URL}${imagePaths.profilePhotoFull || imagePaths.profilePhoto}">
  <meta name="twitter:card" content="summary">
  <script type="application/ld+json">${jsonLD()}</script>
  <script>document.documentElement.className = 'js';</script>
  <link rel="stylesheet" href="stylesheet.css">
  <script src="site.js" defer></script>
</head>

<body>
<main class="page">
  ${bioSection()}
  ${highlightsSection()}
  ${newsSection()}
  ${researchSections()}
  ${visualizersSection()}
  ${patentsSection()}
  ${serviceSection()}
  ${teachingSection()}
  <footer><p>${C.footer}</p></footer>
</main>
</body>
</html>
`;

writeFileSync(OUT_FILE, html);
console.log(`${OUT_FILE}: ${(html.length / 1024).toFixed(0)} kB`);
