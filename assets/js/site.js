/* ════════════════════════════════════════════════════════════
   danntav.github.io: renderer
   Reads the Markdown / YAML files in /content and builds the
   pages in the browser. No build step, no server code.
   ════════════════════════════════════════════════════════════ */
(() => {
'use strict';

const CONTENT = 'content/';
const S = { site: {}, home: null, about: null, resume: null, books: [], projects: [] };

const $ = sel => document.querySelector(sel);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ── icons (inline SVG) ── */
const svg = (d, fill) => fill
  ? `<svg viewBox="0 0 24 24" fill="currentColor">${d}</svg>`
  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;

const ICONS = {
  github: svg('<path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.72-4.03-1.42-4.03-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>', true),
  linkedin: svg('<path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM8 19H5V8h3v11zm-1.5-12.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zM19 19h-3v-5.6c0-3.37-4-3.11-4 0V19h-3V8h3v1.77C13.4 7.19 19 6.99 19 12.48V19z"/>', true),
  email: svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
  download: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'),
  comment: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  home: svg('<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>'),
  projects: svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  resume: svg('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  about: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),
  books: svg('<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/>'),
  contact: svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
};

const NAV = [
  ['home', 'Home'], ['projects', 'Projects'], ['resume', 'Resume'],
  ['about', 'About'], ['books', 'Books'], ['contact', 'Contact'],
];

/* ════════════════════════════════
   LOADING
   ════════════════════════════════ */
async function getText(path) {
  const r = await fetch(path, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${path} (HTTP ${r.status})`);
  return r.text();
}

/* Splits "---\nyaml\n---\nmarkdown" into { data, body } */
function frontMatter(text) {
  const m = text.replace(/^﻿/, '').match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?([\s\S]*)$/);
  return m ? { data: jsyaml.load(m[1]) || {}, body: m[2] } : { data: {}, body: text };
}
const loadMd = async p => frontMatter(await getText(CONTENT + p));
const loadYaml = async p => jsyaml.load(await getText(CONTENT + p)) || {};

async function loadAll() {
  S.site = await loadYaml('site.yml');
  const ids = S.site.projects || [];
  const [home, about, resume, books, ...projects] = await Promise.all([
    loadMd('home.md'),
    loadMd('about.md'),
    loadMd('resume.md'),
    loadYaml('books.yml'),
    ...ids.map(id => loadMd(`projects/${id}.md`)),
  ]);
  Object.assign(S, { home, about, resume, books: books.books || [] });
  S.projects = projects.map((p, i) => ({
    id: ids[i],
    ...p.data,
    title: String(p.data.title || ids[i]).trim(),
    year: String(p.data.year ?? ''),
    tags: p.data.tags || [],
    body: p.body,
  }));
}

/* ════════════════════════════════
   MARKDOWN
   ════════════════════════════════ */
marked.use({ gfm: true, breaks: true });
const md = s => marked.parse(String(s ?? ''));
const mdi = s => marked.parseInline(String(s ?? ''));

const slugify = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

const isBlankNode = n => (n.nodeType === 3 && !n.textContent.trim()) || n.nodeName === 'BR';
const realChildren = el => [...el.childNodes].filter(n => !isBlankNode(n));

/* Post-processes rendered Markdown:
   - ![caption](file.jpg)             → figure with caption
   - several images in one paragraph  → side-by-side gallery
   - ![caption](file.mp4)             → video with controls
   - ![caption](file.mp4 "gif")       → autoplay / loop / muted (gif-like)
   - *italic line* right after an image, table or code block → caption
   - a line with only a gist.github.com URL → embedded gist
   - fenced code → syntax highlight + language label + copy button */
function enhance(root) {
  const used = new Set();
  root.querySelectorAll('h2, h3').forEach(h => {
    const base = slugify(h.textContent);
    let id = base, n = 2;
    while (used.has(id)) id = `${base}-${n++}`;
    used.add(id);
    h.id = id;
  });

  root.querySelectorAll('img').forEach(img => {
    const src = img.getAttribute('src') || '';
    img.dataset.caption = img.getAttribute('alt') || '';
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(src)) {
      const v = document.createElement('video');
      v.src = src;
      v.dataset.caption = img.dataset.caption;
      if ((img.getAttribute('title') || '').toLowerCase() === 'gif') {
        v.muted = true; v.autoplay = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      } else {
        v.controls = true; v.preload = 'metadata';
      }
      img.replaceWith(v);
    } else {
      img.loading = 'lazy';
      img.removeAttribute('title');
    }
  });

  const figure = el => {
    const f = document.createElement('figure');
    f.appendChild(el);
    if (el.dataset.caption) {
      const c = document.createElement('figcaption');
      c.textContent = el.dataset.caption;
      f.appendChild(c);
    }
    return f;
  };
  root.querySelectorAll('p').forEach(p => {
    const kids = realChildren(p);
    if (!kids.length || !kids.every(n => n.nodeName === 'IMG' || n.nodeName === 'VIDEO')) return;
    if (kids.length === 1) { p.replaceWith(figure(kids[0])); return; }
    const g = document.createElement('div');
    g.className = 'gallery';
    kids.forEach(k => g.appendChild(figure(k)));
    p.replaceWith(g);
  });

  root.querySelectorAll('table').forEach(t => {
    const w = document.createElement('div');
    w.className = 'table-wrap';
    t.replaceWith(w);
    w.appendChild(t);
  });

  root.querySelectorAll('pre > code').forEach(code => {
    const pre = code.parentElement;
    const lang = (code.className.match(/language-([\w+#.-]+)/) || [])[1] || '';
    if (window.hljs) {
      const known = [lang, lang.split('-')[0]].find(l => l && hljs.getLanguage(l));
      if (known) code.innerHTML = hljs.highlight(code.textContent, { language: known, ignoreIllegals: true }).value;
      code.classList.add('hljs');
    }
    const box = document.createElement('div');
    box.className = 'code';
    box.innerHTML = `<div class="code-head"><span>${esc(lang || 'code')}</span><button type="button">copy</button></div>`;
    box.querySelector('button').onclick = e => {
      navigator.clipboard?.writeText(code.textContent).then(() => {
        e.target.textContent = 'copied';
        setTimeout(() => (e.target.textContent = 'copy'), 1200);
      });
    };
    pre.replaceWith(box);
    box.appendChild(pre);
  });

  root.querySelectorAll('p').forEach(p => {
    const kids = realChildren(p);
    const prev = p.previousElementSibling;
    if (kids.length === 1 && kids[0].nodeName === 'EM' && prev &&
        prev.matches('figure, .gallery, .table-wrap, .code')) {
      p.className = 'caption';
      p.innerHTML = kids[0].innerHTML;
    }
  });

  root.querySelectorAll('p').forEach(p => {
    const kids = realChildren(p);
    if (kids.length === 1 && kids[0].nodeName === 'A' && /gist\.github\.com\//.test(kids[0].href)) {
      p.replaceWith(gistFrame(kids[0].href, 520));
    }
  });

  root.querySelectorAll('a[href]').forEach(a => {
    if (/^https?:\/\//.test(a.getAttribute('href'))) { a.target = '_blank'; a.rel = 'noopener'; }
  });

  root.querySelectorAll('figure img').forEach(img => {
    img.onclick = () => window.open(img.src, '_blank', 'noopener');
  });
  return root;
}

/* Gist inside an iframe so its CSS doesn't leak into the site */
function gistFrame(url, maxHeight) {
  const clean = url.split('#')[0].replace(/\.js$/, '');
  const f = document.createElement('iframe');
  f.className = 'gist-frame';
  f.style.height = (maxHeight || 400) + 'px';
  f.setAttribute('loading', 'lazy');
  f.srcdoc = `<!DOCTYPE html><html><head><base target="_blank"><style>body{margin:0}.gist .gist-file{margin-bottom:0!important}</style></head><body><script src="${esc(clean)}.js"><\/script></body></html>`;
  f.onload = () => {
    try {
      const h = f.contentDocument.body.scrollHeight;
      if (h > 40) f.style.height = Math.min(h + 2, maxHeight || 400) + 'px';
    } catch (_) { /* keep fixed height */ }
  };
  return f;
}

function mdBlock(text, extraClass) {
  const div = document.createElement('div');
  div.className = 'md' + (extraClass ? ' ' + extraClass : '');
  div.innerHTML = md(text);
  return enhance(div);
}

/* ════════════════════════════════
   SMALL HTML HELPERS
   ════════════════════════════════ */
const tagLink = t => `<a class="tag" href="#tag/${encodeURIComponent(t)}">${esc(t)}</a>`;
const tagsHtml = tags => tags && tags.length ? `<div class="tags">${tags.map(tagLink).join('')}</div>` : '';
const label = (text, link) => `<div class="section-label"><span>${text}</span>${link || ''}</div>`;

function pageHead(title, sub, right) {
  return `<div class="page-head"><div><h1 class="page-title">${title}</h1>${sub ? `<div class="page-sub">${sub}</div>` : ''}</div>${right || ''}</div>`;
}

function projItem(p) {
  const thumb = p.cover
    ? `<img class="proj-thumb" src="${esc(p.cover)}" alt="" loading="lazy">`
    : `<div class="proj-thumb"></div>`;
  return `<article class="proj-item">
    ${thumb}
    <div>
      <h3><a href="#project/${esc(p.id)}">${esc(p.title)}</a></h3>
      <div class="proj-meta">${esc(p.year)}${p.status ? ' · ' + esc(p.status) : ''}</div>
      <p class="proj-summary">${mdi(p.summary)}</p>
      ${tagsHtml(p.tags)}
    </div>
  </article>`;
}

const prettyUrl = u => u.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const extAttrs = u => u.startsWith('mailto') ? '' : 'target="_blank" rel="noopener"';

/* ════════════════════════════════
   PAGE SHELL
   ════════════════════════════════ */
function render({ nav, crumbs = [], title, main }) {
  document.title = title ? `${title} · ${S.site.name}` : `${S.site.name}`;
  document.querySelectorAll('#sb-nav a').forEach(a => a.classList.toggle('active', a.dataset.page === nav));

  const parts = [['Home', '#home'], ...crumbs];
  $('#breadcrumb').innerHTML = parts.map(([text, href], i) =>
    href && i < parts.length - 1 ? `<a href="${href}">${esc(text)}</a>` : `<span>${esc(text)}</span>`
  ).join('<span class="sep">/</span>');

  const $main = $('#main');
  $main.innerHTML = '';
  (Array.isArray(main) ? main : [main]).forEach(part => {
    if (part instanceof Node) $main.appendChild(part);
    else $main.insertAdjacentHTML('beforeend', part || '');
  });
}

/* ════════════════════════════════
   PAGES
   ════════════════════════════════ */
function pageHome() {
  const d = S.home.data;
  const n = S.site.home_projects || 4;

  const projects = `<ul class="plain-list">${S.projects.slice(0, n).map(p => `
    <li><span class="yr">[${esc(p.year)}]</span><a class="title" href="#project/${esc(p.id)}">${esc(p.title)}</a>
      <span class="desc">${mdi(p.summary)}</span></li>`).join('')}</ul>`;

  const contact = `<ul class="plain-list">${(S.site.social || []).map(s => `
    <li><span class="k">${esc(s.label)}</span><a class="v" href="${esc(s.url)}" ${extAttrs(s.url)}>${esc(prettyUrl(s.url))}</a></li>`).join('')}</ul>`;

  render({
    nav: 'home',
    main: [
      (d.background || d.photo) ? `<div class="home-hero">
        ${d.background ? `<div class="home-bg" style="background-image:url('${esc(d.background)}');${d.background_position ? `background-position:${esc(d.background_position)}` : ''}"></div>` : ''}
        ${d.photo ? `<img class="home-photo" src="${esc(d.photo)}" alt="${esc(S.site.name)}">` : ''}
      </div>` : '',
      mdBlock(S.home.body, 'intro'),
      label(esc(d.projects_title || 'Selected projects'), `<a href="#projects">See all (${S.projects.length}) ›</a>`),
      projects,
      label('Contact'),
      contact,
    ],
  });
}

function pageProjects(tag) {
  const list = tag ? S.projects.filter(p => p.tags.includes(tag)) : S.projects;
  const years = [...new Set(list.map(p => p.year))].sort((a, b) => b.localeCompare(a));

  const groups = years.map(y => `<div class="year-group">
      <div class="year-head">${esc(y || 'Undated')}</div>
      <div class="proj-list">${list.filter(p => p.year === y).map(projItem).join('')}</div>
    </div>`).join('');

  const main = [
    pageHead('Projects'),
    tag ? `<div class="filter-note">Showing ${list.length} project${list.length === 1 ? '' : 's'} tagged <strong>${esc(tag)}</strong><a href="#projects">clear filter</a></div>` : '',
    groups || '<p>No projects with this tag.</p>',
  ];

  const sn = S.site.snippet;
  if (!tag && sn && sn.url) {
    const wrap = document.createElement('div');
    wrap.innerHTML = label('Snippet', `<a href="${esc(sn.url)}" target="_blank" rel="noopener">open gist ›</a>`) +
      `<p class="snippet-desc"><strong>${esc(sn.title || '')}</strong>${sn.title && sn.description ? ': ' : ''}${mdi(sn.description || '')}</p>`;
    wrap.appendChild(gistFrame(sn.url, 340));
    main.push(wrap);
  }

  render({ nav: 'projects', crumbs: [['Projects', '#projects'], ...(tag ? [[`Tag: ${tag}`]] : [])], title: tag ? `Tag: ${tag}` : 'Projects', main });
}

function pageProject(id) {
  const idx = S.projects.findIndex(p => p.id === id);
  if (idx < 0) { location.replace('#projects'); return; }
  const p = S.projects[idx];
  const prev = S.projects[idx - 1], next = S.projects[idx + 1];

  const head = `<div class="page-head" style="display:block">
      <h1 class="page-title">${esc(p.title)}</h1>
      <div class="proj-head-meta">${esc(p.year)}${p.status ? ' · ' + esc(p.status) : ''}</div>
      ${p.summary ? `<p class="proj-head-summary">${mdi(p.summary)}</p>` : ''}
      ${tagsHtml(p.tags)}
    </div>` +
    (p.cover ? `<img class="proj-cover" src="${esc(p.cover)}" alt="">` : '');

  const foot =
    (p.github ? `<p style="margin-top:30px"><a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">${ICONS.github} View on GitHub</a></p>` : '') +
    `<nav class="proj-nav">
      ${prev ? `<a href="#project/${esc(prev.id)}"><span>Previous</span>${esc(prev.title)}</a>` : ''}
      ${next ? `<a class="next" href="#project/${esc(next.id)}"><span>Next</span>${esc(next.title)}</a>` : ''}
    </nav>`;

  render({ nav: 'projects', crumbs: [['Projects', '#projects'], [p.title]], title: p.title, main: [head, mdBlock(p.body), foot] });
}

function pageResume() {
  const d = S.resume.data;
  const entries = (list, titleKey, subKey) => (list || []).map(e => `
    <div class="cv-entry">
      <div class="cv-period">${esc(e.period)}</div>
      <div>
        <div class="cv-title">${mdi(e[titleKey])}</div>
        <div class="cv-sub">${mdi(e[subKey])}</div>
        ${e.description ? `<div class="cv-desc">${mdi(e.description)}</div>` : ''}
      </div>
    </div>`).join('');

  const dl = S.site.cv ? `<a class="btn" href="${esc(S.site.cv)}" download>${ICONS.download} Download CV (PDF)</a>` : '';
  const main = [
    pageHead('Resume', '', dl),
    label('Experience'), entries(d.experience, 'role', 'company'),
    label('Education'), entries(d.education, 'degree', 'institution'),
    label('Skills'), `<div class="tags">${(d.skills || []).map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>`,
    label('Languages'), `<ul class="plain-list">${(d.languages || []).map(l => `<li><span class="k">${esc(l.lang)}</span>${esc(l.level)}</li>`).join('')}</ul>`,
  ];
  if (S.resume.body.trim()) main.push(mdBlock(S.resume.body));
  render({ nav: 'resume', crumbs: [['Resume']], title: 'Resume', main });
}

function pageAbout() {
  render({ nav: 'about', crumbs: [['About']], title: 'About', main: [pageHead('About'), mdBlock(S.about.body)] });
}

function pageBooks() {
  const LABEL = { rec: 'Recommend', read: 'Already read', reading: 'Reading' };
  const cards = S.books.map(b => `
    <div class="book">
      ${b.cover ? `<img class="book-cover" src="${esc(b.cover)}" alt="${esc(b.title)}" loading="lazy">` : `<div class="book-cover"></div>`}
      <span class="book-badge ${esc(b.status)}">${esc(LABEL[b.status] || b.status)}</span>
      <div class="book-title">${esc(b.title)}</div>
      <div class="book-author">${esc(b.author)}</div>
      ${b.stars ? `<div class="book-stars">${'★'.repeat(b.stars)}${'☆'.repeat(5 - b.stars)}</div>` : ''}
      ${b.note ? `<div class="note"><button type="button" class="note-btn" aria-expanded="false">${ICONS.comment}Comment</button><div class="note-pop" role="tooltip">${mdi(b.note)}</div></div>` : ''}
    </div>`).join('');

  render({ nav: 'books', crumbs: [['Books']], title: 'Books', main: pageHead('Books') + `<div class="books-grid">${cards}</div>` });

  /* hover opens on desktop; click/tap toggles (needed on phones) */
  document.querySelectorAll('.note-btn').forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const note = btn.parentElement;
      const open = !note.classList.contains('open');
      document.querySelectorAll('.note.open').forEach(n => n.classList.remove('open'));
      note.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    };
  });
}
document.addEventListener('click', e => {
  if (!e.target.closest('.note')) document.querySelectorAll('.note.open').forEach(n => n.classList.remove('open'));
});

function pageContact() {
  const rows = (S.site.social || []).map(s => `
    <a class="contact-row" href="${esc(s.url)}" ${extAttrs(s.url)}>
      <div class="contact-icon">${ICONS[s.icon] || ''}</div>
      <div><div class="contact-label">${esc(s.label)}</div><div class="contact-handle">${esc(prettyUrl(s.url))}</div></div>
    </a>`).join('');
  render({
    nav: 'contact', crumbs: [['Contact']], title: 'Contact',
    main: [pageHead('Contact'), mdBlock(S.site.contact_intro || '', 'contact-intro'), `<div class="contact-list">${rows}</div>`],
  });
}

/* ════════════════════════════════
   ROUTER  (#home, #projects, #project/<id>, #tag/<tag>, #resume, #about, #books, #contact)
   ════════════════════════════════ */
function route() {
  const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  const [page, ...rest] = hash.split('/');
  const arg = rest.join('/');
  document.body.classList.remove('menu-open');

  switch (page) {
    case 'projects': pageProjects(); break;
    case 'tag':      pageProjects(arg); break;
    case 'project':  pageProject(arg); break;
    case 'resume':   pageResume(); break;
    case 'about':    pageAbout(); break;
    case 'books':    pageBooks(); break;
    case 'contact':  pageContact(); break;
    default:         pageHome();
  }
  window.scrollTo(0, 0);
}

/* ════════════════════════════════
   SIDEBAR + BOOT
   ════════════════════════════════ */
function buildChrome() {
  const s = S.site;
  $('#sb-name').textContent = s.name;
  $('#mobile-name').textContent = s.name;
  $('#sb-role').textContent = s.role || '';
  $('#sb-subrole').textContent = s.subrole || '';
  if (s.avatar) $('#sb-avatar').src = s.avatar;
  if (s.banner) $('#sb-banner').style.backgroundImage = `url('${s.banner}')`;
  else $('#sb-banner').remove();

  $('#sb-nav').innerHTML = NAV.map(([id, text]) =>
    `<a data-page="${id}" href="#${id}">${ICONS[id]}<span>${text}</span></a>`).join('');

  $('#sb-social').innerHTML = (s.social || []).map(x =>
    `<a href="${esc(x.url)}" title="${esc(x.label)}" aria-label="${esc(x.label)}" ${extAttrs(x.url)}>${ICONS[x.icon] || esc(x.label)}</a>`
  ).join('');

  $('#site-footer').innerHTML = `<div class="footer-inner"><span>&copy; ${new Date().getFullYear()} ${esc(s.name)}</span><a href="#" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">back to top</a></div>`;

  $('#menu-btn').onclick = () => document.body.classList.toggle('menu-open');
  $('#scrim').onclick = () => document.body.classList.remove('menu-open');
}

async function boot() {
  try {
    await loadAll();
  } catch (err) {
    console.error(err);
    const local = location.protocol === 'file:';
    $('#main').innerHTML = `<div class="error-box">
      <strong>Could not load the site content.</strong><br>${esc(err.message)}<br><br>
      ${local
        ? 'This page was opened straight from disk (file://). Browsers block that. Start a local server in the project folder:<br><code>python -m http.server 8000</code><br>and open <code>http://localhost:8000</code>.'
        : 'Check that the file exists and that its YAML front matter is valid (indentation, quotes around text with a colon).'}
    </div>`;
    return;
  }
  buildChrome();
  window.addEventListener('hashchange', route);
  route();
}

boot();
})();
