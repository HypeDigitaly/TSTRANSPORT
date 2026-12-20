// Lokální náhled buildu (adapter @astrojs/netlify nepodporuje `astro preview`).
// Emuluje Netlify: index.html ve složkách, / na konci URL, 404 podle jazyka.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { brotliCompressSync } from 'node:zlib';

const root = join(import.meta.dirname, '..', 'dist');
const port = Number(process.env.PORT ?? 4321);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webm': 'video/webm', '.mp4': 'video/mp4', '.webmanifest': 'application/manifest+json',
};
const isFile = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://x');
  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^([/\\])+/, '');
  let file = join(root, rel);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  if (await isFile(file)) return send(res, file, 200, req);
  if (await isFile(join(file, 'index.html'))) {
    if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: url.pathname + '/' + url.search }).end(); return; }
    return send(res, join(file, 'index.html'), 200, req);
  }
  const nf = url.pathname.startsWith('/de/') ? 'de/404/index.html' : url.pathname.startsWith('/en/') ? 'en/404/index.html' : '404.html';
  return send(res, join(root, nf), 404, req);
}).listen(port, () => console.log(`serve-dist: http://localhost:${port}`));

async function send(res, file, status, req) {
  let body;
  try { body = await readFile(file); } catch { res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' }).end('dist se právě přestavuje, obnov stránku.'); return; }
  const type = types[extname(file)] ?? 'application/octet-stream';
  const range = req.headers.range;
  if (range && (type.startsWith('video/'))) {
    const [s, e] = range.replace('bytes=', '').split('-');
    const start = Number(s); const end = e ? Number(e) : body.length - 1;
    res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
    res.end(body.subarray(start, end + 1));
    return;
  }
  const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes' };
  if (/text|javascript|json|xml|svg/.test(type) && /\bbr\b/.test(req.headers['accept-encoding'] ?? '')) {
    body = brotliCompressSync(body); headers['Content-Encoding'] = 'br'; headers['Vary'] = 'Accept-Encoding';
  }
  if (/^\/_astro\/|^\/video\//.test(new URL(req.url ?? '/', 'http://x').pathname)) headers['Cache-Control'] = 'public, max-age=31536000, immutable';
  if (process.env.CSP) headers['Content-Security-Policy'] = process.env.CSP; // test CSP z netlify.toml
  headers['Content-Length'] = body.length;
  res.writeHead(status, headers);
  res.end(body);
}
