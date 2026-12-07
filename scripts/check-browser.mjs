import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { serve, launch, snapshot } from './browser-helpers.mjs';

const fixture = JSON.parse(
  await readFile(new URL('../test/fixtures/legacy-svg.json', import.meta.url), 'utf8'),
);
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

const server = await serve();
let browser;
try {
  browser = await launch();
  const examples = await pages('dist/example');
  for (const file of ['dist/index.html', ...examples]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.goto(server.origin + '/nested/' + file.slice(5));
    assert.deepEqual(errors, [], file + ': initialization');
    const listing = file.endsWith('/index.html') || file.endsWith('/convolvematrix.html');
    if (!listing || file === 'dist/index.html') {
      assert.ok(await page.locator('svg').count(), file + ': expected an SVG canvas');
    }
    // Wait for SVG image resources and linked iframe pages as well as module initialization.
    await page.waitForLoadState('load');
    assert.deepEqual(errors, [], file);
    await page.close();
  }
  console.log('PASS homepage and ' + examples.length + ' examples under a deployment subdirectory');

  for (const filename of [
    'kity.esm.js',
    'kity.js',
    'kity.min.js',
    'kitygraph.all.js',
    'kitygraph.all.min.js',
  ]) {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(server.origin + '/blank.html');
    await page.evaluate(() => {
      window.originalCustomEvent = window.CustomEvent;
    });
    const url = server.origin + '/' + filename;
    if (filename.endsWith('.esm.js')) {
      const exported = await page.evaluate(async (url) => {
        const api = await import(url);
        return {
          keys: Object.keys(api)
            .filter((key) => key !== 'default')
            .sort(),
          same: api.default === window.kity && api.Paper === window.kity.Paper,
        };
      }, url);
      assert.deepEqual(exported.keys, fixture.api);
      assert.equal(exported.same, true);
    } else await page.addScriptTag({ url });
    const actual = await snapshot(page);
    assert.equal(
      await page.evaluate(() => window.CustomEvent === window.originalCustomEvent),
      true,
      filename + ': preserve native CustomEvent',
    );
    assert.deepEqual(
      actual,
      { api: fixture.api, svg: fixture.svg, boxes: fixture.boxes },
      filename + ': original API/SVG/geometry',
    );
    const frame = await page.evaluate(
      () =>
        new Promise((done) => {
          const kity = window.kity;
          let canceled = false;
          const skipped = kity.requestFrame(() => {
            canceled = true;
          });
          kity.releaseFrame(skipped);
          kity.requestFrame((frame) =>
            done({ canceled, index: frame.index, elapsed: frame.elapsed }),
          );
        }),
    );
    assert.equal(frame.canceled, false);
    assert.equal(frame.index, 0);
    assert.ok(frame.elapsed >= 0);
    const events = await page.evaluate(async () => {
      const kity = window.kity;
      const shape = new kity.Rect(10, 10);
      const paper = new kity.Paper(document.body);
      paper.addShape(shape);
      let clicks = 0,
        once = 0;
      const onClick = () => clicks++;
      shape.on('click', onClick);
      shape.once('click', () => once++);
      shape.node.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      shape.node.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      shape.off('click', onClick);
      shape.node.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      const target = { value: 0 };
      const animator = new kity.Animator(0, 10, (target, value) => {
        target.value = value;
      });
      const timeline = await new Promise((done) => {
        const timeline = animator.create(target, 25, 'linear', () => done(timeline));
        timeline.play();
      });
      return { clicks, once, value: target.value, status: timeline.status };
    });
    assert.deepEqual(events, { clicks: 2, once: 1, value: 10, status: 'finished' });
    assert.deepEqual(errors, []);
    console.log('PASS original API, SVG, geometry and animation frames: ' + filename);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
