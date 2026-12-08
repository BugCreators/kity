import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';
import { launch, serve } from './browser-helpers.mjs';

const editorRoot = resolve(process.env.EDITOR_ROOT ?? '../kityformula-editor');
// Serve production output so a Chrome 86 run does not depend on Vite's newer
// development client. Keep generated fixtures in this repository.
const editorOutput = resolve('.build_tmp/editor');
const { default: vendorAssets } = await import(
  pathToFileURL(resolve(editorRoot, 'scripts/vendor-assets.mjs'))
);
let server;
const formulas = [
  'x^2+y_i',
  '\\frac{a}{b}+\\sqrt{x}',
  '\\sum_{i=1}^{n}i',
  '\\int_0^1 x',
  '\\lim_{x=0}f(x)',
  '\\sin^2{x}+\\log_2{x}',
  '\\alpha+\\infty',
  '\\left(\\frac{1}{2}\\right)',
  '\\text{甲 乙}',
  '\\placeholder',
  '\\vector{x}',
  '\\hat{x}+\\overline{y}',
  '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}',
  '\\begin{cases}a&x>0\\\\b&\\alpha x\\end{cases}',
  '\\begin{array}{l|r}a&b\\\\[6pt]c&d\\end{array}',
  '\\begin{bmatrix}a&\\\\b&c\\end{bmatrix}',
  '\\begin{aligned}x&=\\begin{pmatrix}1&2\\end{pmatrix}\\\\y&=z\\end{aligned}',
  '\\dfrac{\\text{甲 乙}}{2}',
  '\\unknown{a b}+\\mathrm{甲~乙}',
];
const baseline = [];
let referenceAPI;
let referenceInteractions;

function apiSurface() {
  const surface = {};
  for (const name of Object.keys(document.testKity).sort()) {
    const value = document.testKity[name];
    const members = {};
    if (typeof value === 'function' || (value && typeof value === 'object')) {
      for (const key of Object.keys(value).sort()) {
        if (key.startsWith('__Kity')) continue;
        members[key] = typeof value[key] === 'function' ? 'function' : value[key];
      }
    }
    const prototype = {};
    if (typeof value === 'function' && value.prototype) {
      const keys = [];
      for (const key in value.prototype) keys.push(key);
      for (const key of keys.sort()) {
        if (key.startsWith('__Kity') || key === 'constructor') continue;
        prototype[key] = typeof value.prototype[key];
      }
    }
    surface[name] = { type: typeof value, members, prototype };
  }
  return surface;
}

async function interactions(page) {
  const results = [];
  const capture = async (label) => {
    results.push(
      await page.evaluate((label) => {
        const editor = document.getElementById('kfEditorContainer').editor;
        const formula = editor.execCommand('getPaper');
        const normalize = (text) => text.replace(/kity_[a-zA-Z]+_\d+/g, 'kity_ID');
        const cursor = editor.requestService('syntax.get.record.cursor');
        const box = formula.container.getRenderBox();
        return {
          label,
          source: editor.execCommand('get.source'),
          cursor: { start: cursor.startOffset, end: cursor.endOffset },
          box: [box.x, box.y, box.width, box.height],
          zoom: editor.requestService('render.get.canvas.zoom'),
          svg: normalize(formula.node.outerHTML),
        };
      }, label),
    );
  };
  await page.evaluate(() => {
    const editor = document.getElementById('kfEditorContainer').editor;
    editor.execCommand('render', 'abc');
    editor.execCommand('focus');
    const root = editor.requestService('syntax.get.root.group.info');
    editor.requestService('syntax.update.record.cursor', root.id, 1);
    editor.requestService('control.reselect');
    editor.requestService('control.update.input');
  });
  await capture('cursor');
  await page.keyboard.insertText('x');
  await capture('insert');
  assert.equal(results.at(-1).source, 'axbc');
  await page.keyboard.press('Backspace');
  await capture('delete');
  assert.equal(results.at(-1).source, 'abc');
  await page.keyboard.press('Control+z');
  await capture('undo');
  assert.equal(results.at(-1).source, 'axbc');
  await page.keyboard.press('Control+y');
  await capture('redo');
  assert.equal(results.at(-1).source, 'abc');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowRight');
  await capture('arrow keys');
  await page.keyboard.press('Control+a');
  await capture('select all');
  await page.keyboard.insertText('q');
  await capture('replace selection');
  assert.equal(results.at(-1).source, 'q');

  await page.evaluate(() => {
    const editor = document.getElementById('kfEditorContainer').editor;
    editor.execCommand('render', 'abc');
    editor.requestService('render.set.canvas.zoom', 1.5);
  });
  // Locator visibility helpers use APIs newer than Chrome 86.
  const bounds = await page.evaluate(() => {
    const node = [...document.querySelectorAll('svg text')].find(
      (text) => text.textContent === 'b',
    );
    if (!node) return null;
    const { x, y, width, height } = node.getBoundingClientRect();
    return width && height ? { x, y, width, height } : null;
  });
  assert.ok(bounds, 'text has a visible mouse target');
  const x = bounds.x + bounds.width / 2;
  const y = bounds.y + bounds.height / 2;
  // The editor puts a transparent hit area above each glyph.
  await page.mouse.click(x, y);
  await capture('mouse cursor at zoom 1.5');
  await page.mouse.dblclick(x, y);
  await capture('mouse double click selection');
  await page.keyboard.insertText('z');
  await capture('mouse selection replacement');
  await page.evaluate(() =>
    document.getElementById('kfEditorContainer').editor.requestService('render.set.canvas.zoom', 1),
  );

  await page.evaluate(() => {
    const editor = document.getElementById('kfEditorContainer').editor;
    editor.execCommand('render', '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}');
    const cell = document.querySelector('[data-environment-cell]');
    editor.requestService('syntax.update.record.cursor', cell.id, 0);
    editor.requestService('control.update.input');
    editor.requestService('control.reselect');
  });
  await page.keyboard.press('Tab');
  await capture('matrix next cell');
  assert.equal(
    await page.evaluate(() =>
      document.getElementById('kfEditorContainer').editor.execCommand('grid.edit', 'row.insert'),
    ),
    true,
  );
  await capture('matrix insert row');
  assert.equal(
    await page.evaluate(() =>
      document.getElementById('kfEditorContainer').editor.execCommand('grid.edit', 'column.insert'),
    ),
    true,
  );
  await capture('matrix insert column');

  await page.evaluate(() => {
    document
      .getElementById('kfEditorContainer')
      .editor.execCommand('render', '\\frac{a}{b}+\\sqrt{x}');
    document.getElementById('kfEditorContainer').editor.execCommand('focus');
  });
  const image = await page.evaluate(
    () =>
      new Promise((done, reject) => {
        const timeout = setTimeout(() => reject(new Error('PNG export timed out')), 10000);
        document
          .getElementById('kfEditorContainer')
          .editor.execCommand('get.image.data', (result) => {
            clearTimeout(timeout);
            done(result.img);
          });
      }),
  );
  assert.match(image, /^data:image\/png;base64,/);
  results.push({ image });
  await capture('image export restores canvas');
  return results;
}
let browser;
try {
  browser = await launch();
  for (const filename of [
    'reference',
    'kity.esm.js',
    'kity.js',
    'kity.min.js',
    'kitygraph.all.js',
    'kitygraph.all.min.js',
  ]) {
    const kityFile =
      filename === 'reference'
        ? resolve(editorRoot, 'vendor/kity/kity.esm.js')
        : resolve('dist', filename);
    const code = await readFile(kityFile, 'utf8');
    await build({
      root: editorRoot,
      configFile: false,
      publicDir: false,
      logLevel: 'error',
      resolve: { alias: { kity: 'selected-kity' } },
      plugins: [
        vendorAssets(),
        {
          name: 'selected-kity',
          resolveId(id) {
            if (id === 'selected-kity') return '\0selected-kity';
          },
          load(id) {
            if (id === '\0selected-kity') {
              return kityFile.endsWith('.esm.js') ? code : code + '\nexport default Kity.default;';
            }
          },
          transform(source, id) {
            if (id.replaceAll('\\', '/').endsWith('/src/demo/main.js')) {
              return "import kity from 'kity'; document.testKity = kity;\n" + source;
            }
          },
        },
      ],
      build: { target: 'chrome86', cssTarget: 'chrome86', outDir: editorOutput, emptyOutDir: true },
    });
    server ??= await serve(editorOutput);
    const origin = server.origin;
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });
    await page.goto(origin);
    await page.waitForFunction(() =>
      document.getElementById('kfEditorContainer').editor?.isReady(),
    );
    await page.evaluate(() => document.fonts.ready);
    const api = await page.evaluate(apiSurface);
    if (filename === 'reference') referenceAPI = api;
    else assert.deepEqual(api, referenceAPI, filename + ': editor Kity API surface');
    for (const [index, latex] of formulas.entries()) {
      const result = await page.evaluate((latex) => {
        const editor = document.getElementById('kfEditorContainer').editor;
        editor.execCommand('render', latex);
        const group = editor.execCommand('getPaper').container;
        const box = group.getRenderBox();
        return {
          source: editor.execCommand('get.source'),
          box: [box.x, box.y, box.width, box.height],
          svg: group.node.outerHTML.replace(/kity_[a-zA-Z]+_\d+/g, 'kity_ID'),
        };
      }, latex);
      assert.ok(result.box.every(Number.isFinite), filename + ': ' + latex);
      if (filename === 'reference') baseline.push(result);
      else assert.deepEqual(result, baseline[index], filename + ': editor layout/source ' + latex);
    }
    await page.evaluate(() => {
      document.getElementById('kfEditorContainer').editor.execCommand('render', '\\placeholder');
      document.getElementById('kfEditorContainer').editor.execCommand('focus');
    });
    await page.keyboard.insertText('x');
    assert.equal(
      await page.evaluate(() =>
        document.getElementById('kfEditorContainer').editor.execCommand('get.source'),
      ),
      'x',
    );
    const actualInteractions = await interactions(page);
    if (filename === 'reference') referenceInteractions = actualInteractions;
    else
      assert.deepEqual(
        actualInteractions,
        referenceInteractions,
        filename + ': editor interactions',
      );
    assert.deepEqual(errors, []);
    console.log(
      'PASS editor API, ' +
        formulas.length +
        ' formulas, selection, history, zoom, matrix and PNG: ' +
        filename,
    );
    await page.close();
  }
} finally {
  await browser?.close();
  await server?.close();
}
