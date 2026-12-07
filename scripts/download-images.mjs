// Run on a machine with internet access:  node scripts/download-images.mjs
// Copies GMP's official photographs into assets/img and switches the site to local files.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const file = 'js/data/site.js'; const src = fs.readFileSync(file, 'utf8');
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(src, ctx);
const G = ctx.window.GMP; fs.mkdirSync('assets/img', { recursive: true });
let ok = 0;
for (const p of Object.values(G.imgPaths)) {
  const url = G.config.remoteBase + encodeURI(p), out = path.join('assets/img', p.split('/').pop().replace(/ /g, '_'));
  try { const r = await fetch(url); if (!r.ok) throw new Error(r.status); fs.writeFileSync(out, Buffer.from(await r.arrayBuffer())); ok++; } catch (e) { console.warn('skip', url, e.message); }
}
console.log(ok + ' images saved');
if (ok === Object.keys(G.imgPaths).length) { fs.writeFileSync(file, src.replace('useLocalImages: false', 'useLocalImages: true')); console.log('Switched to local images.'); }
else console.log('Some images failed; the site keeps using remote URLs. Fix and re-run.');
