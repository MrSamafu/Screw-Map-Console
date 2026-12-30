// Fabrique les images des schémas à partir des modèles 3D : node tools/schemas/build.js [filtre]
// Besoin : `three` (0.170) et `playwright` (Chromium), installés hors de l'app, par exemple avec NODE_PATH.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { chromium } = require('playwright');
const root = path.join(__dirname, '../..'), three = path.dirname(path.dirname(require.resolve('three')));
const img = path.join(root, 'assets/etapes'), gen = path.join(root, 'src/illustrations');
const cache = path.join(process.env.CACHE || '/tmp', 'schemas-cache.json');
const mime = { '.js': 'text/javascript', '.html': 'text/html' };
(async () => {
  const srv = http.createServer((q, r) => {
    const u = q.url.split('?')[0], f = u.startsWith('/three/') ? path.join(three, u.slice(6)) : path.join(__dirname, u);
    fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
  }).listen(0);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const open = async () => { const p = await browser.newPage(); p.on('pageerror', (e) => { throw e; }); await p.goto(`http://localhost:${srv.address().port}/page.html?ss=${process.env.SS || 6}`); await p.waitForFunction('window.ready'); return p; };
  const pages = await Promise.all([open(), open(), open(), open()]);
  const keys = await pages[0].evaluate('keys'), old = fs.existsSync(cache) ? JSON.parse(fs.readFileSync(cache)) : {};
  const todo = keys.filter((k) => new RegExp(process.argv[2] || '.').test(k)); const res = Object.fromEntries(keys.filter((k) => old[k]).map((k) => [k, old[k]])); let i = 0;
  const heads = !old.heads?.['croix-or'] || !process.argv[2] ? await pages[0].evaluate('screws()') : old.heads;
  await Promise.all(pages.map(async (p) => { while (i < todo.length) { const k = todo[i++]; res[k] = await p.evaluate((x) => run(x), k); console.log(k); } }));
  await browser.close(); srv.close();
  fs.writeFileSync(cache, JSON.stringify({ ...res, heads }));
  // Images, dédoublonnées par contenu.
  fs.rmSync(img, { recursive: true, force: true }); fs.mkdirSync(img, { recursive: true });
  const seen = {}, names = [];
  const put = (url, name) => { if (!url) return undefined; const b = Buffer.from(url.split(',')[1], 'base64'), h = crypto.createHash('md5').update(b).digest('hex'); if (!seen[h]) { seen[h] = name; names.push(name); fs.writeFileSync(path.join(img, `${name}.webp`), b); } return seen[h]; };
  const photos = require('./photos.json'), scenes = {};
  for (const k of keys.filter((x) => res[x])) {
    const s = res[k], n = k.replace('/', '-'), clean = (o) => JSON.parse(JSON.stringify(o, (_, v) => v ?? undefined));
    const [base, ...mv] = s.layers;
    scenes[k] = clean({ view: s.view ?? '', img: put(base.img, n), moves: mv.length ? mv.map((l, j) => { const m = s.moves[j], z = ([x, y] = [0, 0]) => (x || y ? [x, y] : undefined); return { img: put(l.img, `${n}-${j + 1}`), back: put(l.back, `${n}-${j + 1}-dos`), shadow: put(l.shadow, `${n}-${j + 1}-ombre`), d: z(l.d), from: z(s.froms[j] ?? undefined), origin: s.origins[j], arrow: s.arrows[j] ?? undefined, ...m }; }) : undefined, rings: s.rings, screws: s.screws, alternate: s.alternate, gold: s.gold, screwsAt: s.screwsAt, photos: photos[k] });
  }
  for (const [h, u] of Object.entries(heads)) put(u, `vis-${h}`);
  const head = '// Fichier fabriqué par tools/schemas/build.js. Ne pas modifier à la main.\n';
  fs.writeFileSync(path.join(gen, 'scenes.gen.ts'), `${head}import type { Scene } from './types.ts';\n\nexport const rendered: Record<string, Scene> = {\n${Object.entries(scenes).map(([k, s]) => `  '${k}': ${JSON.stringify(s)},`).join('\n')}\n};\n`);
  fs.writeFileSync(path.join(gen, 'images.gen.ts'), `${head}import type { ImageSourcePropType } from 'react-native';\n\nexport const images: Record<string, ImageSourcePropType> = {\n${names.sort().map((n) => `  '${n}': require('../../assets/etapes/${n}.webp'),`).join('\n')}\n};\n`);
  const size = names.reduce((t, n) => t + fs.statSync(path.join(img, `${n}.webp`)).size, 0); console.log(names.length, 'images', Math.round(size / 1024), 'Ko');
})();
