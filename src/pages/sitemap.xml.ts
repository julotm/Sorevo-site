import { slugs } from '../i18n/content';
import { PAGES } from '../i18n/pages';
const base = 'https://sorevo.eu';
export function GET() {
  const langs = ['fr', 'en', 'es'];
  const paths = ['', 'about/', 'faq/', 'guides/', 'legal/', 'privacy/', ...slugs.map(s => `guides/${s}/`)];
  const urls = langs.flatMap(l => paths.map(p => `<url><loc>${base}/${l}/${p}</loc>${langs.map(a => `<xhtml:link rel="alternate" hreflang="${a}" href="${base}/${a}/${p}"/>`).join('')}</url>`));
  for (const p of Object.values(PAGES)) for (const l of langs as ('fr' | 'en' | 'es')[]) urls.push(`<url><loc>${base}/${l}/${p[l]}/</loc>${(langs as ('fr' | 'en' | 'es')[]).map(a => `<xhtml:link rel="alternate" hreflang="${a}" href="${base}/${a}/${p[a]}/"/>`).join('')}</url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
