import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const distIndexPath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

if (!fs.existsSync(distIndexPath) || !fs.existsSync(ssrEntryPath)) {
  console.error('Error: run "vite build" and "vite build --ssr src/entry-server.tsx --outDir dist-ssr" first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
const { ROUTES, getCanonicalUrl, renderRouteHtml, renderNotFoundHtml } = await import(
  pathToFileURL(ssrEntryPath).href
);

for (const route of ROUTES) {
  const html = renderRouteHtml(baseHtml, route);
  if (route.path === '/') {
    fs.writeFileSync(distIndexPath, html, 'utf8');
  } else {
    const slug = route.path.replace(/^\/+/, '');
    const outDir = path.join(distDir, slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

// Generate static 404.html so removed old routes return real HTTP 404 without soft-404s
fs.writeFileSync(path.join(distDir, '404.html'), renderNotFoundHtml(baseHtml), 'utf8');

// Regenerate sitemap.xml from ROUTES
const sitemapLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...ROUTES.flatMap((route) => {
    const priority = route.path === '/' ? '1.0' : route.path === '/privacidade' ? '0.3' : '0.8';
    return [
      '  <url>',
      `    <loc>${getCanonicalUrl(route.path)}</loc>`,
      '    <changefreq>weekly</changefreq>',
      `    <priority>${priority}</priority>`,
      '  </url>',
    ];
  }),
  '</urlset>',
  '',
];
const sitemapXml = sitemapLines.join('\n');
fs.writeFileSync(path.join(rootDir, 'public', 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// Clean temporary SSR bundle
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`[SSG] Pre-rendered ${ROUTES.length} Braga routes + 404.html and updated sitemap.xml.`);
