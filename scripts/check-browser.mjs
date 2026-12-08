import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { serve, launch, snapshot } from './browser-helpers.mjs';

const fixture = JSON.parse(
  await readFile(new URL('../test/fixtures/legacy-svg.json', import.meta.url), 'utf8'),
);
const legacy = execFileSync('git', ['show', fixture.commit + ':' + fixture.file]);
assert.equal(createHash('sha256').update(legacy).digest('hex'), fixture.sha256);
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

  // Font metrics vary by browser version. Compare every box against the same
  // immutable legacy script in the current browser, as well as the stored SVG.
  const referencePage = await browser.newPage();
  await referencePage.goto(server.origin + '/blank.html');
  await referencePage.addScriptTag({ content: legacy.toString('utf8') });
  const reference = await snapshot(referencePage);
  assert.deepEqual(reference.api, fixture.api);
  assert.equal(reference.svg, fixture.svg);
  await referencePage.close();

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
          same: api.Paper === api.default.Paper,
          clean: window.kity === undefined && window.Kity === undefined,
          stored: !!(document.testKity = api.default),
        };
      }, url);
      assert.deepEqual(exported.keys, fixture.api);
      assert.equal(exported.same, true);
      assert.equal(exported.clean, true);
    } else {
      await page.addScriptTag({ url });
      await page.evaluate(() => {
        document.testKity = window.Kity.default;
      });
    }
    const actual = await snapshot(page);
    assert.equal(
      await page.evaluate(() => window.CustomEvent === window.originalCustomEvent),
      true,
      filename + ': preserve native CustomEvent',
    );
    assert.deepEqual(actual, reference, filename + ': original API/SVG/geometry');
    const overloads = await page.evaluate(() => {
      const shape = new document.testKity.Rect(10, 10);
      const states = [];
      for (const setter of ['setTranslate', 'setRotate', 'setScale']) {
        const key = setter.slice(3).toLowerCase();
        shape[setter]();
        states.push(shape.transform[key]);
        shape[setter](undefined);
        states.push(shape.transform[key]);
        shape[setter](null);
        states.push(shape.transform[key]);
        shape[setter](2, 3, 4);
        states.push(shape.transform[key]);
      }
      const path = new document.testKity.Path();
      path
        .getDrawer()
        .moveTo(10, 20)
        .lineBy(5, 6)
        .arcBy(10, 20, 0, 0, 1, 30, 40)
        .carcTo(5, 0, 1, 60, 70)
        .bezierTo(1, 2, 3, 4, 5, 6)
        .close();
      return { states, path: path.getPathData() };
    });
    assert.deepEqual(
      overloads.states,
      Array.from({ length: 3 }, () => [[], [undefined], null, [2, 3, 4]]).flat(),
    );
    assert.equal(overloads.path, 'M10,20l5,6a10,20,0,0,1,30,40A5,5,0,0,1,60,70C1,2,3,4,5,6z');
    const frame = await page.evaluate(
      () =>
        new Promise((done) => {
          const kity = document.testKity;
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
      const kity = document.testKity;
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
    const rotation = await page.evaluate(async () => {
      const shape = new document.testKity.Rect(10, 10);
      new document.testKity.Paper(document.body).addShape(shape);
      await new Promise((done) => shape.fxRotate(90, 25, 'linear', 0, done));
      const point = shape.transform.matrix.transformPoint(1, 0);
      return { x: point.x, y: point.y };
    });
    assert.ok(Math.abs(rotation.x) < 1e-8 && Math.abs(rotation.y - 1) < 1e-8);
    assert.deepEqual(errors, []);
    console.log('PASS original API, SVG, geometry and animation frames: ' + filename);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
