import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { build } from 'vite';
import { pathToFileURL } from 'node:url';
import { launch, serve } from './browser-helpers.mjs';

async function pages(directory) {
  return (
    await Promise.all(
      (await readdir(directory, { withFileTypes: true })).map((entry) => {
        const path = directory + '/' + entry.name;
        return entry.isDirectory() ? pages(path) : path.endsWith('.html') ? [path] : [];
      }),
    )
  ).flat();
}

const kityEntry = resolve('dist/kity.esm.js');
const browser = await launch();
try {
  for (const [name, root] of [
    ['render', resolve(process.env.RENDER_ROOT ?? '../kf-render')],
    ['parser', resolve(process.env.PARSER_ROOT ?? '../kf-parser')],
  ]) {
    const paths =
      name === 'render'
        ? (await pages(root + '/examples')).map((path) => path.slice(root.length + 1))
        : ['index.html', 'examples.html', 'char.html'];
    const output = resolve('.build_tmp', name);
    const { default: vendorAssets } = await import(
      pathToFileURL(resolve(root, 'scripts/vendor-assets.mjs'))
    );
    await build({
      root,
      configFile: false,
      publicDir: false,
      plugins: [vendorAssets()],
      resolve: { alias: { kity: kityEntry } },
      base: './',
      logLevel: 'error',
      build: {
        target: 'chrome86',
        cssTarget: 'chrome86',
        outDir: output,
        emptyOutDir: true,
        rolldownOptions: { input: paths.map((path) => resolve(root, path)) },
      },
    });
    const server = await serve(output);
    try {
      const origin = server.origin;
      for (const path of paths) {
        const page = await browser.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('response', (response) => {
          if (response.status() >= 400) errors.push(response.url());
        });
        await page.goto(origin + '/' + path);
        try {
          await page.waitForFunction(() => !!document.querySelector('#container svg text'), null, {
            timeout: 10000,
          });
        } catch {
          throw new Error(
            name +
              ': ' +
              path +
              ': ' +
              JSON.stringify({ errors, status: await page.locator('body').innerText() }),
          );
        }
        await page.evaluate(() => document.fonts.ready);
        assert.deepEqual(errors, [], name + ': ' + path);
        const valid = await page.evaluate(() =>
          [...document.querySelectorAll('#container svg')].every((svg) => {
            const box = svg.getBBox();
            return [box.x, box.y, box.width, box.height].every(Number.isFinite) && box.width > 0;
          }),
        );
        assert.equal(valid, true, name + ': ' + path);
        await page.close();
      }
      console.log('PASS modern ' + name + ': ' + paths.length + ' pages with rebuilt Kity');
    } finally {
      await server.close();
    }
  }
} finally {
  await browser.close();
}
