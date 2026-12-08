// Sitemap of every public page, rebuilt on each publish.
import { getCollection } from 'astro:content';
import { O } from '../data/site.js';

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const cases = await getCollection('work', c => !c.data.draft);
  const urls = ['/', ...O.map(o => o.u), '/work/', ...cases.map(c => `/work/${c.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>https://bymensch.xyz${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
