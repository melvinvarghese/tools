import { createHash } from 'node:crypto';

const SHARED = ['analytics', 'head', 'header', 'crumbs', 'after', 'footer', 'search-ad', 'business-open', 'business-close'];

// Identifies what is unique to a page: its title, description and body. The menu, footer, ads, icons,
// related links and line endings are left out, so changing those does not count as updating the page.
export function pageHash(doc) {
  let text = doc.replace(/\r\n/g, '\n');
  for (const name of SHARED) text = text.replace(new RegExp(`<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`, 'g'), '');
  const title = text.match(/<title>[^<]*<\/title>/)?.[0], description = text.match(/<meta name="description"[^>]*>/)?.[0];
  const body = text.slice(text.search(/<body[^>]*>/))
    .replace(/<header class="site-header"[\s\S]*?<\/header>/g, '')
    .replace(/<footer class="site-footer"[\s\S]*?<\/footer>/g, '')
    .replace(/<aside class="business-sidebar"[\s\S]*?<\/aside>/g, '')
    .replace(/<div class="display-ad"[\s\S]*?<\/div>/g, '')
    .replace(/<svg class="tool-list-icon"[\s\S]*?<\/svg>/g, '')
    .replace(/ class="tool-list-link"/g, '')
    .replace(/\s+/g, ' ');
  return createHash('sha256').update(`${title}\n${description}\n${body}`).digest('hex').slice(0, 16);
}