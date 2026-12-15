import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '../..');
const routes = {
  '/': [path.join(__dirname, 'index.html'), 'text/html; charset=utf-8'],
  '/debug.html': [path.join(root, 'example/debug.html'), 'text/html; charset=utf-8'],
  '/src/Deflate.jsx': [path.join(root, 'src/Deflate.jsx'), 'text/javascript; charset=utf-8'],
  '/debug/empty-module.js': [path.join(__dirname, 'empty-module.js'), 'text/javascript; charset=utf-8'],
  '/fixture.js': [path.join(root, '.e2e-build', 'fixture.js'), 'text/javascript; charset=utf-8'],
  '/leaflet/leaflet.css': [path.join(root, 'node_modules/leaflet/dist/leaflet.css'), 'text/css; charset=utf-8'],
  '/markercluster/MarkerCluster.css': [path.join(root, 'node_modules/leaflet.markercluster/dist/MarkerCluster.css'), 'text/css; charset=utf-8'],
  '/markercluster/MarkerCluster.Default.css': [path.join(root, 'node_modules/leaflet.markercluster/dist/MarkerCluster.Default.css'), 'text/css; charset=utf-8'],
};

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
  const imageMatch = pathname.match(/^\/leaflet\/images\/([A-Za-z0-9._-]+)$/);
  const route = imageMatch
    ? [path.join(root, 'node_modules/leaflet/dist/images', imageMatch[1]), 'image/png']
    : routes[pathname];

  if (!route) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }

  fs.readFile(route[0], (error, contents) => {
    if (error) {
      response.writeHead(500);
      response.end(error.message);
      return;
    }

    response.writeHead(200, { 'Content-Type': route[1] });
    response.end(contents);
  });
});

server.listen(4173, '127.0.0.1');
