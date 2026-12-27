import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// Match Vercel clean URLs and missing HTML responses in the local production preview.
export function previewPages() {
  return {
    name: 'ceylon-preview-pages',
    configurePreviewServer(server) {
      const out = resolve(server.config.root, server.config.build.outDir);
      const xml = readFileSync(resolve(out, 'sitemap.xml'), 'utf8');
      const pages = new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
      server.middlewares.use((req, res, next) => {
        const path = req.url.split('?')[0].replace(/\/$/, '') || '/';
        if (path.includes('.') || pages.has(path)) return next();
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(readFileSync(resolve(out, '404.html')));
      });
    },
  };
}
