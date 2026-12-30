// Compila il sito nella cartella del prototipo: apribile sia da disco sia da server.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { FILM } from '../src/dati.js';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), p = (...a) => path.join(R, ...a);
await build({ entryPoints: [p('src/main.js')], bundle: true, minify: !process.argv.includes('--chiaro'), format: 'iife', target: 'es2022', outfile: p('cinema-3d.bundle.js'), legalComments: 'none', logLevel: 'info' });
writeFileSync(p('assets-inline.js'), 'window.__CINEMA_ASSETS=' + JSON.stringify(Object.fromEntries(FILM.map(f => [f.img, 'data:image/webp;base64,' + readFileSync(p('assets/web', f.img + '.webp')).toString('base64')]))) + ';');
for (const f of ['index.html', 'style.css']) copyFileSync(p('src', f), p(f));
