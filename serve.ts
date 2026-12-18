// Tiny static server for local play-testing (Node 22+, standard library only).
//   node serve.ts [port]   ->  http://localhost:8080  (serves game/)
import { readFileSync, existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here: string = fileURLToPath(new URL('.', import.meta.url));
const port: number = Number(process.argv[2] ?? 8080);
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

createServer((req, res) => {
  const path: string = (req.url ?? '/').split('?')[0];
  const file: string = join(here, 'game', path === '/' ? 'index.html' : path);
  if (!file.startsWith(join(here, 'game')) || !existsSync(file)) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
}).listen(port, () => console.log('Emberfall Duels at http://localhost:' + port));
