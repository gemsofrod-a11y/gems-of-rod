// Génère assets/thumbs/**.jpg (vignettes des catalogues). Nécessite Playwright + Chromium (poste de dev).
import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);   // Playwright du poste (global) : NODE_PATH si besoin
const { chromium } = require('playwright');
const dir = new URL('../build-thumbs/', import.meta.url).pathname; mkdirSync(dir, { recursive: true });
execSync(`npx esbuild src/thumbs.js --bundle --format=iife --log-level=warning --define:import.meta.url='"thumbs.js"' --external:module --outfile=${dir}thumbs.js`, { stdio: 'inherit' });
copyFileSync(new URL('../node_modules/manifold-3d/manifold.wasm', import.meta.url), dir + 'manifold.wasm');   // gravures : moteur booléen
writeFileSync(dir + 'index.html', '<!doctype html><meta charset="utf-8"><body><script src="thumbs.js"></script>');
const b = await chromium.launch({ args: ['--allow-file-access-from-files', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await b.newPage(); p.on('pageerror', e => console.error(e.message));
await p.goto('file://' + dir + 'index.html' + (process.argv[3] ? '?' + process.argv[3] : '') + (process.argv[2] ? '#' + process.argv[2] : ''), { waitUntil: 'commit', timeout: 0 });   // npm run thumbs -- motifs,plateaux
await p.waitForSelector('body[data-ready]', { state: 'attached', timeout: 1800000 });   // page sans contenu visible
const list = await p.evaluate(() => window.__thumbs); await b.close();
const root = process.env.THUMBS_OUT || new URL('../../src/main/assets/thumbs/', import.meta.url).pathname;
for (const [name, url] of list) { const f = root + name + '.jpg'; mkdirSync(f.slice(0, f.lastIndexOf('/')), { recursive: true }); writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); }
console.log(`${list.length} vignettes écrites dans assets/thumbs/`);
