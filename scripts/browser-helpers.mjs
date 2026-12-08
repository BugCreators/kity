import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';

export async function serve(root = resolve('dist')) {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.jpg': 'image/jpeg',
    '.woff': 'font/woff',
  };
  const server = createServer(async (request, response) => {
    try {
      const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname).replace(
        /^\/nested\//,
        '/',
      );
      if (path === '/blank.html') {
        response.setHeader('Content-Type', types['.html']);
        response.end('<!doctype html><html><body></body></html>');
        return;
      }
      const file = resolve(root, '.' + (path.endsWith('/') ? path + 'index.html' : path));
      if (!file.startsWith(root + sep)) throw new Error('Invalid path');
      response.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
      response.end(await readFile(file));
    } catch {
      response.writeHead(404);
      response.end('Not found');
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  return {
    origin: 'http://127.0.0.1:' + server.address().port,
    close: () => new Promise((done) => server.close(done)),
  };
}

export async function launch() {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}),
  });
  console.log('Browser: Chromium ' + browser.version());
  return browser;
}

export async function snapshot(page) {
  return page.evaluate(() => {
    const k = document.testKity ?? window.kity;
    const host = document.createElement('div');
    document.body.appendChild(host);
    const paper = new k.Paper(host).setWidth(600).setHeight(400).setViewBox(0, 0, 600, 400);
    const gradient = new k.LinearGradient();
    gradient.addStop(0, 'red');
    gradient.addStop(1, 'blue');
    paper.addResource(gradient);
    const group = new k.Group().translate(20, 30);
    group.addShapes([
      new k.Rect(80, 40, 5, 10, 4).fill(gradient),
      new k.Circle(20, 120, 40).fill('#08c'),
      new k.Ellipse(30, 15, 180, 40).stroke('red', 2),
      new k.Path('M0 0 L40 30 Q80 70 100 10 Z').stroke('black'),
      new k.Text('Kity 公式 x²').setX(15).setY(130).setSize(24).fill('black'),
      new k.Polygon([
        [200, 80],
        [240, 120],
        [180, 120],
      ]).fill('green'),
    ]);
    paper.addShape(group);
    const normalize = (text) => text.replace(/kity_[a-zA-Z]+_\d+/g, 'kity_ID');
    const svg = normalize(paper.node.outerHTML);
    const boxes = group.getShapes().map((shape) => {
      const box = shape.getRenderBox(paper);
      return [box.x, box.y, box.width, box.height].map((n) => Math.round(n * 1000) / 1000);
    });
    return { api: Object.keys(k).sort(), svg, boxes };
  });
}
