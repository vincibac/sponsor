// Prepara locandine web e le tinte medie degli schermi (8 x 4 riquadri, luce lineare).
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { FILM } from '../src/dati.js'; import { SALE } from '../src/layout.js';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { maxBuffer: 1e8 });
mkdirSync(path.join(R, 'assets/web'), { recursive: true });
const lin = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, tinte = {};
for (const f of FILM) {
  const src = path.join(R, 'assets/04_locandine_film', f.file + '.jpg'), s = SALE.find(h => h.id === f.sala).schermo, asp = s.w / s.h;
  ff('-i', src, '-vf', 'scale=1800:-2:flags=lanczos', '-c:v', 'libwebp', '-quality', '82', path.join(R, 'assets/web', f.img + '.webp'));
  const px = ff('-i', src, '-vf', `crop=iw:iw/${asp}:0:(ih-iw/${asp})*${f.fuoco},scale=64:32:flags=area`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-');
  const t = []; for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const c = [0, 0, 0]; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) for (let k = 0; k < 3; k++) c[k] += lin(px[((j * 8 + y) * 64 + i * 8 + x) * 3 + k]) / 64; t.push(c.map(v => +v.toFixed(4))); }
  tinte[f.sala] = t;
}
writeFileSync(path.join(R, 'src/tinte.js'), '// Generato da tools/media.mjs\nexport const TINTE = ' + JSON.stringify(tinte) + ';\n');
