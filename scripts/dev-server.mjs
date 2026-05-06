import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const root = resolve(process.argv[2] || '.');
const port = Number(process.argv[3] || process.env.PORT || 5173);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url || '/', `http://localhost:${port}`).pathname);
  const target = pathname === '/' ? '/index.html' : pathname;
  const filePath = join(root, target);
  try {
    const file = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': types[extname(filePath)] || 'application/octet-stream' });
    res.end(file);
  } catch {
    const fallback = await readFile(join(root, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(fallback);
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`FlowTech site running at http://localhost:${port}`);
});
