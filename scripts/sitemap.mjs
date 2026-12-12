// Regenerates sitemap.xml from the tool list. Run after adding a tool:
//   node scripts/sitemap.mjs
import { writeFileSync } from 'node:fs';
import { SITE } from '../assets/js/config.js';
import { TOOLS } from '../assets/js/tools.js';

const paths = ['', 'privacy/', ...TOOLS.map((t) => `tools/${t.slug}/`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE.url}/${p}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(new URL('../sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml: ${paths.length} URLs`);
