// Calcola la luce rimbalzata: un volume per sala (film, lampade, cielo a tetto aperto) e uno per foyer ed esterno.
//   node tools/bake.mjs            tutto
//   node tools/bake.mjs 4 5        solo alcune sale (0 = foyer ed esterno)
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path'; import { fileURLToPath } from 'node:url';
import * as P from '../src/layout.js'; import { TINTE } from '../src/tinte.js';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), H = P.H;
const lin = h => [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
const norm = v => { const l = Math.hypot(...v); return v.map(a => a / l); };

function scena(id) {
  const B = [], L = [], T = [];
  const box = (x0, x1, y0, y1, z0, z1, alb, yaw = 0) => B.push({ c: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], h: [Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, Math.abs(z1 - z0) / 2], yaw, alb });
  const ruota = (c, h, yaw, alb) => B.push({ c, h, yaw, alb });
  if (id) {
    const h = P.SALE.find(q => q.id === id), W = h.W / 2, D = h.D, vel = lin(h.velluto).map(v => Math.min(v * 1.3 + .01, .8)), scuro = [.03, .028, .027], legno = [.13, .075, .045], moq = [.035, .034, .034], pan = lin(h.pannello);
    box(-W - 1, W + 1, h.fondo - 1, h.fondo, -1, D + 1, moq);
    const N = 12; for (let k = 1; k < h.file; k++) for (let i = 0; i < N; i++) { const a = -W + 2 * W * i / N, b = a + 2 * W / N, e = P.bordo(h, k, (a + b) / 2); box(a, b, h.fondo + (k - 1) * h.rise - .02, h.fondo + k * h.rise, e, D + .5, moq); }
    box(-W - 1, W + 1, h.fondo - 1, 9, -1, .02, scuro); box(-W - 1, W + 1, h.fondo - 1, 9, D, D + 1, [.045, .047, .05]);
    for (const l of [-1, 1]) for (const c of [{ a: -1, b: 3.5, tipo: 'scuro' }, ...P.campate(h, l), { a: D - .9, b: D + 1, tipo: 'scuro' }]) {
      const z = P.zoccolo(h, (c.a + c.b) / 2), f = Math.min(l * W, l * (W + 1)), g = Math.max(l * W, l * (W + 1));
      box(f, g, h.fondo - 1, z, c.a, c.b, scuro); box(f, g, z, 9, c.a, c.b, c.tipo === 'doghe' ? legno : c.tipo === 'colore' ? pan : scuro);
    }
    for (const p of P.poltrone(h)) { const c = Math.cos(p.yaw), n = Math.sin(p.yaw), q = (z, y, hx, hy, hz) => ruota([p.s + z * n, p.y + y, p.d + z * c], [hx, hy, hz], p.yaw, vel), w = h.passo / 2 - .06; q(-.02, .25, w, .24, .27); q(.31, .68, w, .35, .08); }
    for (const a of P.braccioli(h)) ruota([a.s, a.y + .32, a.d], [.055, .3, .28], a.yaw, vel);
    for (const t of P.tavolini(h)) { ruota([t.s, t.y + .3, t.d], [.2, .3, .3], t.yaw, legno); L.push({ p: [t.s, t.y + .85, t.d], I: .1 }); }
    if (h.palco) box(-6.6, 6.6, h.fondo, h.fondo + .32, 0, 2.7, scuro);
    const s = h.schermo, nx = 8, ny = 4;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = -s.w / 2 + s.w * (i + .5) / nx, a = 2 * s.bow * x / (s.w / 2) ** 2; T.push({ p: [x, s.y + s.h * (1 - (j + .5) / ny), P.schermoD(h, x) + .06], n: norm([-a, 0, 1]), A: s.w * s.h / nx / ny, c: TINTE[id][j * nx + i] }); }
    const u = P.luci(h);
    for (const q of u.strisce) for (let y = q.y0 + .2; y < q.y1; y += .5) L.push({ p: [q.lato * (W - .2), y, q.d], n: [-q.lato, 0, 0], I: .11 });
    for (const q of u.applique) L.push({ p: [q.lato * (W - .26), q.y, q.d], n: [-q.lato, 0, 0], I: .34 });
    for (const q of u.passi) for (let x = q.s0 + .2; x < q.s1; x += .5) L.push({ p: [q.lato * x, q.y - .04, P.bordo(h, q.k, x) - .06], n: [0, -.5, -.86], I: .022 });
    for (const x of h.porte) for (const y of [.9, 2.1]) L.push({ p: [x, y, D - .14], n: [0, 0, -1], I: .1 });
    for (const x of [-.27, .27]) for (let k = 0; k < 3; k++) L.push({ p: [x * h.W, H - .06, D * (.42 + k * .23)], n: [0, -1, 0], I: .42 * h.W * D / 200 });
    const g = [Math.ceil(h.W / .36), Math.ceil((H - h.fondo) / .32), Math.ceil(D / .36)];
    return { B, L, T, g, min: [-W, h.fondo, 0], max: [W, H, D], sala: true };
  }
  const trav = [.6, .48, .34], muro = [.035, .033, .032], noce = [.17, .095, .055], pietra = [.42, .37, .3];
  const { xs, zs, t } = P.celle();
  box(-80, 80, -1, 0, -60, 70, pietra);
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < xs.length - 1; i++) { const k = t(i, j); if (k === null) box(xs[i], xs[i + 1], 0, H, zs[j], zs[j + 1], muro); else if (k === 'sala') box(xs[i], xs[i + 1], -1, .02, zs[j], zs[j + 1], [.02, .02, .02]); else if (k === 'foyer') box(xs[i], xs[i + 1], -.5, .01, zs[j], zs[j + 1], trav); }
  for (const m of P.SMUSSI) { const dx = m.b[0] - m.a[0], dz = m.b[1] - m.a[1]; ruota([(m.a[0] + m.b[0]) / 2, H / 2, (m.a[1] + m.b[1]) / 2], [Math.hypot(dx, dz) / 2, H / 2, m.sp / 2], -Math.atan2(dz, dx), noce); }
  for (let x = -7.5; x <= 7.51; x += 1.25) box(x - .05, x + .05, 0, H, 13.7, 13.9, muro);
  for (const k of [-1, 1]) { box(k * 8.5, k * 8.44, 0, H, 5.2, 10, noce); box(k * 7.8, k * 8.4, 0, 2, 5.6, 9.6, noce); }
  box(-6.1, -5, 0, 1.05, 5.6, 9.4, noce); box(3.2, 6.6, 0, 1.05, 5.4, 9.6, [.4, .32, .24]);
  for (const x of [-3, 3]) L.push({ p: [x, 2, 2.9], n: [0, 0, 1], I: .25 });
  for (const k of [-1, 1]) { for (let z = 6; z < 9.6; z += .9) L.push({ p: [k * 7.6, 2.4, z], n: [-k, -.3, 0], I: .3 }); for (const z of [-13, -9.5, -6, -3]) L.push({ p: [k * 9.5, 3.4, z], n: [0, -1, 0], I: .3 }); for (const x of [10, 13]) L.push({ p: [k * x, 3.4, -.5], n: [0, -1, 0], I: .3 }); for (const z of [3.2, 11.3]) L.push({ p: [k * 9.6, 3.2, z], n: [0, -1, 0], I: .35 }); }
  return { B, L, T, g: [92, 10, 72], min: [-27.6, 0, -17.6], max: [27.6, 6, 25.6], sala: false };
}

function calcola(id) {
  const S = scena(id), { B, L, T, g, min, max, sala } = S, sole = norm(P.SOLE);
  let seme = 1234567 + id * 7919; const rnd = () => { seme = (seme + 0x6D2B79F5) | 0; let t = Math.imul(seme ^ seme >>> 15, 1 | seme); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // Gerarchia di volumi sulle scatole ruotate attorno alla verticale.
  const n = B.length, C = new Float64Array(n * 8); const ab = B.map((b, i) => { const c = Math.cos(b.yaw), s = Math.sin(b.yaw), ex = Math.abs(c) * b.h[0] + Math.abs(s) * b.h[2], ez = Math.abs(s) * b.h[0] + Math.abs(c) * b.h[2]; C.set([...b.c, ...b.h, c, s], i * 8); return [b.c[0] - ex, b.c[1] - b.h[1], b.c[2] - ez, b.c[0] + ex, b.c[1] + b.h[1], b.c[2] + ez]; });
  const nodi = [], ord = []; (function fai(v) { const a = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const i of v) for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], ab[i][k]); a[k + 3] = Math.max(a[k + 3], ab[i][k + 3]); } const me = nodi.length; nodi.push(null); if (v.length <= 3) { const s = ord.length; ord.push(...v); nodi[me] = [...a, -1, s, v.length]; return me; } let k = 0; for (let q = 1; q < 3; q++) if (a[q + 3] - a[q] > a[k + 3] - a[k]) k = q; v = [...v].sort((p, q) => ab[p][k] + ab[p][k + 3] - ab[q][k] - ab[q][k + 3]); const m = v.length >> 1; fai(v.slice(0, m)); const r = fai(v.slice(m)); nodi[me] = [...a, r, 0, 0]; return me; })(B.map((_, i) => i));
  const NB = Float64Array.from(nodi.flat()), pila = new Int32Array(64); let hT = 0, hI = -1, nX = 0, nY = 0, nZ = 0;
  function raggio(ox, oy, oz, dx, dy, dz, tm, ombra) {
    const ix = 1 / (dx || 1e-12), iy = 1 / (dy || 1e-12), iz = 1 / (dz || 1e-12); hT = tm; hI = -1; let sp = 0; pila[sp++] = 0;
    while (sp) {
      const o = pila[--sp], q = o * 9; let a = (NB[q] - ox) * ix, b = (NB[q + 3] - ox) * ix, t0 = Math.min(a, b), t1 = Math.max(a, b); a = (NB[q + 1] - oy) * iy; b = (NB[q + 4] - oy) * iy; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); a = (NB[q + 2] - oz) * iz; b = (NB[q + 5] - oz) * iz; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); if (t1 < Math.max(t0, 0) || t0 > hT) continue;
      if (NB[q + 6] >= 0) { pila[sp++] = NB[q + 6]; pila[sp++] = o + 1; continue; }
      for (let e = NB[q + 7], f = e + NB[q + 8]; e < f; e++) {
        const i = ord[e], j = i * 8, X = ox - C[j], Y = oy - C[j + 1], Z = oz - C[j + 2], c = C[j + 6], s = C[j + 7], lx = X * c - Z * s, lz = X * s + Z * c, vx = dx * c - dz * s, vz = dx * s + dz * c, jx = 1 / (vx || 1e-12), jz = 1 / (vz || 1e-12);
        let ax = (-C[j + 3] - lx) * jx, bx = (C[j + 3] - lx) * jx, ay = (-C[j + 4] - Y) * iy, by = (C[j + 4] - Y) * iy, az = (-C[j + 5] - lz) * jz, bz = (C[j + 5] - lz) * jz;
        const nx = Math.min(ax, bx), ny = Math.min(ay, by), nz = Math.min(az, bz), n0 = Math.max(nx, ny, nz), n1 = Math.min(Math.max(ax, bx), Math.max(ay, by), Math.max(az, bz));
        if (n1 < n0 || n0 < 1e-5 || n0 >= hT) continue; hT = n0; hI = i; if (ombra) return true;
        if (n0 === nx) { const g = vx > 0 ? -1 : 1; nX = g * c; nY = 0; nZ = -g * s; } else if (n0 === ny) { nX = nZ = 0; nY = dy > 0 ? -1 : 1; } else { const g = vz > 0 ? -1 : 1; nX = g * s; nY = 0; nZ = g * c; }
      }
    }
    return hI >= 0;
  }
  const dentro = (x, y, z) => { for (let i = 0; i < n; i++) { const j = i * 8, X = x - C[j], Y = y - C[j + 1], Z = z - C[j + 2], c = C[j + 6], s = C[j + 7]; if (Math.abs(Y) < C[j + 4] + .01 && Math.abs(X * c - Z * s) < C[j + 3] + .01 && Math.abs(X * s + Z * c) < C[j + 5] + .01) return true; } return false; };
  const vede = (x, y, z, q) => { const dx = q[0] - x, dy = q[1] - y, dz = q[2] - z, l = Math.hypot(dx, dy, dz); return !raggio(x, y, z, dx / l, dy / l, dz / l, l - .03, true); };
  const cieloC = d => { const u = Math.max(d, 0); return [.55 - .2 * u, .6 - .12 * u, .68 + .05 * u]; };
  // Luce diretta nel punto q con normale N (senza N: radianza media e suo primo momento).
  const nT = T.length, nL = L.length, soleC = [6.2, 4.3, 2.5];
  const pt = (q, x, y, z) => { const dx = q.p[0] - x, dy = q.p[1] - y, dz = q.p[2] - z, r2 = Math.max(dx * dx + dy * dy + dz * dz, .06), r = Math.sqrt(r2); let c = 1; if (q.n) c = Math.max(-(dx * q.n[0] + dy * q.n[1] + dz * q.n[2]) / r, 0); return [dx / r, dy / r, dz / r, c / r2]; };
  const [gx, gy, gz] = g, NP = gx * gy * gz, F = 20, out = new Float32Array(NP * F), ok = new Uint8Array(NP), RAG = sala ? 224 : 160, st = [0, 1, 2].map(k => (max[k] - min[k]) / g[k]);
  for (let c = 0, k = 0; k < gz; k++) for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++, c++) {
    const x = min[0] + (i + .5) * st[0], y = min[1] + (j + .5) * st[1], z = min[2] + (k + .5) * st[2]; if (dentro(x, y, z)) continue; ok[c] = 1; const o = c * F;
    const agg = (dx, dy, dz, r, gg, b, l, s) => { out[o] += r; out[o + 1] += gg; out[o + 2] += b; out[o + 3] += l; for (let a = 0; a < 3; a++) { const w = a === 0 ? dx : a === 1 ? dy : dz, e = o + 4 + a * 4; out[e] += r * w; out[e + 1] += gg * w; out[e + 2] += b * w; out[e + 3] += l * w; } out[o + 16] += s * dx; out[o + 17] += s * dy; out[o + 18] += s * dz; out[o + 19] += s; };
    for (const q of T) { const v = pt(q, x, y, z), w = Math.min(v[3] * q.A, 5) / (4 * Math.PI); if (w > 1e-6 && vede(x, y, z, q.p)) agg(v[0], v[1], v[2], q.c[0] * w, q.c[1] * w, q.c[2] * w, 0, 0); }
    for (const q of L) { const v = pt(q, x, y, z), w = v[3] * q.I / (4 * Math.PI); if (w > 1e-6 && vede(x, y, z, q.p)) sala ? agg(v[0], v[1], v[2], 0, 0, 0, w, 0) : agg(v[0], v[1], v[2], w * 2.2, w * 1.2, w * .5, 0, 0); }
    const r0 = rnd(), r1 = rnd();
    for (let q = 0; q < RAG; q++) {
      const cz = 1 - 2 * ((q + r0) / RAG), sz = Math.sqrt(1 - cz * cz), f = 2 * Math.PI * ((q * .6180339887 + r1) % 1), Dx = sz * Math.cos(f), Dy = cz, Dz = sz * Math.sin(f);
      let ox = x, oy = y, oz = z, dx = Dx, dy = Dy, dz = Dz, tr = 1, tg = 1, tb = 1, ts = 1, r = 0, gg = 0, b = 0, l = 0, s = 0;
      for (let salto = 0; salto < 4; salto++) {
        let alb, preso = raggio(ox, oy, oz, dx, dy, dz, 200, false);
        if (sala && dy > 0 && (H - oy) / dy < (preso ? hT : 1e9)) { s += ts; ts = 0; hT = (H - oy) / dy; nX = nZ = 0; nY = -1; alb = [.05, .05, .05]; preso = true; }
        else if (!preso) { if (!sala) { const e = cieloC(dy); if (dy > -.02) { r += tr * e[0]; gg += tg * e[1]; b += tb * e[2]; s += ts; } } break; }
        else alb = B[hI].alb;
        ox += dx * hT + nX * .002; oy += dy * hT + nY * .002; oz += dz * hT + nZ * .002; const mx = nX, my = nY, mz = nZ; tr *= alb[0]; tg *= alb[1]; tb *= alb[2]; ts *= (alb[0] + alb[1] + alb[2]) / 3; const tl = .6 * tr + .3 * tg + .1 * tb;
        if (sala) for (let e = 0; e < 2; e++) { const p = T[(rnd() * nT) | 0], v = pt(p, ox, oy, oz), w = Math.max(v[0] * mx + v[1] * my + v[2] * mz, 0) * Math.min(v[3] * p.A, 5) / Math.PI * nT / 2; if (w > 1e-6 && vede(ox, oy, oz, p.p)) { r += tr * w * p.c[0]; gg += tg * w * p.c[1]; b += tb * w * p.c[2]; } }
        else { const w = Math.max(sole[0] * mx + sole[1] * my + sole[2] * mz, 0); if (w > 0 && !raggio(ox, oy, oz, sole[0], sole[1], sole[2], 200, true)) { r += tr * w * soleC[0] / Math.PI; gg += tg * w * soleC[1] / Math.PI; b += tb * w * soleC[2] / Math.PI; } }
        for (let e = 0; e < 2; e++) { const p = L[(rnd() * nL) | 0], v = pt(p, ox, oy, oz), w = Math.min(Math.max(v[0] * mx + v[1] * my + v[2] * mz, 0) * v[3] * p.I / Math.PI * nL / 2, 3); if (w > 1e-6 && vede(ox, oy, oz, p.p)) { if (sala) l += tl * w; else { r += tr * w * 2.2; gg += tg * w * 1.2; b += tb * w * .5; } } }
        if (tr + tg + tb < .004) break;
        const a = 2 * Math.PI * rnd(), u = rnd(), sr = Math.sqrt(u); let tx = Math.abs(mx) > .5 ? 0 : 1, ty = tx ? 0 : 1; const px = ty * mz, py = -tx * mz, pz = tx * my - ty * mx, pl = Math.hypot(px, py, pz) || 1, Ax = px / pl, Ay = py / pl, Az = pz / pl, Bx = my * Az - mz * Ay, By = mz * Ax - mx * Az, Bz = mx * Ay - my * Ax, cu = Math.sqrt(1 - u);
        dx = Ax * sr * Math.cos(a) + Bx * sr * Math.sin(a) + mx * cu; dy = Ay * sr * Math.cos(a) + By * sr * Math.sin(a) + my * cu; dz = Az * sr * Math.cos(a) + Bz * sr * Math.sin(a) + mz * cu;
      }
      agg(Dx, Dy, Dz, r / RAG, gg / RAG, b / RAG, l / RAG, s / RAG);
    }
  }
  // Riempie i punti chiusi dentro i solidi con la media dei vicini validi.
  let vivi = ok; for (let giro = 0; giro < 6; giro++) { const nuovi = vivi.slice(); for (let c = 0, k = 0; k < gz; k++) for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++, c++) { if (vivi[c]) continue; let m = 0; const a = new Float64Array(F); for (let q = 0; q < 27; q++) { const X = i + q % 3 - 1, Y = j + ((q / 3) | 0) % 3 - 1, Z = k + ((q / 9) | 0) - 1; if (X < 0 || Y < 0 || Z < 0 || X >= gx || Y >= gy || Z >= gz) continue; const e = X + gx * (Y + gy * Z); if (!vivi[e]) continue; m++; for (let w = 0; w < F; w++) a[w] += out[e * F + w]; } if (m) { nuovi[c] = 1; for (let w = 0; w < F; w++) out[c * F + w] = a[w] / m; } } vivi = nuovi; }
  // Codifica: medie in radice su 8 bit, direzioni come frazione della media.
  const mx = [0, 0, 0]; for (let c = 0; c < NP; c++) { const o = c * F; mx[0] = Math.max(mx[0], out[o], out[o + 1], out[o + 2]); mx[1] = Math.max(mx[1], out[o + 3]); mx[2] = Math.max(mx[2], out[o + 19]); }
  const by = new Uint8Array(NP * F), rad = (v, m) => Math.round(Math.sqrt(Math.max(v, 0) / (m || 1)) * 255), dir = (v, m) => Math.round(Math.max(-1, Math.min(1, m > 1e-9 ? v / m : 0)) * 127) + 128;
  for (let c = 0; c < NP; c++) { const o = c * F; for (let a = 0; a < 3; a++) by[o + a] = rad(out[o + a], mx[0]); by[o + 3] = rad(out[o + 3], mx[1]); for (let e = 0; e < 3; e++) for (let a = 0; a < 4; a++) by[o + 4 + e * 4 + a] = dir(out[o + 4 + e * 4 + a], out[o + a]); for (let e = 0; e < 3; e++) by[o + 16 + e] = dir(out[o + 16 + e], out[o + 19]); by[o + 19] = rad(out[o + 19], mx[2]); }
  let media = [0, 0, 0, 0]; for (let c = 0; c < NP; c++) for (let a = 0; a < 4; a++) media[a] += out[c * F + a] / NP;
  return { g, min, max, mx, by, media };
}

if (isMainThread) {
  const ids = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [0, 1, 2, 3, 4, 5]; mkdirSync(path.join(R, 'dati-luce'), { recursive: true });
  await Promise.all(ids.map(id => new Promise((si, no) => { const t = Date.now(); new Worker(fileURLToPath(import.meta.url), { workerData: id }).on('message', m => { writeFileSync(path.join(R, 'dati-luce', id + '.js'), `(window.__CINEMA_LUCE=window.__CINEMA_LUCE||{})[${id}]={g:${JSON.stringify(m.g)},min:${JSON.stringify(m.min)},max:${JSON.stringify(m.max)},mx:${JSON.stringify(m.mx)},b:"${Buffer.from(m.by).toString('base64')}"};`); console.log(id, m.g.join('x'), ((Date.now() - t) / 1000).toFixed(0) + 's', 'medie', m.media.map(v => v.toFixed(4)).join(' ')); si(); }).on('error', no); })));
} else parentPort.postMessage(calcola(workerData));
