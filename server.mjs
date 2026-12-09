import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { config } from './src/config.mjs';
import { places } from './src/content.mjs';
import { home, notFound, privacy, region } from './src/markup.mjs';
import { openLeads, saveLead, validateLead } from './src/leads-store.mjs';

const database = openLeads();
const pages = new Map([
  ['/', home(config)],
  ['/privacy/', privacy(config)],
  ...places.map((place) => [`/regions/${place.slug}/`, region(config, place)])
]);
const missingPage = notFound(config);
const types = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8'
};
const documentType = 'text/html; charset=utf-8';
const jsonType = 'application/json; charset=utf-8';

function send(response, status, contentType, body) {
  response.writeHead(status, { 'Content-Type': contentType });
  response.end(body);
}

async function submit(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] ?? '')) {
    request.resume();
    return send(response, 415, jsonType, JSON.stringify({ ok: false }));
  }

  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes <= 8192) chunks.push(chunk);
  }
  if (bytes > 8192) return send(response, 413, jsonType, JSON.stringify({ ok: false }));

  let input;
  try {
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return send(response, 400, jsonType, JSON.stringify({ ok: false }));
  }
  const lead = validateLead(input);
  if (!lead) return send(response, 422, jsonType, JSON.stringify({ ok: false }));
  if (!saveLead(database, lead)) return send(response, 409, jsonType, JSON.stringify({ ok: false }));
  return send(response, 201, jsonType, JSON.stringify({ ok: true }));
}

async function serveAsset(request, response, pathname) {
  const type = types[extname(pathname)];
  if (!type) return send(response, 404, 'text/plain; charset=utf-8', 'Ресурс не найден');
  const file = join(import.meta.dirname, 'public', pathname.slice(1));
  const info = await stat(file).catch(() => null);
  if (!info?.isFile()) return send(response, 404, 'text/plain; charset=utf-8', 'Ресурс не найден');

  const tag = `"${info.size}-${Math.trunc(info.mtimeMs)}"`;
  response.setHeader('ETag', tag);
  response.setHeader('Cache-Control', 'public, max-age=3600');
  if (request.headers['if-none-match'] === tag) {
    response.writeHead(304);
    return response.end();
  }
  response.writeHead(200, { 'Content-Type': type, 'Content-Length': info.size });
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(file);
  stream.on('error', () => response.destroy());
  stream.pipe(response);
}

const server = http.createServer({ requestTimeout: 20000 }, async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('Content-Security-Policy', "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; object-src 'none'");
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    if (request.method === 'POST' && pathname === '/api/leads') return await submit(request, response);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', pathname === '/api/leads' ? 'POST' : 'GET, HEAD');
      return send(response, 405, 'text/plain; charset=utf-8', 'Метод не поддерживается');
    }

    if (pages.has(pathname)) return send(response, 200, documentType, pages.get(pathname));
    if (pages.has(`${pathname}/`)) {
      response.writeHead(308, { Location: `${pathname}/` });
      return response.end();
    }
    if (pathname === '/styles.css' || pathname === '/app.js' || /^\/assets\/[a-z\d][a-z\d.-]*$/i.test(pathname)) {
      return await serveAsset(request, response, pathname);
    }

    const origin = config.siteUrl || `http://localhost:${server.address().port}`;
    if (pathname === '/robots.txt') {
      return send(response, 200, 'text/plain; charset=utf-8', `User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`);
    }
    if (pathname === '/sitemap.xml') {
      const routes = [...pages.keys()].map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
      return send(response, 200, 'application/xml; charset=utf-8', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes}\n</urlset>\n`);
    }

    return send(response, 404, documentType, missingPage);
  } catch (error) {
    if (response.destroyed) return;
    if (response.headersSent) return response.destroy();
    console.error(error.message);
    return send(response, 500, jsonType, JSON.stringify({ ok: false }));
  }
});

server.listen(config.port, config.host, () => {
  console.log(`Солнцеток • http://${config.host}:${server.address().port}`);
});
