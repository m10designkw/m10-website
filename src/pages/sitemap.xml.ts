import type { APIRoute } from 'astro';
import { publishedProjects } from '../lib/content';

export const GET: APIRoute = async ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const origin = (site ?? new URL('https://www.m10designkw.com')).origin;
  const paths = ['/', '/projects/', '/services/', '/consultation/', '/about/', '/contact/'];
  for (const p of await publishedProjects()) paths.push(`/projects/${p.id}/`);
  const loc = (p: string) => `${origin}${base}${p}`;
  const urls = paths
    .map(
      (p) => `  <url>
    <loc>${loc(p)}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${loc(p)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc(`/en${p}`)}"/>
  </url>
  <url>
    <loc>${loc(`/en${p}`)}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${loc(p)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${loc(`/en${p}`)}"/>
  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
