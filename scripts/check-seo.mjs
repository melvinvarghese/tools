// Run with node scripts/check-seo.mjs after building the static pages.
import { readFileSync, existsSync } from 'node:fs';
import { SITE } from '../assets/js/config.js';
import { TOOLS, CATEGORIES } from '../assets/js/tools.js';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const sitemapIndex = read('sitemap.xml');
const problems = [];
const sitemapFiles = [...sitemapIndex.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
if (!sitemapIndex.includes('<sitemapindex') || !sitemapFiles.length) problems.push('sitemap.xml must be a sitemap index with child sitemap URLs');
const urls = sitemapFiles.flatMap(sitemapUrl => {
  const file = new URL(sitemapUrl).pathname.slice(1);
  if (!existsSync(new URL(file, root))) {
    problems.push('Missing child sitemap: ' + file);
    return [];
  }
  const xml = read(file);
  if (!xml.includes('<urlset')) problems.push('Child sitemap is not a URL set: ' + file);
  const entries = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  if (entries.length > 100) problems.push('Child sitemap exceeds 100 URLs: ' + file);
  for (const [, lastmod] of xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) problems.push('Invalid sitemap lastmod in ' + file + ': ' + lastmod);
  }
  return entries;
});
const home = read('index.html');
const seen = new Map();
const paths = ['/', '/privacy/', ...CATEGORIES.map(c => '/' + c.path + '/'), ...TOOLS.map(t => '/tools/' + t.slug + '/')];

for (const path of paths) {
  const fail = reason => problems.push(path + ' ' + reason);
  const url = SITE.url + path;
  if (urls.filter(x => x === url).length !== 1) fail('missing or duplicate sitemap entry');
  const page = read(path.slice(1) + 'index.html');
  if (!page.includes('<link rel="canonical" href="' + url + '">')) fail('wrong canonical URL');
  const markup = page.replace(/<(script|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  if ((markup.match(/<h1\b/gi) || []).length !== 1) fail('expected one H1');
  if (/<meta[^>]*name="(?:robots|googlebot)"[^>]*noindex/i.test(markup)) fail('noindex');
  for (const [name,re] of [['title', /<title>([^<]+)<\/title>/], ['description', /<meta name="description" content="([^"]+)"/]]) {
    const value = page.match(re)?.[1]?.trim();
    if (!value) fail('missing ' + name);
    else if (seen.has(name + value)) fail('duplicate ' + name + ' with ' + seen.get(name + value));
    else seen.set(name + value, path);
  }
  for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'twitter:title', 'twitter:description', 'twitter:image']) {
    if (!page.includes(`property="${name}"`) && !page.includes(`name="${name}"`)) fail('missing ' + name);
  }
  if (!page.includes('name="twitter:card" content="summary_large_image"')) fail('missing Twitter card type');
  const structuredData = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const [, json] of structuredData) {
    try { JSON.parse(json); } catch { fail('invalid JSON-LD'); }
  }
  for (const [,href] of markup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const dest = new URL(href, url);
    if (dest.origin !== SITE.url) continue;
    const file = dest.pathname.slice(1) + (dest.pathname.endsWith('/') ? 'index.html' : '');
    if (!existsSync(new URL(file, root))) fail('broken link ' + href);
  }
  if (!path.startsWith('/tools/')) continue;
  if (!home.includes('href="' + path + '"')) fail('missing from home');
  const tool = TOOLS.find(t => path === '/tools/' + t.slug + '/');
  const category = CATEGORIES.find(c => c.id === tool.cat);
  if (!read(category.path + '/index.html').includes('href="' + path + '"')) fail('missing from category');
  const graph = JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] || '{}')['@graph'] || [];
  if (!graph.some(x => x['@type'] === (tool.collection ? 'CollectionPage' : 'WebApplication') && x.url === url)) fail('missing page structured data');
  if (!graph.some(x => x['@type'] === 'FAQPage' && x.mainEntity.length)) fail('missing FAQ data');
}
if (urls.length !== paths.length) problems.push('Unexpected sitemap length');
for (const url of urls) {
  if (!url.startsWith(SITE.url + '/')) problems.push('Sitemap URL outside canonical host: ' + url);
}
console.log('Checked ' + paths.length + ' pages including ' + TOOLS.length + ' tools. Found ' + problems.length + ' issues.');
if (problems.length) { console.error(problems.join('\n')); process.exitCode = 1; }
