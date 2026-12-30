// Una sala completa, costruita dai dati di layout.js nelle sue coordinate (s, y, d).
import * as THREE from 'three';
import * as P from './layout.js';
import { Geo, K, T, morbida, poltrona, bracciolo, lin } from './geo.js';
import { ambiente, materiale, Aloni, comuni } from './materiali.js';
const H = P.H, AMBRA = [1.25, .62, .2], CALDO = [1.3, .82, .42];

export function scritta(testo, { w, h, fg = '#fff', bg = null, corpo = .7, peso = 700, px = 128, fam = '"Sofia Sans Extra Condensed"', spazio = 0 }) {
  const c = document.createElement('canvas'); c.height = px; c.width = Math.round(px * w / h); const x = c.getContext('2d'); if (bg) { x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height); }
  x.fillStyle = fg; x.font = `${peso} ${px * corpo}px ${fam}, "Arial Narrow", sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; if (spazio) x.letterSpacing = spazio + 'px'; x.fillText(testo, c.width / 2, c.height * .53);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: !bg, toneMapped: false }));
}

export function creaSala(h, L, film, posti) {
  const g = new THREE.Group(); g.position.set(...h.origine); g.rotation.y = h.yaw; g.updateMatrixWorld(true);
  const amb = ambiente(L, g.matrixWorld.clone().invert()), W = h.W / 2, D = h.D, sc = h.schermo, uK = { value: 1 };
  amb.uSala.value = 1; amb.uFilm.value = film.tex; amb.uSch.value.set(sc.d + sc.bow * .4, sc.w, sc.h, sc.y); { const c = amb.uVel.value.set(h.velluto), m = (c.r + c.g + c.b) / 3; c.lerp(new THREE.Color(m, m, m), h.vip ? .1 : .16).multiplyScalar(h.id === 2 ? 2.6 : h.vip ? .95 : 1.25); }
  const fr = Math.min((16 / 9) / (sc.w / sc.h), 1); amb.uTaglio.value.set((1 - fr) * (1 - film.fuoco), fr);
  const luci = P.luci(h); luci.strisce.slice(0, 12).forEach((q, i) => amb.uStrisce.value[i].set(q.lato * W, q.d, q.y0));
  const mat = materiale(amb), G = new Geo(), E = new Geo(), A = new Aloni(), E2 = new Geo(), A2 = new Aloni();
  const NERO = { col: '#0b0a0a', r: .95 }, SCURO = { col: '#353130', k: K.pannello, r: .8 }, MOQ = { col: '#47433f', k: K.moquette, r: 1 }, NOCE = { col: '#5f4636', k: K.noce, r: .5 }, NOCES = { col: '#2c1c14', k: K.noce, r: .6 }, FONDO = { col: '#2e3338', k: K.pannello, r: .85 }, OTT = { col: '#b98a4a', r: .32, met: .9 }, PAN = { col: h.pannello, k: h.vip ? K.noce : K.tessuto, r: .9 }, luce = c => ({ lin: c });

  // Platea: gradoni con bordo curvo o dritto.
  const N = h.dc === undefined ? 1 : 26, S = Array.from({ length: N + 1 }, (_, i) => -W + 2 * W * i / N);
  for (let k = 0; k < h.file; k++) { const y = h.fondo + k * h.rise; for (let i = 0; i < N; i++) {
    const a = S[i], b = S[i + 1], a0 = k ? P.bordo(h, k, a) : 0, b0 = k ? P.bordo(h, k, b) : 0, a1 = k < h.file - 1 ? P.bordo(h, k + 1, a) : D, b1 = k < h.file - 1 ? P.bordo(h, k + 1, b) : D;
    G.quad([a, y, a1], [b, y, b1], [b, y, b0], [a, y, a0], MOQ); if (k) G.quad([b, y - h.rise, b0], [a, y - h.rise, a0], [a, y, a0], [b, y, b0], MOQ); } }
  // Corridoi: mezzo gradino, segnapasso ambra e il suo riverbero sulla pedata.
  for (const q of luci.passi) for (const [dy, av] of [[0, 0], [-h.rise / 2, .36]]) {
    const n = h.dc === undefined ? 1 : 5; for (let i = 0; i < n; i++) { const a = q.lato * (q.s0 + (q.s1 - q.s0) * i / n), b = q.lato * (q.s0 + (q.s1 - q.s0) * (i + 1) / n), [l, r] = a < b ? [a, b] : [b, a], y = q.y + dy, e = s => P.bordo(h, q.k, s) - av, ua = (q.lato < 0 ? n - 1 - i : i) / n, ub = ua + 1 / n, y0 = y - h.rise / 2;
      if (av) { G.quad([l, y, e(l) + av], [r, y, e(r) + av], [r, y, e(r)], [l, y, e(l)], MOQ); G.quad([r, y0, e(r)], [l, y0, e(l)], [l, y, e(l)], [r, y, e(r)], MOQ); }
      E.quad([l, y + .003, e(l) + .035], [r, y + .003, e(r) + .035], [r, y + .003, e(r)], [l, y + .003, e(l)], luce([.8, .42, .15])); E.quad([r, y - .02, e(r) - .004], [l, y - .02, e(l) - .004], [l, y + .003, e(l) - .004], [r, y + .003, e(r) - .004], luce(AMBRA)); 
      A.quad([l, y0 + .008, e(l) - .01], [r, y0 + .008, e(r) - .01], [r, y0 + .008, e(r) - .42], [l, y0 + .008, e(l) - .42], [.17, .085, .03], 0, ua, ub); A.quad([l, y - .02, e(l) - .008], [r, y - .02, e(r) - .008], [r, y0, e(r) - .008], [l, y0, e(l) - .008], [.2, .1, .035], 0, ua, ub); } }

  // Pareti laterali: zoccolo inclinato con corrimano, doghe, pannelli, casse.
  for (const l of [-1, 1]) {
    const x = l * W, dentro = (e) => l * (W - e), lat = (d0, d1, y00, y01, y1, st, e = 0) => l < 0 ? G.quad([dentro(e), y01, d1], [dentro(e), y00, d0], [dentro(e), y1, d0], [dentro(e), y1, d1], st) : G.quad([dentro(e), y00, d0], [dentro(e), y01, d1], [dentro(e), y1, d1], [dentro(e), y1, d0], st);
    const zo = d => P.zoccolo(h, d), tagli = [0, 3.5, ...P.campate(h, l).map(c => c.b), D], cam = [{ a: 0, b: 3.5, tipo: 'scuro', f: 1 }, ...P.campate(h, l), { a: D - .9, b: D, tipo: 'scuro', f: 1 }];
    for (let i = 0; i < tagli.length - 1; i++) { const a = tagli[i], b = tagli[i + 1], za = zo(a), zb = zo(b), q = (u, v, w, z) => l < 0 ? G.quad(u, v, w, z, SCURO) : G.quad(v, u, z, w, SCURO);
      q([dentro(.1), h.fondo, b], [dentro(.1), h.fondo, a], [dentro(.1), za, a], [dentro(.1), zb, b]);
      G.barra([dentro(.08), za + .02, a], [dentro(.08), zb + .02, b], .16, .045, NOCE);
      // Corrimano con luce radente sotto.
      if (a >= 3.4) { G.barra([dentro(.2), za - .32, a], [dentro(.2), zb - .32, b], .04, .035, { col: '#1a1817', r: .35, met: .7 }); const gl = (p, r2, s2, t2) => A.quad(p, r2, s2, t2, [.075, .043, .019]); gl([dentro(.105), za - .34, a], [dentro(.105), zb - .34, b], [dentro(.105), zb - .7, b], [dentro(.105), za - .7, a]); } }
    cam.forEach((c, i) => {
      const st = c.tipo === 'doghe' ? NOCES : c.tipo === 'colore' ? PAN : SCURO; lat(c.a, c.b, zo(c.a), zo(c.b), H, st, c.tipo === 'colore' ? .05 : 0);
      if (c.tipo === 'colore') { lat(c.a, c.a + .02, zo(c.a), zo(c.a), H, NERO, .051); }
      if (c.tipo === 'doghe') for (let d = c.a + .05; d < c.b - .03; d += .088) { const y0 = zo(d) + .05, z0 = d, z1 = d + .05, e = .075; const a = dentro(e); lat(z0, z1, y0, y0, H, NOCE, e); G.quad(...(l < 0 ? [[a, y0, z0], [x, y0, z0], [x, H, z0], [a, H, z0]] : [[x, y0, z0], [a, y0, z0], [a, H, z0], [x, H, z0]]), NOCE, [.8, .25, .25, .8].slice(0)); G.quad(...(l < 0 ? [[x, y0, z1], [a, y0, z1], [a, H, z1], [x, H, z1]] : [[a, y0, z1], [x, y0, z1], [x, H, z1], [a, H, z1]]), NOCE, [.25, .8, .8, .25]); }
      if ((c.tipo === 'scuro' && !c.f) || (h.vip && i % 2 === 0 && !c.f)) G.add(morbida(.24, .42, .3, .02, { k: 1, m: 1 }), T(dentro(.22), Math.min(zo(c.b) + 1.75, H - .55), (c.a + c.b) / 2, 0, 0, l * .18), { col: '#121111', r: .7 });
    });
  }
  for (const q of luci.strisce) { const a = q.lato * (W - .082), f = (z0, z1) => q.lato < 0 ? [[a, q.y0, z1], [a, q.y0, z0], [a, q.y1, z0], [a, q.y1, z1]] : [[a, q.y0, z0], [a, q.y0, z1], [a, q.y1, z1], [a, q.y1, z0]]; E.quad(...f(q.d - .018, q.d + .018), luce(CALDO)); }
  for (const q of luci.applique) { const a = q.lato * (W - .06), fondo = q.d > D - .5, k = fondo ? .24 : .05; G.add(new THREE.BoxGeometry(.1, fondo ? .56 : .16, .1), T(q.lato * (W - .06), q.y, q.d), OTT); E.box(a - q.lato * .055, a - q.lato * .07, q.y - k, q.y + k, q.d - .028, q.d + .028, luce([1.7, 1.05, .5])); const r = fondo ? .85 : .75, e = q.lato * (W - (fondo ? .02 : .07)); A.quad([e, q.y - r * 1.5, q.d - r], [e, q.y - r * 1.5, q.d + r], [e, q.y + r * 1.5, q.d + r], [e, q.y + r * 1.5, q.d - r], [.62, .33, .12], 1); }

  // Parete di fondo: porte acustiche, uscita, cabina di proiezione.
  const back = (a, b, y0, y1, st = FONDO, d = D) => G.quad([b, y0, d], [a, y0, d], [a, y1, d], [b, y1, d], st), pw = .82, ph = 2.2, xs = [-W, h.porte[0] - pw, h.porte[0] + pw, h.porte[1] - pw, h.porte[1] + pw, W];
  back(xs[0], xs[1], 0, H); back(xs[2], xs[3], 0, H); back(xs[4], xs[5], 0, H); const ante = [];
  for (const c of h.porte) {
    back(c - pw, c + pw, ph, H); G.quad([c - pw, ph, D], [c + pw, ph, D], [c + pw, ph, D + .4], [c - pw, ph, D + .4].slice(), NERO); G.quad([c - pw, 0, D + .4], [c - pw, 0, D], [c - pw, H, D], [c - pw, H, D + .4], NERO); G.quad([c + pw, 0, D], [c + pw, 0, D + .4], [c + pw, H, D + .4], [c + pw, H, D], NERO);
    for (const [a, b, y0, y1] of [[c - pw - .07, c - pw - .03, 0, ph + .07], [c + pw + .03, c + pw + .07, 0, ph + .07], [c - pw - .07, c + pw + .07, ph + .03, ph + .07]]) E.box(a, b, y0, y1, D - .025, D - .005, luce([1.25, .78, .38]), 'xXyYz');
    const e = D - .006, al = [.3, .165, .065]; A.quad([c - pw - .05, 0, e], [c - pw - .05, ph, e], [c - pw - .6, ph + .1, e], [c - pw - .6, 0, e], al); A.quad([c + pw + .05, 0, e], [c + pw + .05, ph, e], [c + pw + .6, ph + .1, e], [c + pw + .6, 0, e], al); A.quad([c - pw - .05, ph + .05, e], [c + pw + .05, ph + .05, e], [c + pw + .1, ph + .6, e], [c - pw - .1, ph + .6, e], al); A.quad([c - pw, .006, D - .03], [c + pw, .006, D - .03], [c + pw, .006, D - .9], [c - pw, .006, D - .9], [.16, .09, .035]);
    const s = scritta('USCITA', { w: .52, h: .2, fg: '#eafff0', bg: '#0e6b3a', corpo: .74 }); s.position.set(c, ph + .36, D - .06); s.rotation.y = Math.PI; g.add(s); G.box(c - .28, c + .28, ph + .24, ph + .48, D - .055, D, NERO);
    for (const l of [-1, 1]) { const q = new Geo(); q.add(morbida(pw - .01, ph - .02, .055, .012, { k: 1, m: 1 }), T(-l * pw / 2, ph / 2, 0), { col: '#35322f', r: .45, met: .15 }); q.box(-l * (pw - .1), -l * .12, 1.0, 1.05, -.085, -.03, { col: '#8d8780', r: .3, met: .9 }); q.box(-l * (pw - .16), -l * (pw - .3), 1.3, 1.85, -.031, -.028, { col: '#0a0c0e', r: .12 }, 'z'); const m = new THREE.Mesh(q.fine(), mat); m.position.set(c + l * pw, 0, D + .06); m.userData.l = l; g.add(m); ante.push(m); }
  }
  const cab = { y: 3.85, w: h.id === 1 ? 1.1 : .85 };
  G.box(-cab.w - .07, cab.w + .07, cab.y - .4, cab.y + .4, D - .05, D, { col: '#15171a', r: .5 }); E.quad([cab.w, cab.y - .33, D - .055], [-cab.w, cab.y - .33, D - .055], [-cab.w, cab.y + .33, D - .055], [cab.w, cab.y + .33, D - .055], luce([.05, .075, .095])); G.box(-.02, .02, cab.y - .33, cab.y + .33, D - .07, D - .05, NERO);
  for (const [a, b, y] of [[-.75, -.3, .05], [-.7, -.4, -.18], [.3, .62, -.1]]) E.box(a * cab.w, b * cab.w, cab.y + y, cab.y + y + .1, D - .06, D - .058, luce([.12, .2, .25]), 'z');
  for (const x of [-.52, .52]) G.add(morbida(.3, .36, .24, .02, { k: 1, m: 1 }), T(x * W, 3.75, D - .14, .1), { col: '#121314', r: .7 });

  // Parete dello schermo: tendaggio nero, cornice, eventuale palco.
  const NT = Math.round(h.W * 14); for (let i = 0; i < NT; i++) { const f = u => { const s = -W + 2 * W * u / NT; return [s, .1 + .055 * Math.sin(u * 1.45)]; }, a = f(i), b = f(i + 1); G.quad([a[0], h.fondo, a[1]], [b[0], h.fondo, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], { col: '#292523', k: K.tessuto, r: 1 }); }
  const sw = sc.w / 2, NS = sc.bow ? 48 : 1, PS = s => P.schermoD(h, s), m = .16;
  const cornice = (y0, y1) => { for (let i = 0; i < NS; i++) { const a = -sw - m + (sc.w + 2 * m) * i / NS, b = -sw - m + (sc.w + 2 * m) * (i + 1) / NS; G.quad([a, y0, PS(a) - .015], [b, y0, PS(b) - .015], [b, y1, PS(b) - .015], [a, y1, PS(a) - .015], NERO); G.quad([a, y1, PS(a) - .015], [b, y1, PS(b) - .015], [b, y1, PS(b) - .15], [a, y1, PS(a) - .15], NERO); } }; cornice(sc.y - m, sc.y + sc.h + m);
  if (h.palco) { const y = h.fondo + .32, n = 30, f = i => { const s = -6.8 + 13.6 * i / n; return [s, 3.05 - .9 * (s / 6.8) ** 2]; }; for (let i = 0; i < n; i++) { const a = f(i), b = f(i + 1); G.quad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, .2], [a[0], y, .2], { col: '#191716', r: .38 }); G.quad([a[0], h.fondo, a[1]], [b[0], h.fondo, b[1]], [b[0], y, b[1]], [a[0], y, a[1]], NERO); E.quad([a[0], y - .03, a[1] + .004], [b[0], y - .03, b[1] + .004], [b[0], y - .015, b[1] + .004], [a[0], y - .015, a[1] + .004], luce([.5, .26, .09])); } }
  // Porta laterale vicino allo schermo, con il numero di sala.
  { const x = W - .11, y = h.fondo; G.quad([x, y, 2.25], [x, y, 3.2], [x, y + 2.05, 3.2], [x, y + 2.05, 2.25], { col: '#171514', r: .4 }); G.box(x - .06, x - .01, y + 1, y + 1.04, 2.4, 3.05, { col: '#8d8780', r: .3, met: .9 }); const s = scritta('HALL ' + h.id, { w: .62, h: .22, fg: '#ffd9a0', bg: '#120d09', corpo: .72 }); s.position.set(W - .55, y + 2.35, 2.72); s.rotation.y = 0; G.box(W - .89, W - .21, y + 2.22, y + 2.48, 2.66, 2.71, NERO); g.add(s); }

  // Soffitto: visibile solo da sotto, così dall'alto la sala resta aperta.
  G.quad([-W, H, 0], [W, H, 0], [W, H, D], [-W, H, D], { col: '#262321', k: K.soffitto, r: .95 });
  for (const x of [-.27, .27]) for (let k = 0; k < 3; k++) { const c = [x * h.W, H - .012, D * (.42 + k * .23)], r = .055; E2.add(new THREE.CircleGeometry(r, 20), T(c[0], c[1], c[2], Math.PI / 2), luce([.95, .7, .46])); A2.quad([c[0] - .5, c[1] - .002, c[2] - .5], [c[0] + .5, c[1] - .002, c[2] - .5], [c[0] + .5, c[1] - .002, c[2] + .5], [c[0] - .5, c[1] - .002, c[2] + .5], [.05, .035, .02], 1); }
  if (h.vip) for (const l of [-1, 1]) { const a = l * W, b = l * (W - 1.5), c = l * (W - 1.9), q = (p, r, s, t, st) => l < 0 ? G.quad(p, r, s, t, st) : G.quad(r, p, t, s, st), V = { col: '#4a4038', r: .9 }; q([a, H - .5, 0], [b, H - .5, 0], [b, H - .5, D], [a, H - .5, D], V); q([b, H - .5, 0], [c, H, 0], [c, H, D], [b, H - .5, D], V); for (const [y, w] of [[H - .49, .03]]) { const u = l * (W - 1.5), v = l * (W - 1.5 - w); E2.quad(...(l < 0 ? [[u, y, 0], [v, y + .012, 0], [v, y + .012, D], [u, y, D]] : [[v, y + .012, 0], [u, y, 0], [u, y, D], [v, y + .012, D]]), luce([1.1, .85, .6])); } A2.quad([b, H - .47, 0], [b, H - .47, D], [l * (W - 2.6), H - .02, D], [l * (W - 2.6), H - .02, 0], [.3, .2, .11]); }

  // Tavolini della sala VIP.
  for (const t of P.tavolini(h)) {
    const M = T(t.s, t.y, t.d, 0, t.yaw), at = (x, y, z) => M.clone().multiply(T(x, y, z)), pt = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(M).toArray();
    G.add(morbida(.4, .54, .62, .02), at(0, .31, 0), NOCE); G.add(new THREE.BoxGeometry(.43, .022, .66), at(0, .59, 0), OTT); G.add(new THREE.BoxGeometry(.405, .012, .635), at(0, .6, 0), { col: '#5b3a27', k: K.noce, r: .35 }); G.add(new THREE.BoxGeometry(.41, .02, .63), at(0, .06, 0), OTT);
    for (const z of [-.2]) { G.add(new THREE.TorusGeometry(.047, .008, 6, 22), at(0, .608, z).multiply(T(0, 0, 0, Math.PI / 2)), OTT); G.add(new THREE.CircleGeometry(.044, 18), at(0, .609, z).multiply(T(0, 0, 0, -Math.PI / 2)), { col: '#050404', r: .5 }); }
    G.add(new THREE.CylinderGeometry(.05, .058, .025, 20), at(0, .62, .1), OTT); G.add(new THREE.CylinderGeometry(.013, .02, .17, 12), at(0, .71, .1), OTT);
    E.add(new THREE.CylinderGeometry(.05, .092, .15, 22, 1, true), at(0, .86, .1), { lin: [1.3, .9, .56] }); E.add(new THREE.CircleGeometry(.05, 18), at(0, .934, .1).multiply(T(0, 0, 0, -Math.PI / 2)), { lin: [1.6, 1.3, .95] });
    const r = .42; A.quad(pt(-r, .612, .1 - r), pt(r, .612, .1 - r), pt(r, .612, .1 + r), pt(-r, .612, .1 + r), [.26, .15, .065], 1); A.quad(pt(-r, .84 - r, .12), pt(r, .84 - r, .12), pt(r, .84 + r, .12), pt(-r, .84 + r, .12), [.16, .09, .035], 1);
  }
  const fisso = new THREE.Mesh(G.fine(), mat); fisso.receiveShadow = true; g.add(fisso);
  const mE = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide }), emi = new THREE.Mesh(E.fine(), mE); g.add(emi);
  const aloni = A.fine(amb.uBuio, uK), cielo = new THREE.Group(); cielo.add(new THREE.Mesh(E2.fine(), mE), A2.fine(amb.uBuio, uK)); cielo.visible = false; g.add(aloni, cielo);

  // Poltrone e braccioli istanziati, in due livelli di dettaglio.
  const mS = materiale(amb, { seat: true }), stato = new THREE.InstancedBufferAttribute(new Float32Array(posti.length), 1), dett = [], q0 = new THREE.Object3D(); stato.setUsage(THREE.DynamicDrawUsage);
  for (const fine of [false, true]) {
    const ge = poltrona(h, fine); ge.setAttribute('aStato', stato); const im = new THREE.InstancedMesh(ge, mS, posti.length); posti.forEach((p, i) => { q0.position.set(p.s, p.y, p.d); q0.rotation.set(0, p.yaw, 0); q0.updateMatrix(); im.setMatrixAt(i, q0.matrix); });
    const br = P.braccioli(h), ib = new THREE.InstancedMesh(bracciolo(h, fine), mat, br.length); br.forEach((p, i) => { q0.position.set(p.s, p.y, p.d); q0.rotation.set(0, p.yaw, 0); q0.updateMatrix(); ib.setMatrixAt(i, q0.matrix); });
    for (const o of [im, ib]) { o.receiveShadow = true; o.frustumCulled = false; g.add(o); } dett.push([im, ib]);
  }

  // Schermo e fascio di proiezione.
  const uS = { uFilm: amb.uFilm, uTaglio: amb.uTaglio, uT: comuni.uT, uBuio: amb.uBuio, uLuce: { value: 1 }, uZ: { value: 1 } }, gs = new THREE.PlaneGeometry(sc.w, sc.h, 48, 1), ps = gs.attributes.position; for (let i = 0; i < ps.count; i++) ps.setXYZ(i, ps.getX(i), ps.getY(i) + sc.y + sc.h / 2, PS(ps.getX(i)));
  const schermo = new THREE.Mesh(gs, new THREE.ShaderMaterial({ uniforms: uS, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vU;uniform sampler2D uFilm;uniform vec2 uTaglio;uniform float uT,uBuio,uLuce;
void main(){vec2 c=vU-.5;float z=1.035+.022*sin(uT*.11);vec2 u=.5+c/z+vec2(.008*sin(uT*.083),.008*cos(uT*.067));u.y=uTaglio.x+u.y*uTaglio.y;vec3 k=texture2D(uFilm,u).rgb;vec2 q=abs(c)*2.;float v=1.-.16*dot(c,c)*4.;v*=smoothstep(1.,.992,q.x)*smoothstep(1.,.985,q.y);float f=1.+.012*sin(uT*37.)*sin(uT*13.3)+.012*sin(uT*2.1);gl_FragColor=vec4(k*v*f*uLuce*uBuio,1.);\n#include <colorspace_fragment>\n}` })); g.add(schermo);
  const lente = new THREE.Vector3(.12, cab.y, D - .12), bp = [], ba = [], bi = [], foglio = (a, b, id) => { const o = bp.length / 3, n = 10; for (let i = 0; i <= n; i++) { const t = i / n; for (const [e, v] of [[a, 0], [b, 1]]) { bp.push(lente.x + (e[0] - lente.x) * t, lente.y + (e[1] - lente.y) * t, lente.z + (e[2] - lente.z) * t); ba.push((e[0] / sc.w + .5), (e[1] - sc.y) / sc.h, t, id); } if (i < n) bi.push(o + i * 2, o + i * 2 + 1, o + i * 2 + 3, o + i * 2, o + i * 2 + 3, o + i * 2 + 2); } };
  for (let i = 0; i <= 12; i++) { const s = (-.5 + i / 12) * sc.w * .98; foglio([s, sc.y + .05, PS(s)], [s, sc.y + sc.h - .05, PS(s)], i); } for (let i = 0; i <= 8; i++) { const y = sc.y + sc.h * i / 8, s = sw * .98; foglio([-s, y, PS(s)], [s, y, PS(s)], 20 + i); }
  const gb = new THREE.BufferGeometry(); gb.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); gb.setAttribute('aF', new THREE.Float32BufferAttribute(ba, 4)); gb.setIndex(bi);
  const uF = { value: 0 }, fascio = new THREE.Mesh(gb, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...uS, uF }, vertexShader: 'attribute vec4 aF;varying vec4 vF;varying vec3 vP;void main(){vF=aF;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `varying vec4 vF;varying vec3 vP;uniform sampler2D uFilm;uniform vec2 uTaglio;uniform float uT,uF;float h(float n){return fract(sin(n*91.7)*437.5);}
void main(){vec3 k=textureLod(uFilm,vec2(vF.x,uTaglio.x+vF.y*uTaglio.y),6.).rgb;float t=vF.z,a=.05/(t*t*20.+.75)*smoothstep(1.,.35,t)*smoothstep(0.,.05,t);a*=.6+.5*h(vF.w)+.2*sin(uT*(.6+h(vF.w+3.))+vF.w);float p=sin(vP.x*3.1+uT*.2)*sin(vP.y*4.3-uT*.13)*sin(vP.z*2.7+uT*.17);a*=1.+.35*p;gl_FragColor=vec4((k*.7+vec3(.2,.18,.15)*dot(k,vec3(.4))+.03)*a*uF,1.);\n#include <colorspace_fragment>\n}` })); fascio.renderOrder = 6; fascio.frustumCulled = false; g.add(fascio);
  const raggi = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.6), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uT: comuni.uT, uF }, vertexShader: 'varying vec2 vU;void main(){vU=(uv-.5)*vec2(6.4,4.6);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vU;uniform float uT,uF;float h(float n){return fract(sin(n*127.1)*43758.5);}float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}
void main(){float r=length(vU),a=atan(vU.x,-vU.y);float w=n1(a*9.+uT*.05)*n1(a*23.-uT*.07+9.)*1.6+.12;float e=smoothstep(1.,.2,length(vU/vec2(3.2,2.3)));float k=w*.16/(r+.12)*e+.05/(r*r*9.+.012);gl_FragColor=vec4(vec3(1.,.86,.66)*k*uF,1.);\n#include <colorspace_fragment>\n}` })); raggi.position.set(lente.x, lente.y, D - .14); raggi.rotation.y = Math.PI; raggi.renderOrder = 7; g.add(raggi);

  const inv = g.matrixWorld.clone().invert(), ro = new THREE.Vector3(), rd = new THREE.Vector3();
  const sala = { h, g, amb, posti, stato, schermo, uS, uSeat: mS.userData.u, centro: new THREE.Vector3(...P.inMondo(h, 0, 0, h.D / 2)),
    dettaglio(f) { dett[0].forEach(o => o.visible = !f); dett[1].forEach(o => o.visible = f); },
    buio(v) { amb.uBuio.value = v; mE.color.setScalar(v); }, aloni(v) { uK.value = v; }, fascio(v) { uF.value = v; fascio.visible = raggi.visible = v > .001; },
    porteAperte(v) { cielo.visible = v < .25; for (const m of ante) m.rotation.y = -m.userData.l * v * 1.75; },
    // Poltrona sotto il raggio, in coordinate di sala.
    colpita(ray) { ro.copy(ray.origin).applyMatrix4(inv); rd.copy(ray.direction).transformDirection(inv); let best = 1e9, id = -1; for (const p of posti) { const c = Math.cos(p.yaw), n = Math.sin(p.yaw), X = ro.x - p.s, Z = ro.z - p.d, o = [X * c - Z * n, ro.y - p.y, X * n + Z * c], d = [rd.x * c - rd.z * n, rd.y, rd.x * n + rd.z * c], a = [-h.passo / 2, 0, -.36], b = [h.passo / 2, 1.05, .46]; let t0 = 0, t1 = best; for (let k = 0; k < 3; k++) { const i = 1 / (d[k] || 1e-9); let u = (a[k] - o[k]) * i, v = (b[k] - o[k]) * i; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); } if (t0 < t1) { best = t0; id = p.i; } } return id; } };
  sala.dettaglio(false); sala.fascio(0); sala.porteAperte(1); void lin; return sala;
}
