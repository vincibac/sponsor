// Costruttore di geometrie: tutto finisce in poche mesh con attributi per vertice (colore, materiale, occlusione).
import * as THREE from 'three';
export const K = { liscio: 0, travertino: 1, noce: 2, moquette: 3, velluto: 4, pelle: 5, piazza: 6, pannello: 7, prato: 8, tessuto: 9, soffitto: 10, facciata: 11 };
const col = new THREE.Color();
export const lin = c => { col.set(c); return [col.r, col.g, col.b]; };
const V = new THREE.Vector3(), Nn = new THREE.Vector3(), M3 = new THREE.Matrix3();

export class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; }
  get nv() { return this.p.length / 3; }
  v(p, n, c, m) { this.p.push(p[0], p[1], p[2]); this.n.push(n[0], n[1], n[2]); this.c.push(c[0], c[1], c[2]); this.m.push(m[0], m[1], m[2], m[3]); }
  // Quadrilatero a, b, c, d in senso antiorario visto dal davanti. ao: valore unico o uno per vertice.
  quad(a, b, c, d, st, ao = 1) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n) || 1, N = n.map(x => x / l), C = st.lin || (st.lin = lin(st.col)), o = this.nv;
    [a, b, c, d].forEach((q, i) => this.v(q, N, C, [st.k || 0, st.r ?? .8, st.met || 0, Array.isArray(ao) ? ao[i] : ao])); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this;
  }
  // Scatola; facce: sottoinsieme di 'xXyYzZ' (minuscola = lato negativo).
  box(x0, x1, y0, y1, z0, z1, st, facce = 'xXyYzZ') {
    if (x0 > x1) [x0, x1] = [x1, x0]; if (z0 > z1) [z0, z1] = [z1, z0]; const q = (...a) => this.quad(...a, st);
    if (facce.includes('X')) q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]);
    if (facce.includes('x')) q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    if (facce.includes('Y')) q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (facce.includes('y')) q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
    if (facce.includes('Z')) q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
    if (facce.includes('z')) q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    return this;
  }
  // Aggiunge una BufferGeometry trasformata.
  add(g, mat, st, ao) {
    const o = this.nv, P = g.attributes.position, N = g.attributes.normal, C = st && (st.lin || (st.lin = lin(st.col))); M3.getNormalMatrix(mat);
    for (let i = 0; i < P.count; i++) {
      V.fromBufferAttribute(P, i).applyMatrix4(mat); Nn.fromBufferAttribute(N, i).applyMatrix3(M3).normalize();
      if (st) this.v(V.toArray(), Nn.toArray(), C, [st.k || 0, st.r ?? .8, st.met || 0, ao ? ao(V, Nn) : 1]);
      else { const c = g.attributes.color, m = g.attributes.aMat; this.v(V.toArray(), Nn.toArray(), [c.getX(i), c.getY(i), c.getZ(i)], [m.getX(i), m.getY(i), m.getZ(i), m.getW(i)]); }
    }
    if (g.index) for (const i of g.index.array) this.i.push(o + i); else for (let i = 0; i < P.count; i++) this.i.push(o + i); return this;
  }
  // Barra a sezione rettangolare tra due punti.
  barra(a, b, sx, sy, st) { const d = new THREE.Vector3().subVectors(new THREE.Vector3(...b), new THREE.Vector3(...a)), l = d.length(); return this.add(new THREE.BoxGeometry(sx, sy, l), new THREE.Matrix4().compose(new THREE.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.normalize()), new THREE.Vector3(1, 1, 1)), st); }
  // Fascia curva (banchi, zoccoli): angoli in radianti nel piano xz.
  arco(cx, cz, r0, r1, a0, a1, y0, y1, st, sopra = st, n = 40) {
    const P = (r, a, y) => [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n; this.quad(P(r1, b, y0), P(r1, a, y0), P(r1, a, y1), P(r1, b, y1), st); this.quad(P(r0, a, y0), P(r0, b, y0), P(r0, b, y1), P(r0, a, y1), st); this.quad(P(r0, a, y1), P(r0, b, y1), P(r1, b, y1), P(r1, a, y1), sopra); }
    this.quad(P(r0, a0, y0), P(r0, a0, y1), P(r1, a0, y1), P(r1, a0, y0), st); this.quad(P(r1, a1, y0), P(r1, a1, y1), P(r0, a1, y1), P(r0, a1, y0), st); return this;
  }
  fine() {
    const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.BufferAttribute(new Float32Array(a), k); g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3)); g.setAttribute('aMat', F(this.m, 4));
    g.setIndex(this.nv > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1)); return g;
  }
}

// Scatola dai bordi tondi, con le facce che possono gonfiarsi come un'imbottitura.
export function morbida(w, h, d, r, { k = 2, m = 3, gonfio = {} } = {}) {
  const e = [w / 2, h / 2, d / 2], P = [], I = [], mappa = new Map();
  const asse = L => { const q = L - r, a = []; for (let i = 0; i <= k; i++) a.push(-q - r * Math.tan((1 - i / k) * Math.PI / 4)); for (let i = 1; i < m; i++) a.push(-q + 2 * q * i / m); for (let i = 0; i <= k; i++) a.push(q + r * Math.tan(i / k * Math.PI / 4)); return a; };
  const facce = [[0, 1, 2, 1, 'X'], [0, 2, 1, -1, 'x'], [1, 2, 0, 1, 'Y'], [1, 0, 2, -1, 'y'], [2, 0, 1, 1, 'Z'], [2, 1, 0, -1, 'z']];
  for (const [f, u, v, s, nome] of facce) {
    const U = asse(e[u]), W = asse(e[v]), g = gonfio[nome] || 0, id = [];
    for (const b of W) for (const a of U) {
      const p = [0, 0, 0], c = [0, 0, 0]; p[f] = s * e[f]; p[u] = a; p[v] = b; for (let q = 0; q < 3; q++) c[q] = Math.max(-(e[q] - r), Math.min(e[q] - r, p[q]));
      const n = p.map((x, q) => x - c[q]), l = Math.hypot(...n) || 1, o = c.map((x, q) => x + n[q] / l * r); if (g) { const x = a / e[u], y = b / e[v]; o[f] += s * g * Math.max(1 - x ** 4, 0) * Math.max(1 - y ** 4, 0); }
      const key = o.map(x => Math.round(x * 1e4)).join(); let j = mappa.get(key); if (j === undefined) { j = P.length / 3; P.push(...o); mappa.set(key, j); } id.push(j);
    }
    const n = U.length; for (let y = 0; y < W.length - 1; y++) for (let x = 0; x < n - 1; x++) { const a = id[y * n + x], b = id[y * n + x + 1], c = id[(y + 1) * n + x + 1], q = id[(y + 1) * n + x]; I.push(a, b, c, a, c, q); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
export const T = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));

// Occlusione tra i pezzi di una poltrona, dalla distanza dalle scatole che la compongono.
function occl(pezzi) {
  const q = new THREE.Vector3(), inv = pezzi.map(p => ({ i: p.t.clone().invert(), e: p.e })), dist = v => { let m = v.y; for (const { i, e } of inv) { q.copy(v).applyMatrix4(i); const x = Math.abs(q.x) - e[0], y = Math.abs(q.y) - e[1], z = Math.abs(q.z) - e[2]; m = Math.min(m, Math.hypot(Math.max(x, 0), Math.max(y, 0), Math.max(z, 0)) + Math.min(Math.max(x, y, z), 0)); } return m; }, w = new THREE.Vector3();
  return (p, n) => { let a = 1; for (const s of [.03, .07, .14, .24]) { w.copy(n).multiplyScalar(s).add(p); a *= .35 + .65 * Math.min(Math.max(dist(w) / s, 0), 1); } return Math.max(a, .06); };
}
const BUIO = { col: '#141210', r: .55 };
// Corpo della poltrona, senza braccioli: origine al centro della seduta, a terra. Guarda verso -z.
export function poltrona({ passo, armW, vip }, fine) {
  const w = vip ? passo - .012 : passo - armW + .01, seg = fine ? { k: 2, m: 3 } : { k: 1, m: 1 }, st = { col: '#ffffff', k: vip ? K.pelle : K.velluto, r: vip ? .42 : .92 }, G = new Geo();
  const p = vip ? [
    { e: [w / 2, .14, .28], r: .03, t: T(0, .18, -.02), st }, { e: [w / 2, .1, .32], r: .075, t: T(0, .4, -.04, .05), st, g: { Y: .035 } },
    { e: [w / 2, .29, .085], r: .07, t: T(0, .68, .3, .2), st, g: { z: .045, Z: .012 } }, { e: [w / 2 - .006, .13, .095], r: .08, t: T(0, .97, .345, .12), st, g: { z: .03, Z: .014 } } ]
    : [ { e: [w / 2 - .03, .13, .22], r: .02, t: T(0, .15, .02), st: BUIO }, { e: [w / 2 - .005, .09, .28], r: .055, t: T(0, .37, -.03, .06), st, g: { Y: .03 } },
      { e: [w / 2, .345, .068], r: .055, t: T(0, .71, .3, .17), st, g: { Z: .012 } }, { e: [w / 2 - .035, .17, .05], r: .045, t: T(0, .55, .215, .17), st, g: { z: .03 } }, { e: [w / 2 - .035, .125, .05], r: .045, t: T(0, .865, .27, .17), st, g: { z: .03 } } ];
  const ao = occl(p); for (const q of p) G.add(morbida(q.e[0] * 2, q.e[1] * 2, q.e[2] * 2, q.r, { ...seg, gonfio: q.g }), q.t, q.st, ao);
  return G.fine();
}
export function bracciolo({ armW, vip }, fine) {
  const seg = fine ? { k: 2, m: 2 } : { k: 1, m: 1 }, w = vip ? .15 : armW - .012, st = { col: '#ffffff', k: vip ? K.pelle : K.velluto, r: vip ? .42 : .92 }, G = new Geo(), p = [{ e: [w / 2, vip ? .3 : .27, vip ? .36 : .29], t: T(0, vip ? .33 : .33, -.03) }], ao = occl(p);
  G.add(morbida(w, p[0].e[1] * 2, p[0].e[2] * 2, vip ? .06 : .045, { ...seg, gonfio: { Y: .012 } }), p[0].t, st, ao);
  if (!vip) { const y = .612, z = -.22; G.add(new THREE.CylinderGeometry(.049, .049, .012, fine ? 20 : 8), T(0, y, z), { col: '#0b0a0a', r: .35 }); if (fine) { G.add(new THREE.TorusGeometry(.046, .006, 6, 20), T(0, y + .006, z, Math.PI / 2), { col: '#3a3632', r: .3, met: .8 }); G.add(new THREE.CircleGeometry(.041, 18), T(0, y + .0075, z, -Math.PI / 2), { col: '#020202', r: .6 }); } }
  return G.fine();
}
