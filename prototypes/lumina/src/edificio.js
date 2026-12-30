// Muri, foyer, piazza: la massa scavata descritta in layout.js più gli arredi.
import * as THREE from 'three';
import * as P from './layout.js';
import { Geo, K, T, morbida } from './geo.js';
import { ambiente, materiale, Aloni } from './materiali.js';
import { scritta } from './sala.js';
const H = P.H;
let seme = 7; const rnd = () => { seme = (seme * 16807) % 2147483647; return seme / 2147483647; };

function ulivo(r, quante) { // chioma di foglioline, tronco contorto
  const G = new Geo(), d = new THREE.Vector3(), M = new THREE.Matrix4(), q = new THREE.Quaternion(), foglia = new THREE.BufferGeometry(); foglia.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -.5, .16, .02, 0, 0, 0, .5, -.16, .02, 0], 3)); foglia.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3)); foglia.setIndex([0, 3, 2, 0, 2, 1]);
  const ciuffi = Array.from({ length: 11 }, () => { d.set(rnd() - .5, (rnd() - .4) * .8, rnd() - .5).normalize().multiplyScalar(r * (.35 + .3 * rnd())); return [d.x, d.y, d.z, r * (.34 + .22 * rnd())]; }), verdi = ['#6f7a45', '#59683a', '#849059', '#475530', '#76824d'].map(c => ({ col: c, r: .8 }));
  for (let i = 0; i < quante; i++) { const c = ciuffi[i % ciuffi.length]; d.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1).normalize(); const e = c[3] * Math.cbrt(.25 + .75 * rnd()), x = c[0] + d.x * e, y = c[1] + d.y * e * .85, z = c[2] + d.z * e, prof = Math.min(Math.hypot(x, y, z) / r, 1), s = .13 + .1 * rnd(); q.setFromEuler(new THREE.Euler((rnd() - .5) * 1.6, rnd() * 6.3, (rnd() - .5) * 1.6)); M.compose(new THREE.Vector3(x, 2.35 + y, z), q, new THREE.Vector3(s * 1.4, s, s)); d.set(x, y * 1.2 + .3, z).normalize(); const n0 = G.nv; G.add(foglia, M, verdi[(rnd() * 5) | 0], () => .25 + .75 * prof ** 1.5); for (let k = n0; k < G.nv; k++) { G.n[k * 3] = G.n[k * 3] * .35 + d.x * .65; G.n[k * 3 + 1] = G.n[k * 3 + 1] * .35 + d.y * .65; G.n[k * 3 + 2] = G.n[k * 3 + 2] * .35 + d.z * .65; } }
  const TR = { col: '#5a4c3e', r: .95 }; let p = [0, .3, 0]; for (let i = 0; i < 4; i++) { const n = [p[0] + (rnd() - .5) * .22, p[1] + .42, p[2] + (rnd() - .5) * .22]; G.barra(p, n, .19 - i * .025, .17 - i * .02, TR); p = n; } for (let i = 0; i < 4; i++) G.barra(p, [p[0] + (rnd() - .5) * 1.1, p[1] + .5, p[2] + (rnd() - .5) * 1.1], .06, .06, TR);
  return G.fine();
}

export function creaEdificio(L) {
  const g = new THREE.Group(), amb = ambiente(L, new THREE.Matrix4()), mat = materiale(amb), G = new Geo(), F = new Geo(), E = new Geo(), A = new Aloni();
  const CAPPA = { col: '#1d1b1a', r: .9 }, TRAV = { col: '#d9c09a', k: K.travertino, r: .4 }, NOCE = { col: '#65463a', k: K.noce, r: .5 }, SCURO = { col: '#262322', r: .9 }, FACC = { col: '#3a3837', k: K.facciata, r: .8 }, SERV = { col: '#1b1a1a', r: 1 }, OTT = { col: '#c08f4c', r: .3, met: .9 }, MARMO = { col: '#efe6d8', r: .28 }, CHIARO = { col: '#d8cbb8', r: .9 }, NERO = { col: '#100f0f', r: .8 }, BRONZO = { col: '#2b2521', r: .4, met: .5 };
  // Muri: coperture dei pieni, pareti dove un vano tocca un pieno.
  const { xs, zs, t } = P.celle(), stile = v => v === 'foyer' ? NOCE : v === 'fuori' ? FACC : v === 'vestibolo' || v === 'porta' ? SCURO : SERV, aperto = v => v !== null && v !== 'sala';
  for (let j = -1; j < zs.length; j++) for (let i = -1; i < xs.length; i++) {
    const v = t(i, j), x0 = xs[i], x1 = xs[i + 1], z0 = zs[j], z1 = zs[j + 1];
    if (v === null) G.quad([x0, H, z1], [x1, H, z1], [x1, H, z0], [x0, H, z0], CAPPA); else if (v !== 'sala' && v !== 'fuori') F.quad([x0, 0, z1], [x1, 0, z1], [x1, 0, z0], [x0, 0, z0], v === 'foyer' ? TRAV : v === 'porta' ? { col: '#1a1817', r: .9 } : SERV);
    if (!aperto(v)) continue; const S = stile(v);
    if (t(i + 1, j) === null) G.quad([x1, 0, z0], [x1, 0, z1], [x1, H, z1], [x1, H, z0], S); if (t(i - 1, j) === null) G.quad([x0, 0, z1], [x0, 0, z0], [x0, H, z0], [x0, H, z1], S);
    if (t(i, j + 1) === null) G.quad([x1, 0, z1], [x0, 0, z1], [x0, H, z1], [x1, H, z1], S); if (t(i, j - 1) === null) G.quad([x0, 0, z0], [x1, 0, z0], [x1, H, z0], [x0, H, z0], S);
  }
  for (const m of P.SMUSSI) { const [a, b] = [m.a, m.b], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), M = T((a[0] + b[0]) / 2, H / 2, (a[1] + b[1]) / 2, 0, -Math.atan2(dz, dx)); G.add(new THREE.BoxGeometry(l, H, m.sp), M, NOCE); G.add(new THREE.BoxGeometry(l, .02, m.sp), T((a[0] + b[0]) / 2, H + .005, (a[1] + b[1]) / 2, 0, -Math.atan2(dz, dx)), CAPPA); const k = Math.sign(a[0]); F.quad(...(k < 0 ? [[a[0], .004, a[1]], [b[0], .004, b[1]], [b[0], .004, -.6], [a[0], .004, -.62]] : [[b[0], .004, b[1]], [a[0], .004, a[1]], [a[0], .004, -.62], [b[0], .004, -.6]]), SERV); }
  // Battiscopa in ottone e doghe sulle pareti del foyer in vista.
  for (const k of [-1, 1]) for (let z = 5.28; z < 9.95; z += .16) G.box(k * 8.5, k * 8.42, 0, H, z, z + .09, NOCE, k < 0 ? 'XzZY' : 'xzZY');
  for (let x = -5.9; x < 5.9; x += .16) if (Math.abs(x + .045) > 1.62) G.box(x, x + .09, 0, H, 2.6, 2.68, NOCE, 'ZxXY');
  for (const k of [-1, 1]) { G.box(k * 8.5, k * 8.4, 0, .12, 5.2, 10, OTT); G.box(k * 1.6, k * 6, 0, .12, 2.6, 2.7, OTT); }

  // Vetrata: montanti che rigano il sole, traversi, vetro.
  for (let i = 0; i <= 12; i++) { const x = -7.5 + 1.25 * i; G.box(x - .05, x + .05, 0, H, 13.68, 13.92, BRONZO); } for (const y of [2.55, H - .08]) G.box(-7.5, 7.5, y, y + .1, 13.72, 13.88, BRONZO); G.box(-7.5, 7.5, 0, .05, 13.7, 13.9, OTT);
  // Portali: cornice luminosa e numero.
  const portale = (x, z, ry, n) => { const M = T(x, 0, z, 0, ry), p = (a, b, c) => new THREE.Vector3(a, b, c).applyMatrix4(M).toArray(), w = 1.02; for (const [a, b, c, d] of [[-w, -w + .05, 0, 2.95], [w - .05, w, 0, 2.95], [-w, w, 2.9, 2.95]]) E.quad(p(a, c, .1), p(b, c, .1), p(b, d, .1), p(a, d, .1), { lin: [1.4, .85, .4] }); const s = scritta('0' + n, { w: .9, h: .55, fg: '#ffe6bf', corpo: .95, peso: 600 }); s.position.set(...p(0, 2.62, .1)); s.rotation.y = ry; g.add(s); A.quad(p(-w - .2, .012, .1), p(w + .2, .012, .1), p(w + .2, .012, 1.3), p(-w - .2, .012, 1.3), [.35, .2, .08]); };
  portale(0, 2.62, 0, 1); portale(-12.2, -2.08, 0, 2); portale(12.2, -2.08, 0, 3); portale(-10.58, 3.2, Math.PI / 2, 4); portale(10.58, 3.2, -Math.PI / 2, 5);
  for (const k of [-1, 1]) for (const l of [-1, 1]) G.add(morbida(.98, 2.6, .07, .015, { k: 1, m: 1 }), T(k * .98 - k * .1, 1.3, 1.05 + (l > 0 ? 0 : .0) + .3, 0, k * 1.15), { col: '#5a3a28', k: K.noce, r: .4 });
  for (const k of [-1, 1]) { G.box(k * 2.3, k * 4.1, .7, 2.3, 2.68, 2.8, NERO); E.quad([Math.min(k * 2.4, k * 4), .8, 2.81], [Math.max(k * 2.4, k * 4), .8, 2.81], [Math.max(k * 2.4, k * 4), 2.2, 2.81], [Math.min(k * 2.4, k * 4), 2.2, 2.81], { lin: [1.1, .8, .5] }); A.quad([Math.min(k * 2.1, k * 4.3), .012, 2.8], [Math.max(k * 2.1, k * 4.3), .012, 2.8], [Math.max(k * 2.1, k * 4.3), .012, 4], [Math.min(k * 2.1, k * 4.3), .012, 4], [.4, .26, .12]); }

  // Biglietteria: banco curvo in noce e ottone, a ovest.
  const bx = -9.3, bz = 7.6; G.arco(bx, bz, 3.35, 4.05, -.5, .5, 0, 1.02, NOCE, MARMO, 24); G.arco(bx, bz, 4.05, 4.09, -.5, .5, .14, .2, OTT, OTT, 24); G.arco(bx, bz, 4.05, 4.09, -.5, .5, .72, .76, OTT, OTT, 24); G.arco(bx, bz, 2.75, 3.35, -.44, .44, 0, .74, NOCE, { col: '#7a5138', k: K.noce, r: .4 }, 20);
  for (const a of [-.3, 0, .3]) G.add(new THREE.BoxGeometry(.05, .36, .56), T(bx + 3.1 * Math.cos(a), .98, bz + 3.1 * Math.sin(a), 0, -a, .15), NERO); for (const a of [-.15, .17]) G.add(morbida(.5, .1, .5, .045), T(bx + 2.35 * Math.cos(a), .55, bz + 2.35 * Math.sin(a), 0, -a), { col: '#8b6a4a', r: .7 });
  G.box(-8.42, -8, 0, 2.4, 6.1, 9.1, NOCE); for (const y of [.9, 1.4, 1.9]) E.box(-7.995, -7.99, y, y + .025, 6.2, 9, { lin: [1.3, .8, .36] }, 'X');
  // Lounge bar a ferro di cavallo, a est, con sgabelli e bottigliera.
  const cx = 5.7, cz = 7.5; G.arco(cx, cz, 1.75, 2.4, Math.PI * .56, Math.PI * 1.44, 0, 1.06, { col: '#cbb795', r: .5 }, MARMO, 44); G.arco(cx, cz, 2.4, 2.45, Math.PI * .56, Math.PI * 1.44, .12, .2, OTT, OTT, 44); for (const s of [-1, 1]) { const z = cz + s * 2.36, z2 = cz + s * 1.72; G.box(cx - .45, 7.5, 0, 1.06, Math.min(z, z2), Math.max(z, z2), { col: '#cbb795', r: .5 }, 'xXzZ'); G.box(cx - .45, 7.5, 1.055, 1.062, Math.min(z, z2), Math.max(z, z2), MARMO, 'Y'); }
  for (let i = 0; i < 9; i++) { const a = Math.PI * (.6 + .8 * i / 8), x = cx + 2.95 * Math.cos(a), z = cz + 2.95 * Math.sin(a); G.add(new THREE.CylinderGeometry(.19, .17, .09, 18), T(x, .78, z), { col: '#7c4e2c', r: .5 }); G.add(new THREE.CylinderGeometry(.022, .022, .74, 8), T(x, .37, z), OTT); G.add(new THREE.CylinderGeometry(.18, .2, .02, 18), T(x, .012, z), OTT); }
  G.box(8.42, 7.95, 0, 2.6, 5.7, 9.3, NOCE); for (const y of [1.15, 1.6, 2.05]) { E.box(7.945, 7.94, y - .03, y - .01, 5.8, 9.2, { lin: [1.4, .85, .36] }, 'x'); for (let z = 5.9; z < 9.15; z += .13) if (rnd() > .12) G.add(new THREE.CylinderGeometry(.018, .038, .3 + .08 * rnd(), 7), T(7.86, y + .16, z), { col: ['#8a4a1c', '#2f4a2a', '#c7b27a', '#5d1f1a', '#d9d2c2'][(rnd() * 5) | 0], r: .15 }); G.box(7.95, 7.76, y - .01, y, 5.8, 9.2, OTT); }
  for (let i = 0; i < 7; i++) { const a = Math.PI * (.62 + .76 * i / 6); G.add(new THREE.CylinderGeometry(.03, .025, .13, 8), T(cx + 2.05 * Math.cos(a), 1.12, cz + 2.05 * Math.sin(a)), { col: '#e8ddc8', r: .1 }); }
  // Salottini e piante presso la vetrata.
  const poltroncina = (x, z, ry, c) => { const M = T(x, 0, z, 0, ry), S = { col: c, r: .85 }; G.add(morbida(.72, .22, .66, .08, { gonfio: { Y: .03 } }), M.clone().multiply(T(0, .34, 0)), S); G.add(morbida(.8, .5, .18, .08), M.clone().multiply(T(0, .58, .32, .15)), S); for (const s of [-1, 1]) G.add(morbida(.14, .3, .62, .06), M.clone().multiply(T(s * .38, .45, .02)), S); };
  for (const [x, z] of [[-4.6, 11.9], [3.9, 11.9]]) { poltroncina(x - .95, z, -Math.PI / 2, '#7d5a3e'); poltroncina(x + .95, z, Math.PI / 2, '#5c5d48'); G.add(new THREE.CylinderGeometry(.36, .36, .04, 28), T(x, .42, z), OTT); G.add(new THREE.CylinderGeometry(.04, .12, .4, 12), T(x, .2, z), OTT); F.add(new THREE.CircleGeometry(1.75, 40), T(x, .006, z, -Math.PI / 2), { col: '#8f7a60', k: K.moquette, r: 1 }); }
  const pianta = ulivo(.8, 700), VASO = { col: '#5a544c', r: .8 }; for (const [x, z] of [[-7.9, 13], [7.9, 13], [-8, 4.6], [8, 4.6]]) { G.add(pianta, T(x, -.75, z, 0, x, 0, .85)); G.add(new THREE.CylinderGeometry(.34, .27, .55, 24), T(x, .28, z), VASO); }

  // Esterno: piazza chiara, prati laterali, ulivi in fioriera, panche.
  const PIET = { col: '#c9b699', k: K.piazza, r: .85 }, ASF = { col: '#8f8a82', k: K.piazza, r: .9 }, PRATO = { col: '#6d7a3a', k: K.prato, r: 1 }, q = (x0, x1, z0, z1, st, y = -.004) => F.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], st);
  const griglia = (x0, x1, z0, z1, st) => { for (let x = x0; x < x1; x += 14) for (let z = z0; z < z1; z += 14) q(x, Math.min(x + 14, x1), z, Math.min(z + 14, z1), st); };
  griglia(-30, 30, 14, 70, PIET); q(-30, 30, -20, -16, PIET); q(-30, -26, -16, 14, PIET); q(26, 30, -16, 14, PIET); griglia(-80, -30, -60, 70, PRATO); griglia(30, 80, -60, 70, PRATO); griglia(-30, 30, -60, -20, ASF);
  for (const k of [-1, 1]) { q(k < 0 ? -37 : 34, k < 0 ? -34 : 37, -60, 70, ASF, .01); G.box(k * 30, k * 30.18, -.05, .09, -20, 70, CHIARO); G.box(k * 33.85, k * 34, -.05, .07, -60, 70, CHIARO); }
  const chioma = ulivo(1.5, 1900), alb = [[-21, 17.6], [-12.5, 17.6], [12.5, 17.6], [21, 17.6], [-32, -10], [-31.9, 1], [-32.1, 9], [32, -8], [31.9, 3], [32.1, 11], [-22, 27], [-9, 28], [9, 28], [22, 27], [-32, 20], [32, 21], [-32, -21], [32, -20]], IM = new THREE.InstancedMesh(chioma, (() => { const m = materiale(amb, { lato: THREE.DoubleSide }); return m; })(), alb.length);
  alb.forEach(([x, z], i) => { const s = .92 + .3 * rnd(); IM.setMatrixAt(i, T(x, Math.abs(x) > 30 ? -.3 : .1, z, 0, rnd() * 6.3, 0, s)); if (Math.abs(x) < 30) { G.arco(x, z, .78, .92, 0, Math.PI * 2, 0, .68, { col: '#8b8378', r: .85 }, { col: '#a59c8f', r: .85 }, 32); F.add(new THREE.CircleGeometry(.8, 28), T(x, .6, z, -Math.PI / 2), { col: '#3a2e22', r: 1 }); } }); IM.castShadow = IM.receiveShadow = true; IM.frustumCulled = false; g.add(IM);
  for (const x of [-16.8, 16.8, 0]) { G.add(morbida(2.6, .1, .62, .03), T(x, .44, 18.2), { col: '#6b5442', k: K.noce, r: .6 }); G.box(x - 1, x + 1, 0, .4, 18, 18.4, NERO); }

  const muri = new THREE.Mesh(G.fine(), mat), suolo = new THREE.Mesh(F.fine(), mat); muri.castShadow = muri.receiveShadow = suolo.receiveShadow = true; g.add(muri, suolo);
  const mE = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide }), uK = { value: 1 }; g.add(new THREE.Mesh(E.fine(), mE), A.fine(amb.uBuio, uK));
  const vetro = new THREE.Mesh(new THREE.PlaneGeometry(15, H), new THREE.MeshBasicMaterial({ color: '#cfe0e6', transparent: true, opacity: .07, side: THREE.DoubleSide, depthWrite: false })); vetro.position.set(0, H / 2, 13.8); g.add(vetro);
  const scr = []; g.traverse(o => { if (o.isMesh && o.material.map) scr.push(o.material); });
  return { g, amb, buio(v) { amb.uBuio.value = v; mE.color.setScalar(v); vetro.material.opacity = .07 * v; for (const m of scr) m.color.setScalar(v); } };
}
