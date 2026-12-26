// Writes everything search engines and AI crawlers read without running JavaScript:
// the header, breadcrumbs, how-to and FAQ, related links and footer on every page,
// structured data and share previews, the category pages, sitemap.xml and llms.txt.
//
// Run after adding or changing a tool, a guide or a category:
//   node scripts/build.mjs
//
// Generated parts sit between <!-- build:name --> and <!-- /build:name --> comments.
// Edit the sources (assets/js/tools.js, scripts/guides/), not the generated parts.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { SITE } from '../assets/js/config.js';
import { TOOLS, CATEGORIES, catById } from '../assets/js/tools.js';
import { GUIDES, HOME, CATEGORY_PAGES } from './guides/index.mjs';
import { businessGroups } from './business-sidebar.mjs';
import { pageHash } from './page-hash.mjs';

const ROOT = new URL('../', import.meta.url);
const TODAY = new Date().toISOString().slice(0, 10);
const read = (rel) => readFileSync(new URL(rel, ROOT), 'utf8').replace(/\r\n/g, '\n');
const OG_IMAGE = `${SITE.url}/assets/og.png`;
const bySlug = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));
const catPath = (c) => `/${c.path}/`;
const catLabel = (c) => CATEGORY_PAGES[c.id].h1;
const toolPath = (slug) => `/tools/${slug}/`;
const sidebarSlugs = Object.values(businessGroups).flat();
if (new Set(sidebarSlugs).size !== sidebarSlugs.length || sidebarSlugs.some(slug => !bySlug[slug])) {
  throw Error('The business sidebar contains duplicate or unknown tools.');
}
const businessSidebar = active => `<aside class="business-sidebar" aria-label="Business tools">
  <a class="business-sidebar-title" href="/business-tools/">All business tools</a>
  ${Object.entries(businessGroups).map(([name, slugs], i) => `<details${slugs.includes(active) || (!active && i === 0) ? ' open' : ''}>
    <summary>${name[0].toUpperCase() + name.slice(1)}</summary>
    <ul>${slugs.map(slug => `<li><a href="${toolPath(slug)}"${slug === active ? ' aria-current="page"' : ''}>${esc(bySlug[slug].name)}</a></li>`).join('')}</ul>
  </details>`).join('\n')}
</aside>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const LINK = /\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g; // [[slug]] or [[slug|link text]] in guide text

function html(text) {
  return esc(text).replace(LINK, (_, slug, label) => {
    if (!bySlug[slug]) throw new Error(`Guide links to unknown tool "${slug}"`);
    return `<a href="${toolPath(slug)}">${label || esc(bySlug[slug].name)}</a>`;
  });
}
const plain = (text) => text.replace(LINK, (_, slug, label) => label || bySlug[slug].name);
const anchor = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const jsonLd = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
const owner = SITE.owner?.name ? { '@type': 'Person', name: SITE.owner.name, url: SITE.owner.url } : undefined;

/* ---------- shared parts ---------- */
const kofi = (label, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${SITE.kofi}" target="_blank" rel="noopener">${label}</a>`;

const header = ({ search = true, current } = {}) => `<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="/">${esc(SITE.headerLabel)}</a>
    <nav class="nav" aria-label="Categories">
      ${CATEGORIES.map((c) => `<a href="${catPath(c)}"${c.id === current ? ' aria-current="page"' : ''}>${esc(c.name)}</a>`).join('\n      ')}
    </nav>
    <div class="bar-end">${search ? `
      <form class="header-search" action="/" role="search"><input type="search" name="q" placeholder="Search tools" aria-label="Search tools"></form>` : ''}
      ${kofi('Support on Ko-fi', 'kofi')}
    </div>
  </div>
</header>`;

const footer = `<footer class="site-footer">
  <div class="wrap footer-row">
    <p>Everything here runs in your browser. Files and text you open are never uploaded.</p>
    <nav class="footer-links" aria-label="Site">
      <a href="/privacy/">Privacy</a>
      ${kofi('Ko-fi')}
    </nav>
  </div>
</footer>`;

const searchText = (t) => esc(`${t.name} ${t.desc} ${t.keywords} ${catById(t.cat).name}`.toLowerCase());
const iconOverrides = {
  'add-text-to-pdf': 'type', 'add-page-numbers': 'hash', 'pdf-to-text': 'type',
  'jpg-to-pdf': 'image', 'pdf-to-jpg': 'image', 'excel-to-pdf': 'table',
  'extract-images-from-pdf': 'download', 'pages-per-sheet': 'printer',
  'add-blank-pdf-page': 'layers', 'pdf-add-blank-page': 'layers',
  'pdf-margin-editor': 'frame', 'pdf-form-filler': 'form', 'pdf-word-counter': 'hash',
  'pdf-header-footer': 'type', 'grayscale-pdf': 'contrast', 'scanned-pdf-to-text': 'scan',
  'pdf-metadata': 'pen', 'pdf-table-extractor': 'table', 'pdf-attachment-extractor': 'download',
};
const actionIcons = [
  ['cut', /(?:^|-)(split|trim|cut)(?:-|$)/],
  ['merge', /(?:^|-)(merge|combine|join)(?:-|$)/],
  ['compress', /(?:^|-)(compress|shrink)(?:-|$)/],
  ['convert', /-to-|-converter$/],
  ['rotate', /(?:^|-)(?:rotate|flip|mirror)(?:-|$)/],
  ['trash', /(?:^|-)(?:delete|remove|strip|blank-page-remover)(?:-|$)/],
  ['sort', /(?:^|-)(?:organize|reorder|interleave|sort|reverse)(?:-|$)/],
  ['hash', /(?:^|-)(?:numbers?|numbering|bates|checksum|hash|uuid)(?:-|$)/],
  ['stamp', /(?:^|-)(?:stamp|watermark)(?:-|$)/],
  ['scan', /(?:^|-)(?:scanner|scan|ocr|scanned)(?:-|$)/],
  ['compare', /(?:^|-)(?:compare|comparison|diff|reconciliation)(?:-|$)/],
  ['pen', /(?:^|-)(?:sign|signature|edit|editor|metadata|annotator|handwriting|calligraphy)(?:-|$)/],
  ['frame', /(?:^|-)(?:crop|resize|resize-image|border|margin|aspect|ppi|resolution|dpi)(?:-|$)/],
  ['contrast', /(?:^|-)(?:grayscale|filters?|negative|contrast|brightness|threshold|gamma|duotone|blur|sharpen)(?:-|$)/],
  ['lock', /(?:^|-)(?:protect|encrypt|password|security)(?:-|$)/],
  ['unlock', /(?:^|-)(?:unlock|decrypt)(?:-|$)/],
  ['mask', /(?:^|-)(?:redact|mask|masking|invisible)(?:-|$)/],
  ['printer', /(?:^|-)(?:print|printable|printer|pages-per-sheet|booklet|lined-paper|graph-paper)(?:-|$)/],
  ['download', /(?:^|-)(?:extract|extractor|download|export|attachment)(?:-|$)/],
  ['bookmark', /(?:^|-)(?:bookmark|bookmarks|toc)(?:-|$)/],
  ['search', /(?:^|-)(?:search|finder|lookup|inspect|inspector|viewer)(?:-|$)/],
  ['table', /(?:^|-)(?:table|spreadsheet|excel|csv|worksheet|grid|calendar)(?:-|$)/],
  ['layers', /(?:^|-)(?:duplicate|overlay|collage|stack|copy|film|frame-extractor)(?:-|$)/],
  ['form', /(?:^|-)(?:form|filler|checklist|omr|invoice|quotation|report|receipt|slip|template)(?:-|$)/],
  ['type', /(?:^|-)(?:typing|word|character|text|font|typography|slug|case)(?:-|$)/],
  ['play', /(?:^|-)(?:presentation|player|playback|screen-recorder|video-speed)(?:-|$)/],
  ['qr', /(?:^|-)(?:qr|barcode|sku)(?:-|$)/],
  ['speaker', /(?:^|-)(?:audio|sound|volume|noise|speaker|speech|tone|beat|metronome)(?:-|$)/],
  ['mic', /(?:^|-)(?:microphone|voice|record)(?:-|$)/],
  ['chart', /(?:^|-)(?:chart|forecast|plot|graph|statistics|turnover|trend)(?:-|$)/],
  ['ruler', /(?:^|-)(?:measure|measurement|ruler|dimension|spacing|scale)(?:-|$)/],
  ['shuffle', /(?:^|-)(?:random|shuffle|dice|picker|coin|wheel)(?:-|$)/],
  ['globe', /(?:^|-)(?:url|web|ip|dns|internet|network|wifi|http)(?:-|$)/],
  ['color', /(?:^|-)(?:color|colour|gradient|palette)(?:-|$)/],
  ['code', /(?:^|-)(?:json|xml|html|css|sql|regex|markdown|yaml|binary|hex|base64)(?:-|$)/],
  ['money', /(?:^|-)(?:cost|price|pay|salary|tax|emi|loan|discount|profit|margin|invoice|pension|investment|revenue)(?:-|$)/],
  ['bag', /(?:^|-)(?:inventory|stock|shipping|order|packing|package)(?:-|$)/],
  ['star', /(?:^|-)(?:emoji|symbols?|favicon|logo)(?:-|$)/],
  ['clock', /(?:^|-)(?:clock|timer|time|date|age|duration|countdown)(?:-|$)/],
  ['bolt', /(?:^|-)(?:power|battery|watt|voltage|electricity|charging)(?:-|$)/],
  ['calculators', /-calculator$/],
];
const iconName = ({slug, cat}) => iconOverrides[slug] ?? actionIcons.find(([, pattern]) => pattern.test(slug))?.[0] ?? cat;
const toolIcon = t => `<svg class="tool-list-icon" aria-hidden="true" focusable="false" width="16" height="16"><use href="/assets/tool-icons.svg#${iconName(t)}"></use></svg>`;
const toolRow = (t, { search = false } = {}) => `<li${search ? ` data-search="${searchText(t)}"` : ''}><a href="${toolPath(t.slug)}" class="tool-list-link">${toolIcon(t)}<strong>${esc(t.name)}</strong><span>${esc(t.desc)}</span></a></li>`;

const faqHtml = (faq) => faq.map(([q, a]) => `    <h3 id="${anchor(q)}">${esc(q)}</h3>\n    <p>${html(a)}</p>`).join('\n');
const faqLd = (faq) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

function shareTags({ title, description, url }) {
  return [
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${esc(SITE.name)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${OG_IMAGE}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(title)}">`,
    `<meta name="twitter:description" content="${esc(description)}">`,
    `<meta name="twitter:image" content="${OG_IMAGE}">`,
  ].join('\n');
}

function displayAd(position) {
  if (!SITE.adsenseClient || !SITE.displayAdSlot) return '';
  return `<div class="display-ad" data-placement="${position}">
  <ins class="adsbygoogle" style="display:block"
    data-ad-client="${esc(SITE.adsenseClient)}"
    data-ad-slot="${esc(SITE.displayAdSlot)}"
    data-ad-format="auto" data-full-width-responsive="true"></ins>
</div>`;
}

const analytics = SITE.gtmId ? `<script async src="https://www.googletagmanager.com/gtm.js?id=${SITE.gtmId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>` : '';

/* ---------- marker editing ---------- */
const block = (name, body) => `<!-- build:${name} -->\n${body}\n<!-- /build:${name} -->`;
function put(doc, name, body, place) {
  const re = new RegExp(`<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
  if (re.test(doc)) return doc.replace(re, () => block(name, body));
  return place(doc, block(name, body));
}
const before = (needle) => (doc, b) => {
  const i = doc.indexOf(needle);
  if (i < 0) throw new Error(`Could not find ${needle}`);
  return `${doc.slice(0, i)}${b}\n${doc.slice(i)}`;
};
const after = (re) => (doc, b) => {
  if (!re.test(doc)) throw new Error(`Could not find ${re}`);
  return doc.replace(re, (m) => `${m}\n${b}`);
};
const VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">';
const addAnalytics = (doc) => put(doc, 'analytics', analytics, after(new RegExp(VIEWPORT)));
const meta = (doc, re, what, file) => {
  const m = doc.match(re);
  if (!m) throw new Error(`${file}: no ${what}`);
  return m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
};
const pageInfo = (doc, file) => ({
  title: meta(doc, /<title>([^<]*)<\/title>/, 'title', file),
  description: meta(doc, /<meta name="description" content="([^"]*)">/, 'description', file),
  url: meta(doc, /<link rel="canonical" href="([^"]*)">/, 'canonical link', file),
});

// A page keeps its date until its own content changes. page-dates.json remembers both between builds.
const DATES_FILE = 'scripts/page-dates.json';
const lastBuild = existsSync(new URL(DATES_FILE, ROOT)) ? JSON.parse(read(DATES_FILE)) : {};
const dates = {}, pageDates = {};
let written = 0;
function save(rel, render) {
  const file = new URL(rel, ROOT), last = lastBuild[rel];
  const hash = pageHash(render(TODAY));
  const date = last?.hash === hash ? last.date : TODAY;
  dates[rel] = date;
  pageDates[rel] = { date, hash };
  const doc = render(date);
  if (existsSync(file) && read(rel) === doc) return;
  mkdirSync(new URL('.', file), { recursive: true });
  writeFileSync(file, doc);
  written++;
}
/* ---------- tool pages ---------- */
const APP_CATEGORY = { construction: 'UtilitiesApplication', education: 'EducationalApplication', design: 'UtilitiesApplication', data: 'UtilitiesApplication', devices: 'UtilitiesApplication', pdf: 'BusinessApplication', image: 'MultimediaApplication', media: 'MultimediaApplication', business: 'BusinessApplication', text: 'UtilitiesApplication', dev: 'DeveloperApplication', generators: 'UtilitiesApplication', calculators: 'UtilitiesApplication', time: 'UtilitiesApplication' };
const problems = [];

for (const t of TOOLS) {
  const rel = `tools/${t.slug}/index.html`, g = GUIDES[t.slug], cat = catById(t.cat);
  if (!g) { problems.push(`${t.slug}: no guide in scripts/guides/`); continue; }
  for (const [q, a] of g.faq) {
    const words = plain(a).split(/\s+/).length;
    if (words > 70) problems.push(`${t.slug}: answer to "${q}" is ${words} words; keep answers short so they can be quoted`);
  }
  const src = read(rel);
  const info = pageInfo(src, rel);
  const stopWords = new Set(['calculator', 'generator', 'tool', 'online', 'free', 'the', 'and', 'for', 'with']);
  const terms = (value) => new Set(value.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2 && !stopWords.has(word)));
  const ownTerms = terms(`${t.name} ${t.desc} ${t.keywords}`);
  const related = TOOLS.filter((x) => x.cat === t.cat && x.slug !== t.slug)
    .map((x, index) => ({ x, index, score: [...terms(`${x.name} ${x.desc} ${x.keywords}`)].filter((word) => ownTerms.has(word)).length }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 10)
    .map(({ x }) => x);

  save(rel, (date) => {
    let doc = addAnalytics(src);
    doc = put(doc, 'head', `${shareTags(info)}\n${jsonLd([
      t.collection ? {
        '@type': 'CollectionPage', '@id': `${info.url}#page`, name: t.name, url: info.url, description: info.description, dateModified: date, publisher: owner,
        mainEntity: { '@type': 'ItemList', itemListElement: t.collection.map((slug, i) => ({ '@type': 'ListItem', position: i + 1, name: bySlug[slug].name, url: SITE.url + toolPath(slug) })) },
      } : {
        '@type': 'WebApplication', '@id': `${info.url}#app`, name: t.name, url: info.url, description: info.description,
        applicationCategory: APP_CATEGORY[t.cat], operatingSystem: 'Any, in a web browser', browserRequirements: 'Requires JavaScript',
        isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, dateModified: date, publisher: owner,
      },
      {
        '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'All tools', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: catLabel(cat), item: `${SITE.url}${catPath(cat)}` },
          { '@type': 'ListItem', position: 3, name: t.name, item: info.url },
        ],
      },
      faqLd(g.faq),
    ])}`, before('</head>'));
    doc = put(doc, 'header', header(), after(/<body[^>]*>/));
    doc = put(doc, 'crumbs', `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">All tools</a> / <a href="${catPath(cat)}">${esc(catLabel(cat))}</a></nav>`, after(/<main class="tool">/));
    doc = put(doc, 'guide', `${displayAd('below-workspace')}
<section class="guide">
  <h2 id="how-to">How to ${esc(g.how)}</h2>
  <ol class="steps">
${g.steps.map((s) => `    <li>${html(s)}</li>`).join('\n')}
  </ol>
${(g.sections || []).map((section) => `  <h2>${esc(section.heading)}</h2>\n${section.paragraphs.map((paragraph) => `  <p>${html(paragraph)}</p>`).join('\n')}`).join('\n')}
  <h2 id="questions">Questions</h2>
  <div class="faq">
${faqHtml(g.faq)}
  </div>
</section>`, before('</main>'));
    doc = put(doc, 'after', `<aside class="tool-after">
  <p class="support-line">Free, with no sign-up and no uploads. If it saved you time, ${kofi('buy me a coffee on Ko-fi')}.</p>
  ${displayAd('before-related')}
  <h2>Other ${esc(catLabel(cat).replace(/^[A-Z](?=[a-z])/, (m) => m.toLowerCase()))}</h2>
  <ul class="index">
    ${related.map((x) => toolRow(x)).join('\n    ')}
  </ul>
</aside>
${footer}`, after(/<\/main>/));
    if (t.cat === 'business' || sidebarSlugs.includes(t.slug)) {
      doc = put(doc, 'business-open', `<div class="business-layout">\n${businessSidebar(t.slug)}`, before('<main class="tool">'));
      doc = put(doc, 'business-close', '</div>', after(/<\/main>/));
    }
    return doc;
  });
}
for (const slug of Object.keys(GUIDES)) if (!bySlug[slug]) problems.push(`scripts/guides/ has a guide for "${slug}", which is not in tools.js`);

/* ---------- category pages ---------- */
for (const c of CATEGORIES) {
  const p = CATEGORY_PAGES[c.id];
  const url = `${SITE.url}${catPath(c)}`, tools = TOOLS.filter((t) => t.cat === c.id);
  save(`${c.path}/index.html`, (date) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${VIEWPORT}
${block('analytics', analytics)}
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap">
<link rel="stylesheet" href="/assets/css/style.css">
<script type="module" src="/assets/js/site.js"></script>
${shareTags({ title: p.title, description: p.description, url })}
${jsonLd([
    {
      '@type': 'CollectionPage', '@id': `${url}#page`, name: p.h1, url, description: p.description, dateModified: date, publisher: owner,
      mainEntity: { '@type': 'ItemList', numberOfItems: tools.length, itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `${SITE.url}${toolPath(t.slug)}` })) },
    },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'All tools', item: `${SITE.url}/` }, { '@type': 'ListItem', position: 2, name: catLabel(c), item: url }] },
  ])}
</head>
<body data-page="category">
${header({ current: c.id })}
${c.id === 'business' ? `<div class="business-layout">\n${businessSidebar()}` : ''}
<main class="category wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">All tools</a></nav>
  <h1>${esc(p.h1)}</h1>
  <p class="lede">${html(p.intro)}</p>
  <ul class="index">
    ${tools.map((t) => toolRow(t)).join('\n    ')}
  </ul>
</main>
${c.id === 'business' ? '</div>' : ''}
${footer}
</body>
</html>
`);
}

/* ---------- home ---------- */
{
  const rel = 'index.html', src = read(rel), info = pageInfo(src, rel);
  save(rel, (date) => {
    let doc = addAnalytics(src);
    doc = put(doc, 'head', `${shareTags(info)}\n${jsonLd([
      { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: `${SITE.url}/`, description: info.description, publisher: owner },
      { '@type': 'WebPage', '@id': `${SITE.url}/#page`, url: `${SITE.url}/`, name: info.title, isPartOf: { '@id': `${SITE.url}/#website` }, dateModified: date },
      faqLd(HOME.faq),
    ])}`, before('</head>'));
    doc = put(doc, 'header', header({ search: false }), after(/<body[^>]*>/));
    doc = put(doc, 'search-ad', displayAd('below-search'), before('<div class="wrap catalog-shell">'));
    doc = put(doc, 'catalog', CATEGORIES.map((c) => `<section id="${c.id}">
  <h2><a href="${catPath(c)}">${esc(c.name)}</a></h2>
  <ul class="index">
    ${TOOLS.filter((t) => t.cat === c.id).map((t) => toolRow(t, { search: true })).join('\n    ')}
  </ul>
</section>`).join('\n'), after(/<div class="(?:wrap )?catalog" id="catalog">/));
    doc = put(doc, 'about', `${displayAd('after-catalog')}
<section class="wrap home-about">
  <div class="guide">
  <h2 id="about">${esc(HOME.aboutTitle)}</h2>
${HOME.about.map((p) => `  <p>${html(p)}</p>`).join('\n')}
  <h2 id="questions">Questions</h2>
  <div class="faq">
${faqHtml(HOME.faq)}
  </div>
  </div>
</section>`, before('</main>'));
    doc = put(doc, 'footer', footer, after(/<\/main>/));
    return doc;
  });
}

/* ---------- privacy and 404 ---------- */
for (const rel of ['privacy/index.html', '404.html']) {
  const src = read(rel);
  save(rel, () => {
    let doc = addAnalytics(src);
    if (rel !== '404.html') doc = put(doc, 'head', shareTags(pageInfo(src, rel)), before('</head>'));
    doc = put(doc, 'header', header(), after(/<body[^>]*>/));
    return put(doc, 'footer', footer, after(/<\/main>/));
  });
}

/* ---------- sitemap index, child sitemaps and llms.txt ---------- */
const pages = [
  ['', 'index.html'], ['privacy/', 'privacy/index.html'],
  ...CATEGORIES.map((c) => [`${c.path}/`, `${c.path}/index.html`]),
  ...TOOLS.map((t) => [`tools/${t.slug}/`, `tools/${t.slug}/index.html`]),
];

// Keep each child sitemap comfortably below Google's 50,000-URL limit.
// All child files and the index are regenerated whenever this build script runs.
const SITEMAP_CHUNK_SIZE = 100;
const chunks = [];
for (let i = 0; i < pages.length; i += SITEMAP_CHUNK_SIZE) chunks.push(pages.slice(i, i + SITEMAP_CHUNK_SIZE));

const sitemapNames = chunks.map((_, i) => `sitemap-${i + 1}.xml`);
for (const name of readdirSync(new URL('../', import.meta.url))) {
  if (/^sitemap-\d+\.xml$/.test(name) && !sitemapNames.includes(name)) unlinkSync(new URL(name, ROOT));
}

chunks.forEach((chunk, i) => {
  const entries = chunk.map(([path, rel]) => `  <url><loc>${SITE.url}/${path}</loc><lastmod>${dates[rel] || TODAY}</lastmod></url>`).join('\n');
  writeFileSync(new URL(sitemapNames[i], ROOT), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`);
});

const indexEntries = sitemapNames.map((name, i) => {
  const chunkDates = chunks[i].map(([, rel]) => dates[rel] || TODAY).sort();
  return `  <sitemap><loc>${SITE.url}/${name}</loc><lastmod>${chunkDates.at(-1) || TODAY}</lastmod></sitemap>`;
}).join('\n');
writeFileSync(new URL('sitemap.xml', ROOT), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries}\n</sitemapindex>\n`);

writeFileSync(new URL(DATES_FILE, ROOT), `{\n${Object.entries(pageDates).map(([rel, page]) => `  ${JSON.stringify(rel)}: ${JSON.stringify(page)}`).join(',\n')}\n}\n`);

writeFileSync(new URL('llms.txt', ROOT), `# ${SITE.name} (${SITE.url.replace(/^https?:\/\//, '')})

> ${plain(HOME.summary)}

${HOME.about.map(plain).join('\n\n')}

${CATEGORIES.map((c) => `## ${catLabel(c)}

${TOOLS.filter((t) => t.cat === c.id).map((t) => `- [${t.name}](${SITE.url}${toolPath(t.slug)}): ${t.desc}`).join('\n')}`).join('\n\n')}

## About

- [Privacy](${SITE.url}/privacy/): how files and text are handled
`);

console.log(`Checked ${Object.keys(dates).length} pages and updated ${written}. Wrote sitemap.xml (${pages.length} URLs) and llms.txt.`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exitCode = 1;
}
