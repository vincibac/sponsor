// Pianta metrica del multisala. La leggono sia la scena (three.js) sia il calcolo della luce (tools/bake.mjs).
// Ogni sala vive in coordinate proprie: s = destra dello spettatore, y = alto, d = distanza dalla parete dello schermo.
export const H = 5.45;                       // taglio dei muri e quota del soffitto (il foyer è a quota 0, le platee scendono)
export const SOLE = [-.62, .42, .66];        // da dove arriva il sole: sud-ovest, basso

const base = { rise: .3, armW: .12 };
export const SALE = [
  { ...base, id: 1, tag: 'IMAX', box: [-8.5, 8.5, -15, -1], yaw: 0, prezzo: 13.5, file: 6, posti: 14, passo: .74, d0: 5.5, pitch: 1.28, dc: -9, rise: .34,
    schermo: { d: .8, w: 13.5, h: 5.6, y: -.92, bow: 1.25 }, velluto: '#5a1422', pannello: '#4a1420', palco: true, accento: [1, 1] },
  { ...base, id: 2, tag: 'ATMOS', box: [-25, -10.5, -15, -2.5], yaw: 0, prezzo: 11.5, file: 7, posti: 10, passo: .8, d0: 4.35, pitch: 1.1, dc: -20,
    schermo: { d: .8, w: 11.2, h: 4.7, y: -.72, bow: .5 }, velluto: '#13233d', pannello: '#122a55', accento: [1, 0] },
  { ...base, id: 3, tag: 'VIP', box: [10.5, 25, -15, -2.5], yaw: 0, prezzo: 18, file: 4, posti: 8, passo: .74, d0: 4.7, pitch: 1.95, dc: -16, rise: .34, vip: true,
    schermo: { d: .8, w: 10.8, h: 4.5, y: -.12, bow: .7 }, velluto: '#9c5628', pannello: '#7a4622', accento: [0, 1] },
  { ...base, id: 4, tag: '4K LASER', box: [-25, -11, 1.5, 13], yaw: Math.PI / 2, prezzo: 10.5, file: 6, posti: 8, passo: .82, d0: 5.2, pitch: 1.4,
    schermo: { d: .8, w: 9.4, h: 4.1, y: -.3, bow: 0 }, velluto: '#8f1927', pannello: '#8a1622', accento: [1, 0] },
  { ...base, id: 5, tag: 'FAMILY', box: [11, 25, 1.5, 13], yaw: -Math.PI / 2, prezzo: 8.5, file: 6, posti: 8, passo: .82, d0: 5.2, pitch: 1.4,
    schermo: { d: .8, w: 9.4, h: 4.1, y: -.3, bow: 0 }, velluto: '#1b5e63', pannello: '#14585c', accento: [0, 1] },
];
for (const h of SALE) {
  const [x0, x1, z0, z1] = h.box, giro = h.yaw !== 0;
  h.W = giro ? z1 - z0 : x1 - x0; h.D = giro ? x1 - x0 : z1 - z0;
  h.fondo = -(h.file - 1) * h.rise;          // pavimento ai piedi dello schermo
  h.origine = !giro ? [(x0 + x1) / 2, 0, z0] : h.yaw > 0 ? [x0, 0, (z0 + z1) / 2] : [x1, 0, (z0 + z1) / 2];
  h.nome = 'Sala 0' + h.id;
  h.porte = [-1, 1].map(k => k * (h.W / 2 - 1.7));
}
export const inMondo = (h, s, y, d) => { const c = Math.cos(h.yaw), n = Math.sin(h.yaw); return [h.origine[0] + s * c + d * n, y, h.origine[2] - s * n + d * c]; };
export const inSala = (h, x, y, z) => { const c = Math.cos(h.yaw), n = Math.sin(h.yaw), X = x - h.origine[0], Z = z - h.origine[2]; return [X * c - Z * n, y, X * n + Z * c]; };

export const LETTERE = 'ABCDEFGHIJ';
const fila = (h, r) => h.d0 + r * h.pitch;
// Un punto a distanza u dal centro fila, seguendo la curva della fila.
export function suFila(h, r, u, avanti = 0) {
  const D = fila(h, r) - avanti; if (h.dc === undefined) return [u, D, 0];
  const R = fila(h, r) - h.dc, t = u / R, q = R - avanti; return [q * Math.sin(t), h.dc + q * Math.cos(t), t];
}
const COPPIA = 2.24;                         // love seat più tavolino
const centro = (h, i) => h.vip ? (Math.floor(i / 2) - 1.5) * COPPIA + (i % 2 ? .5 : -.5) * h.passo : (i - (h.posti - 1) / 2) * h.passo;
export function poltrone(h) {
  const v = [];
  for (let r = 0; r < h.file; r++) for (let i = 0; i < h.posti; i++) {
    const [s, d, yaw] = suFila(h, r, centro(h, i));
    v.push({ i: v.length, r, n: i + 1, fila: LETTERE[r], s, d, y: h.fondo + r * h.rise, yaw });
  }
  return v;
}
export function braccioli(h) {
  const v = [];
  for (let r = 0; r < h.file; r++) {
    const us = h.vip ? [0, 1, 2, 3].flatMap(k => [-1, 1].map(q => ({ u: (k - 1.5) * COPPIA + q * (h.passo + .075), capo: (k === 0 && q < 0) || (k === 3 && q > 0) ? q : 0 })))
      : Array.from({ length: h.posti + 1 }, (_, i) => ({ u: (i - h.posti / 2) * h.passo, capo: i === 0 ? -1 : i === h.posti ? 1 : 0 }));
    for (const { u, capo } of us) { const [s, d, yaw] = suFila(h, r, u); v.push({ s, d, y: h.fondo + r * h.rise, yaw, capo }); }
  }
  return v;
}
export function tavolini(h) {
  const v = []; if (!h.vip) return v;
  for (let r = 0; r < h.file; r++) for (const k of [-1, 0, 1]) { const [s, d, yaw] = suFila(h, r, k * COPPIA); v.push({ s, d, y: h.fondo + r * h.rise, yaw }); }
  return v;
}
// Bordo anteriore del gradone k (k ≥ 1), alla distanza laterale s.
export function bordo(h, k, s) {
  const D = fila(h, k - 1) + .52; if (h.dc === undefined) return D;
  const R = D - h.dc; return h.dc + Math.sqrt(Math.max(R * R - s * s, 0));
}
export const mezzaFila = h => (h.vip ? 1.5 * COPPIA + h.passo + .15 : h.posti / 2 * h.passo + h.armW / 2);
export function quota(h, s, d) { let y = h.fondo; for (let k = 1; k < h.file; k++) if (d >= bordo(h, k, s)) y += h.rise; return y; }
// Pendenza media della platea: guida zoccolo e corrimano delle pareti laterali.
export const zoccolo = (h, d) => { const a = bordo(h, 1, h.W / 2) - .3, b = bordo(h, h.file - 1, h.W / 2) + .3; return h.fondo + 1.35 + (0 - h.fondo) * Math.min(Math.max((d - a) / (b - a), 0), 1); };
export const schermoD = (h, s) => h.schermo.d + h.schermo.bow * (s / (h.schermo.w / 2)) ** 2;

// Campate delle pareti laterali: doghe in noce, pannelli in tessuto.
export function campate(h, lato) {
  const a = 3.5, b = h.D - .9, n = Math.round((b - a) / 1.65), L = (b - a) / n, v = [];
  for (let i = 0; i < n; i++) v.push({ a: a + i * L, b: a + (i + 1) * L, tipo: h.vip || i % 2 === 0 ? 'doghe' : h.accento[lato < 0 ? 0 : 1] ? 'colore' : 'scuro' });
  return v;
}
export function luci(h) {
  const strisce = [], applique = [];
  for (const lato of [-1, 1]) {
    campate(h, lato).forEach((c, i) => {
      if (c.tipo === 'doghe' && (!h.vip || i % 2 === 0)) strisce.push({ lato, d: c.a + (c.b - c.a) * (h.vip ? .02 : .34), y0: zoccolo(h, c.a) + .25, y1: H - .35 });
      if (c.tipo === 'colore') applique.push({ lato, d: (c.a + c.b) / 2, y: zoccolo(h, c.b) + 1.25 });
    });
    applique.push({ lato, d: h.D - .45, y: 2.1 });
  }
  const passi = [];
  for (let k = 1; k < h.file; k++) for (const lato of [-1, 1]) {
    const s0 = mezzaFila(h) + .12, s1 = h.W / 2 - .12;
    passi.push({ k, lato, s0, s1, y: h.fondo + k * h.rise });
  }
  return { strisce, applique, passi };
}

// ---------- Edificio: vani scavati nella massa dei muri. I vani successivi coprono i precedenti. ----------
export const PIANTA = { x: [-26, 26], z: [-16, 14] };
export const VANI = [
  ...SALE.map(h => ({ r: h.box, t: 'sala' })),
  { r: [-8.5, 8.5, 2.6, 13.6], t: 'foyer' }, { r: [-7.5, 7.5, 13.6, 14], t: 'foyer' },
  { r: [-1.5, 1.5, .4, 2.6], t: 'foyer' },
  ...[-1, 1].flatMap(k => { const R = (a, b, c, d, t) => ({ r: k < 0 ? [a, b, c, d] : [-b, -a, c, d], t }); return [
    R(-10.1, -8.9, -15, -1, 'foyer'), R(-14.6, -8.9, -2.1, 1.1, 'foyer'), R(-8.9, -6, -.6, 2.6, 'foyer'), R(-10.6, -8.5, 1.1, 5.2, 'foyer'), R(-10.6, -8.5, 10, 12.9, 'foyer'),
    R(-10.6, -8.9, 1.1, 2.6, 'foyer'), R(-7.6, 0, -.6, .4, 'vestibolo'), R(-5.6, -1.9, .8, 2.2, 'servizio'),
    R(-10.3, -8.9, 5.5, 7.4, 'servizio'), R(-10.3, -8.9, 7.8, 9.7, 'servizio'),
    R(-25, -19.9, -2.1, 1.1, 'servizio'), R(-19.5, -17.6, -2.1, 1.1, 'servizio'), R(-17.2, -15, -2.1, -.7, 'servizio'), R(-17.2, -15, -.3, 1.1, 'servizio'),
    R(-15, -14.6, -1.6, -.9, 'servizio'), R(-15, -14.6, 0, .7, 'servizio')]; }),
];
// Aperture delle porte acustiche, sul muro di fondo di ogni sala (spessore 0,4 m).
for (const h of SALE) for (const s of h.porte) {
  const a = inMondo(h, s - .82, 0, h.D - .001), b = inMondo(h, s + .82, 0, h.D + .4), o = (i) => [Math.min(a[i], b[i]), Math.max(a[i], b[i])];
  VANI.push({ r: [...o(0), ...o(2)], t: 'porta' });
}
// Muri inclinati che chiudono il blocco della Sala 01 verso il foyer.
export const SMUSSI = [-1, 1].map(k => ({ a: [k * 8.75, -.75], b: [k * 5.95, 2.42], sp: .4 }));

// Divide la pianta in celle piene e vuote.
export function celle() {
  const X = new Set(PIANTA.x), Z = new Set(PIANTA.z); for (const { r } of VANI) { X.add(r[0]); X.add(r[1]); Z.add(r[2]); Z.add(r[3]); }
  const pulisci = S => [...S].sort((a, b) => a - b).filter((v, i, A) => !i || v - A[i - 1] > 1e-3), xs = pulisci(X), zs = pulisci(Z);
  const t = (i, j) => { if (i < 0 || j < 0 || i >= xs.length - 1 || j >= zs.length - 1) return 'fuori'; const x = (xs[i] + xs[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2; let k = null; for (const v of VANI) if (x > v.r[0] && x < v.r[1] && z > v.r[2] && z < v.r[3]) k = v.t; return k; };
  return { xs, zs, t };
}
