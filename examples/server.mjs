// Serves the gift card page on http://localhost:4173
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

createServer(async (request, response) => {
  if (request.url !== '/') return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(await readFile(new URL('./gift-card.html', import.meta.url)));
}).listen(4173, () => console.log('Gift card page: http://localhost:4173'));
