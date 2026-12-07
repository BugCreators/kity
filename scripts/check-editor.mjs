import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import process from 'node:process';
import { createServer } from 'vite';
import { launch } from './browser-helpers.mjs';

const editorRoot = resolve(process.env.EDITOR_ROOT ?? '../kityformula-editor');
const server = await createServer({
  root: editorRoot,
  configFile: false,
  server: { host: '127.0.0.1', port: 0 },
});
await server.listen();
const origin = server.resolvedUrls.local[0];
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
];
const baseline = [];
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
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    if (filename !== 'reference') {
      const body = await readFile(resolve('dist', filename), 'utf8');
      await page.route('**/lib/kitygraph.all.js', async (route) => {
        // The editor's classic script loads synchronously before its renderer.
        // ESM is imported through a blocking module bootstrap before navigation resumes.
        if (filename.endsWith('.esm.js')) {
          await page.evaluate(async (code) => {
            const blob = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
            try {
              await import(blob);
            } finally {
              URL.revokeObjectURL(blob);
            }
          }, body);
          await route.fulfill({ contentType: 'text/javascript', body: '' });
        } else await route.fulfill({ contentType: 'text/javascript', body });
      });
    }
    await page.goto(origin);
    await page.waitForFunction(() => window.kfe?.isReady());
    for (const [index, latex] of formulas.entries()) {
      const result = await page.evaluate((latex) => {
        const editor = window.kfe;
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
      window.kfe.execCommand('render', '\\placeholder');
      window.kfe.execCommand('focus');
    });
    await page.keyboard.insertText('x');
    assert.equal(await page.evaluate(() => window.kfe.execCommand('get.source')), 'x');
    assert.deepEqual(errors, []);
    console.log('PASS editor formulas and keyboard input: ' + filename);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
