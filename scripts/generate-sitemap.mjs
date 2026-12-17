import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { SITE_URL } from '../src/data/site.js';
import { sitePaths } from '../src/data/siteRoutes.js';

const priorities = {
  '/': '1.0',
  '/cursos': '0.9',
  '/nosotros': '0.8',
  '/inscripciones': '0.8',
  '/contacto': '0.8',
};

const urls = sitePaths
  .map((path) => {
    const loc = `${SITE_URL}${path}`;
    const priority = priorities[path] || '0.7';
    return `  <url>\n    <loc>${loc}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  })
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

const target = resolve('dist/sitemap.xml');
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, xml, 'utf8');
console.log(`sitemap.xml generado con ${sitePaths.length} rutas`);
