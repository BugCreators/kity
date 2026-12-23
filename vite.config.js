import { defineConfig } from 'vite';
import { readFileSync, readdirSync } from 'node:fs';

const license = readFileSync(new URL('./LICENSE', import.meta.url), 'utf8');
const newline = String.fromCharCode(10);
const easingLicenses = readFileSync(new URL('./src/animate/easing.js', import.meta.url), 'utf8')
  .split('/*')
  .slice(1)
  .map((block) => block.split('*/')[0])
  .join(newline);
const banner =
  ('/*! Kity 2.0.4 | ' + license.replaceAll('*/', '* /') + easingLicenses + ' */')
    .split(newline)
    .map((line) => line.trimEnd())
    .join(newline) + newline;

function pages(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = directory + '/' + entry.name;
    return entry.isDirectory() ? pages(file) : file.endsWith('.html') ? [file] : [];
  });
}

export default defineConfig(({ mode }) => ({
  base: './',
  publicDir: false,
  plugins: [
    {
      name: 'kity-license-notices',
      generateBundle(_options, bundle) {
        for (const chunk of Object.values(bundle)) {
          if (
            chunk.type === 'chunk' &&
            (mode === 'library' ||
              Object.keys(chunk.modules).some((id) => id.includes('/src/graphic/')))
          ) {
            chunk.code = banner + chunk.code;
          }
        }
      },
    },
  ],
  build: {
    target: 'chrome86',
    cssTarget: 'chrome86',
    ...(mode === 'library' || mode === 'formula'
      ? {
          copyPublicDir: false,
          emptyOutDir: false,
          lib: { entry: mode === 'formula' ? 'src/formula.js' : 'src/index.js' },
          rolldownOptions: {
            output: (mode === 'formula'
              ? [
                  { format: 'es', entryFileNames: 'kity.formula.esm.js' },
                  { format: 'iife', name: 'KityFormula', entryFileNames: 'kity.formula.min.js' },
                  {
                    format: 'iife',
                    name: 'KityFormula',
                    entryFileNames: 'kity.formula.js',
                    minify: 'dce-only',
                  },
                ]
              : [
                  { format: 'es', entryFileNames: 'kity.esm.js' },
                  { format: 'iife', name: 'Kity', entryFileNames: 'kity.min.js' },
                  { format: 'iife', name: 'Kity', entryFileNames: 'kity.js', minify: 'dce-only' },
                  { format: 'iife', name: 'Kity', entryFileNames: 'kitygraph.all.min.js' },
                  {
                    format: 'iife',
                    name: 'Kity',
                    entryFileNames: 'kitygraph.all.js',
                    minify: 'dce-only',
                  },
                ]
            ).map((output) => ({ ...output, exports: 'named' })),
          },
        }
      : { rolldownOptions: { input: ['index.html', ...pages('example')] } }),
  },
}));
