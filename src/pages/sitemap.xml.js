// Sitemap of every public page, rebuilt on each publish.
import { O } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ['/', '/ai-time-calculator/', ...O.map(o => o.u)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>https://bymensch.xyz${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
