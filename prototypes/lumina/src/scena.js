// Regia 3D: renderer, inquadrature, voli della camera, luce di ogni atto, posti sotto il cursore.
import * as THREE from 'three';
import * as P from './layout.js';
import { creaSala } from './sala.js';
import { creaEdificio } from './edificio.js';
import { comuni } from './materiali.js';
import { FILM } from './dati.js';
import { TINTE } from './tinte.js';
const V3 = (...a) => new THREE.Vector3(...a), clamp = (x, a, b) => Math.min(Math.max(x, a), b), mix = (a, b, t) => a + (b - a) * t;
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const frame = () => new Promise(r => { let ok = false; const f = () => { if (!ok) { ok = true; r(); } }; requestAnimationFrame(() => setTimeout(f)); setTimeout(f, 60); });
const script = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = () => no(new Error('File mancante: ' + src)); document.head.append(s); });

// Luce di ogni atto. f film, l lampade, c cielo, s sole della sala attiva; altre/edif = luminosità del resto.
const LUCE = {
  pianta: { f: 6, l: 7, c: 4.5, s: .85, altre: 1, edif: 1, attiva: 1, mappa: 1, porte: 1, fascio: 0, aloni: 1, esp: 1 },
  sala: { f: 7, l: 7.5, c: 2.4, s: 0, altre: .13, edif: .2, attiva: 1, mappa: 1, porte: 1, fascio: 0, aloni: 1, esp: 1 },
  pov: { f: 14, l: 26, c: 0, s: 0, altre: 0, edif: 0, attiva: 1, mappa: 0, porte: 0, fascio: 1, aloni: 1, esp: 1 },
};

export function creaScena(canvas, su) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.shadowMap.autoUpdate = false; r.setClearColor(0x050404);
  r.debug.checkShaderErrors = location.search.includes('debug');
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .05, 260), sole = new THREE.DirectionalLight('#ffbf82', 5.2);
  sole.position.copy(V3(...P.SOLE).normalize().multiplyScalar(70)).add(V3(0, 0, 4)); sole.target.position.set(0, 0, 4); sole.castShadow = true; sole.shadow.mapSize.set(4096, 4096); Object.assign(sole.shadow.camera, { left: -42, right: 42, top: 30, bottom: -30, near: 5, far: 150 }); sole.shadow.bias = -.0004; sole.shadow.normalBias = .03; sole.shadow.radius = 1.6; scene.add(sole, sole.target);
  let w = 1, h = 1, dpr = 1, edif, bordo, pronta = false, attiva = null, atto = 'esterno', volo = null, luce = { ...LUCE.pianta }, visibile = false, consigliata = 0, sopra = 0, gira = 0;
  const fondo = new THREE.Color(), sale = {}, posti = {}, posa = { p: V3(2.4, 1.7, 13), q: new THREE.Quaternion(), fov: 52, ox: 0, oy: 0 }, sguardo = { y: 0, x: 0, vy: 0, vx: 0, fov: 60, meta: null }, punt = { x: 0, y: 0, sx: 0, sy: 0 };
  for (const s of P.SALE) posti[s.id] = P.poltrone(s);

  async function prepara() {
    await script('assets-inline.js'); await Promise.all([0, 1, 2, 3, 4, 5].map(i => script(`dati-luce/${i}.js`)));
    try { await Promise.all([document.fonts.load('700 40px "Sofia Sans Extra Condensed"'), document.fonts.load('600 40px "Sofia Sans Extra Condensed"')]); } catch { /* si ripiega sul carattere di sistema */ }
    const tex = {}; await Promise.all(FILM.map(async f => { const i = new Image(); i.src = window.__CINEMA_ASSETS[f.img]; await i.decode(); const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; tex[f.sala] = t; }));
    edif = creaEdificio(window.__CINEMA_LUCE[0]); scene.add(edif.g); await frame();
    for (const s of P.SALE) { sale[s.id] = creaSala(s, window.__CINEMA_LUCE[s.id], { tex: tex[s.id], fuoco: FILM.find(f => f.sala === s.id).fuoco }, posti[s.id]); sale[s.id].acceso = 0; { const m = TINTE[s.id].reduce((t, c) => t + (c[0] + c[1] + c[2]) / 96, 0); sale[s.id].adatta = (.16 / m) ** .75; } scene.add(sale[s.id].g); await frame(); }
    delete window.__CINEMA_LUCE; delete window.__CINEMA_ASSETS;
    // Cornice dorata che pulsa sulla sala consigliata.
    const gb = new THREE.BufferGeometry(), v = [], ix = []; const q = (a, b, c, d) => { const o = v.length / 3; for (const [x, z] of [[a, d], [b, d], [b, c], [a, c]]) v.push(x, 0, z); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }; q(-.5, .5, -.5, -.485); q(-.5, .5, .485, .5); q(-.5, -.488, -.485, .485); q(.488, .5, -.485, .485); gb.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); gb.setIndex(ix);
    bordo = new THREE.Mesh(gb, new THREE.MeshBasicMaterial({ color: '#ffb54d', transparent: true, toneMapped: false })); bordo.position.y = P.H + .03; bordo.visible = false; scene.add(bordo);
    misura(); applica(LUCE.pianta); cam.position.set(0, 60, 0); cam.quaternion.setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)); cam.updateMatrixWorld();
    for (const s of Object.values(sale)) { s.dettaglio(true); s.fascio(1); } if (r.compileAsync) await r.compileAsync(scene, cam); for (const s of Object.values(sale)) { s.dettaglio(false); s.fascio(0); }
    r.shadowMap.needsUpdate = true; r.render(scene, cam); await frame(); pronta = true; su.pronta?.();
  }

  // ---------- Inquadrature ----------
  function misura() {
    w = canvas.clientWidth || innerWidth; h = canvas.clientHeight || innerHeight; const m = Math.min(devicePixelRatio || 1, 2); if (!dpr || dpr > m || misura.m !== m) { dpr = Math.min(m, w * h * m * m > 5e6 ? 1.5 : m); misura.m = m; } r.setPixelRatio(dpr); r.setSize(w, h, false); cam.aspect = w / h;
  }
  const inPiedi = () => w / h < .8, alto = giro => new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), giro));
  // Vista dall'alto che contiene bw x bh metri nell'area libera dai comandi.
  function dallAlto(cx, cz, bw, bh, giro, m, fov = 32) {
    if (Math.abs(giro) > .1) [bw, bh] = [bh, bw]; const lw = Math.max(w - m.l - m.r, 80), lh = Math.max(h - m.t - m.b, 80), mpp = Math.max(bw / lw, bh / lh), d = mpp * h / 2 / Math.tan(fov * Math.PI / 360);
    return { p: V3(cx, d + P.H, cz), q: alto(giro), fov, ox: -(m.l - m.r) / 2, oy: -(m.t - m.b) / 2 };
  }
  const posaPianta = m => inPiedi() ? dallAlto(0, .5, 55, 36, Math.PI / 2, m) : dallAlto(0, .6, 54.5, 35, 0, m);
  const posaSala = (id, m) => { const s = sale[id].h, [x0, x1, z0, z1] = s.box, giro = inPiedi() && s.yaw ? Math.sign(s.yaw) * Math.PI / 2 : 0; return dallAlto((x0 + x1) / 2, (z0 + z1) / 2, x1 - x0 + 1, z1 - z0 + 1, giro, m, 38); };
  const occhi = (s, p) => V3(...P.inMondo(s, p.s, p.y + 1.1, p.d + .04));
  const versoSchermo = (s, p) => { const dx = -p.s, dz = P.schermoD(s, 0) - p.d, dy = s.schermo.y + s.schermo.h / 2 - p.y - 1.1, L = Math.hypot(dx, dz); return { y: Math.atan2(-dx, -dz) * .9, x: clamp(Math.atan2(dy, L) * .75 - .065, -.15, .36) }; };
  const qPov = (s, y, x) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, s.yaw + y, 0, 'YXZ'));
  const fovPov = () => { const a = w / h; return a >= 1.25 ? 58 : clamp(2 * Math.atan(Math.tan(36 * Math.PI / 180) / a) * 180 / Math.PI, 58, 84); };
  // Metriche della visuale: angolo orizzontale dal centro, quota e distanza dallo schermo.
  function visuale(id, i) {
    const s = P.SALE.find(q => q.id === id), p = posti[id][i], dz = p.d - P.schermoD(s, 0), ang = Math.round(Math.abs(Math.atan2(p.s, dz)) * 180 / Math.PI), alz = Math.atan2(s.schermo.y + s.schermo.h - p.y - 1.1, Math.hypot(dz, p.s)) * 180 / Math.PI, k = p.r / (s.file - 1);
    const nome = alz > 38 ? 'Schermo molto vicino' : ang > 24 ? 'Visuale laterale' : ang <= 11 && k >= .4 && k < .95 ? 'Visuale centrale ottimale' : k >= .95 ? 'Visuale panoramica' : ang <= 15 ? 'Visuale centrale' : 'Buona visuale';
    return { ang, dist: Math.hypot(dz, p.s), nome };
  }

  // ---------- Luce e voli ----------
  function applica(L) {
    luce = { ...L }; r.toneMappingExposure = L.esp; edif.buio(L.edif); fondo.setRGB(.60, .43, .30).multiplyScalar(L.edif * L.edif); r.setClearColor(fondo); edif.g.visible = L.edif > .004; sole.intensity = 5.2;
    for (const s of Object.values(sale)) { const mio = !attiva || s.h.id === attiva, k = 1 + .75 * s.acceso, d = mio ? L.attiva : L.altre; s.amb.uGuad.value.set(L.f * k * s.adatta, L.l * k * (s.h.vip ? .62 : 1), L.c * (mio ? 1 : .6), L.s * (mio ? 1 : .6)); s.buio(d); s.g.visible = d > .004; s.uSeat.uMappa.value = mio ? L.mappa : 1; s.porteAperte(L.porte); s.fascio(mio && attiva ? L.fascio : 0); }
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  function vola(meta, L, { dur = 1.6, via = null, viaRuota = 0, inizio, fine } = {}) {
    if (calmo.matches) dur = .01; const da = { p: posa.p.clone(), q: posa.q.clone(), fov: posa.fov, ox: posa.ox, oy: posa.oy }, l0 = { ...luce }; inizio?.();
    volo = { t: 0, dur, passo(k) { const e = ease(k), a = 1 - e; if (via) posa.p.set(0, 0, 0).addScaledVector(da.p, a * a).addScaledVector(via, 2 * a * e).addScaledVector(meta.p, e * e); else posa.p.lerpVectors(da.p, meta.p, e); posa.q.slerpQuaternions(da.q, meta.q, viaRuota ? ease(clamp(k / viaRuota, 0, 1)) : e); posa.fov = mix(da.fov, meta.fov, e); posa.ox = mix(da.ox, meta.ox || 0, e); posa.oy = mix(da.oy, meta.oy || 0, e); const o = {}; for (const c in L) o[c] = mix(l0[c], L[c], e); applica(o); }, fine };
  }
  let margini = { l: 0, r: 0, t: 0, b: 0 };
  const api = {
    prepara, posti, sale, visuale, get pronta() { return pronta; }, get inVolo() { return !!volo; },
    margini(m) { margini = m; }, visibile(v) { visibile = v; }, consiglia(id) { consigliata = id || 0; }, sopraSala(id) { sopra = id || 0; },
    // Dal banco della reception fin sopra il tetto (o dritti in una sala).
    decolla() { if (!visibile || atto === 'esterno' || atto === 'reception') { posa.p.set(2.6, 1.7, 13.1); posa.q.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .5, 0, 'YXZ'))); posa.fov = 54; posa.ox = posa.oy = 0; attiva = null; applica(LUCE.pianta); } },
    pianta(fine) { const m = posaPianta(margini), dabasso = posa.p.y < 6; const prima = attiva; atto = 'pianta'; sala3D(prima, false); vola(m, LUCE.pianta, { dur: dabasso ? 2.6 : 1.7, via: dabasso ? V3(1, m.p.y * .42, 11) : null, viaRuota: dabasso ? .72 : 0, fine: () => { attiva = null; applica(LUCE.pianta); fine?.(); } }); },
    atterra(fine) { atto = 'reception'; attiva = null; vola({ p: V3(2.6, 1.7, 13.1), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .5, 0, 'YXZ')), fov: 54 }, LUCE.pianta, { dur: 1.9, via: V3(1, 14, 11), fine }); },
    sala(id, fine) { const m = posaSala(id, margini), daPov = atto === 'pov', cambia = attiva !== id; atto = 'sala'; if (cambia) { attiva = id; } sopra = 0; const s = sale[id]; vola(m, LUCE.sala, { dur: daPov ? 1.35 : posa.p.y < 6 ? 2.7 : 1.5, via: daPov ? posa.p.clone().add(V3(0, m.p.y * .55, 0)) : posa.p.y < 6 ? V3(0, m.p.y * 1.5, 10) : null, viaRuota: posa.p.y < 6 && !daPov ? .6 : 0, inizio: () => { s.uSeat.uMia.value = -1; edif.g.visible = true; }, fine: () => { s.dettaglio(true); for (const k in sale) if (+k !== id) sale[k].dettaglio(false); fine?.(); } }); },
    siedi(id, i, fine) { const s = sale[id], p = posti[id][i], v = versoSchermo(s.h, p), m = { p: occhi(s.h, p), q: qPov(s.h, v.y, v.x), fov: fovPov() }; atto = 'pov'; attiva = id; Object.assign(sguardo, { y: v.y, x: v.x, vy: 0, vx: 0, fov: m.fov, meta: null, id, i }); gira = 0; s.dettaglio(true); const dietro = V3(...P.inMondo(s.h, p.s * .8, 0, p.d + 1.6)); s.uSeat.uHover.value = -1; vola(m, LUCE.pov, { dur: 1.35, via: V3(dietro.x, Math.max(posa.p.y * .42, 5), dietro.z), fine: () => { s.uSeat.uMia.value = i; fine?.(); } }); },
    guarda(cosa) { const s = sale[sguardo.id]; if (!s) return; const p = posti[sguardo.id][sguardo.i]; gira = 0; if (cosa === 'schermo') { const v = versoSchermo(s.h, p); sguardo.meta = { ...v, fov: fovPov() }; } else if (cosa === 'proiettore') { const dx = .12 - p.s, dz = s.h.D - .1 - p.d; sguardo.meta = { y: Math.atan2(-dx, -dz), x: clamp(Math.atan2(3.85 - p.y - 1.1, Math.hypot(dx, dz)) * .5 - .04, -.1, .42), fov: Math.min(fovPov() + 12, 84) }; } else { sguardo.meta = null; gira = 1; } if (sguardo.meta) { const d = sguardo.meta.y - sguardo.y; sguardo.meta.y -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; } sguardo.vx = sguardo.vy = 0; },
    trascina(dx, dy) { gira = 0; sguardo.meta = null; const k = posa.fov * Math.PI / 180 / h; sguardo.y += dx * k; sguardo.x = clamp(sguardo.x + dy * k, -.44, .785); sguardo.vy = dx * k * 60; sguardo.vx = dy * k * 60; }, ferma() { gira = 0; sguardo.vx = sguardo.vy = 0; sguardo.meta = null; },
    zoom(d) { sguardo.fov = clamp(sguardo.fov + d, 32, 84); if (sguardo.meta) sguardo.meta.fov = sguardo.fov; }, get angolo() { return sguardo.y; },
    smorza(v) { const s = sale[attiva]; if (s) s.buio(v); },
    stati(id, f) { const s = sale[id]; if (!s) return; for (let i = 0; i < s.posti.length; i++) s.stato.array[i] = f(i); s.stato.needsUpdate = true; },
    spegni() { for (const s of Object.values(sale)) s.uSeat.uHover.value = -1; }, hover(id, i) { const u = sale[id]?.uSeat; if (!u) return; if (u.uHover.value !== i) { u.uHover.value = i; u.uAlza.value = 0; } },
    punta(x, y) { punt.x = x / w * 2 - 1; punt.y = 1 - y / h * 2; }, raggio(x, y) { rc.setFromCamera(new THREE.Vector2(x / w * 2 - 1, 1 - y / h * 2), cam); return rc.ray; },
    salaSotto(x, y) { const q = api.raggio(x, y), t = (1.5 - q.origin.y) / q.direction.y, X = q.origin.x + q.direction.x * t, Z = q.origin.z + q.direction.z * t; return P.SALE.find(s => X > s.box[0] && X < s.box[1] && Z > s.box[2] && Z < s.box[3])?.id || 0; },
    postoSotto(id, x, y) { return sale[id].colpita(api.raggio(x, y)); },
    proietta(id, s, y, d) { const v = V3(...P.inMondo(P.SALE.find(q => q.id === id), s, y, d)).project(cam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; },
    ridimensiona() { misura(); if (!pronta || volo) return; if (atto === 'pianta') Object.assign(posa, posaPianta(margini)); if (atto === 'sala') Object.assign(posa, posaSala(attiva, margini)); if (atto === 'pov') sguardo.fov = fovPov(); },
  };
  const rc = new THREE.Raycaster(); const sala3D = (id, f) => { if (id && sale[id]) sale[id].dettaglio(f); };

  // ---------- Ciclo ----------
  let ultimo = 0, somma = 0, quadri = 0, primaDpr = 0, primaMs = 0, basta = false;
  function ciclo(t) {
    requestAnimationFrame(ciclo); const dt = Math.min((t - ultimo) / 1000, .05), ms = t - ultimo; ultimo = t; if (!pronta || !visibile) return; comuni.uT.value += dt;
    // Nitidezza adattiva: se la scheda grafica fatica si riduce la densità dei pixel.
    // Se dopo il taglio i fotogrammi non accelerano, il limite è altrove: si torna alla nitidezza piena e non si riprova.
    if (ms < 200 && !volo && !basta) { somma += ms; if (++quadri >= 40) { const m = somma / quadri; somma = quadri = 0; const nitido = v => { dpr = v; r.setPixelRatio(dpr); r.setSize(w, h, false); };
      if (primaDpr) { if (m > primaMs * .88) { nitido(primaDpr); basta = true; } primaDpr = 0; } else if (m > 24 && dpr > .8) { primaDpr = dpr; primaMs = m; nitido(Math.max(dpr * .75, .8)); } } }
    if (volo) { volo.t += dt / volo.dur; volo.passo(Math.min(volo.t, 1)); if (volo.t >= 1) { const f = volo.fine; volo = null; f?.(); } }
    else if (atto === 'pov') { const g = sguardo, e = 1 - Math.exp(-dt * 5); if (g.meta) { g.y += (g.meta.y - g.y) * e; g.x += (g.meta.x - g.x) * e; g.fov += (g.meta.fov - g.fov) * e; if (Math.abs(g.meta.y - g.y) + Math.abs(g.meta.x - g.x) < 1e-3) g.meta = null; } else if (gira) { g.y += dt * .42 * Math.min(gira, 1); gira += dt * .42; g.x += (.06 - g.x) * e * .3; if (gira > 1 + 2 * Math.PI) api.guarda('schermo'); } else { g.y += g.vy * dt; g.x = clamp(g.x + g.vx * dt, -.44, .785); const a = Math.exp(-dt * 5.5); g.vy *= a; g.vx *= a; } posa.q.copy(qPov(sale[g.id].h, g.y, g.x)); posa.fov += (g.fov - posa.fov) * e; }
    for (const s of Object.values(sale)) { const m = atto === 'pianta' && sopra === s.h.id ? 1 : 0; if (Math.abs(m - s.acceso) > .002) { s.acceso += (m - s.acceso) * (1 - Math.exp(-dt * 9)); if (!volo) applica(luce); } const u = s.uSeat; if (u.uHover.value >= 0) u.uAlza.value += (1 - u.uAlza.value) * (1 - Math.exp(-dt * 16)); }
    const cs = consigliata && atto === 'pianta' && !volo && P.SALE.find(q => q.id === consigliata); bordo.visible = !!cs; if (cs) { const [a, b, c, d] = cs.box; bordo.position.x = (a + b) / 2; bordo.position.z = (c + d) / 2; bordo.scale.set(b - a + .5, 1, d - c + .5); bordo.material.opacity = calmo.matches ? .9 : .55 + .4 * Math.sin(t * .0032); }
    punt.sx += (punt.x - punt.sx) * (1 - Math.exp(-dt * 4)); punt.sy += (punt.y - punt.sy) * (1 - Math.exp(-dt * 4)); cam.position.copy(posa.p); cam.quaternion.copy(posa.q); if (atto === 'pianta' && !volo && !calmo.matches) { cam.position.x += punt.sx * .7; cam.position.z -= punt.sy * .7; }
    cam.fov = posa.fov; if (Math.abs(posa.ox) + Math.abs(posa.oy) > .3) cam.setViewOffset(w, h, posa.ox, posa.oy, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); r.render(scene, cam); su.fotogramma?.(atto, !!volo);
  }
  requestAnimationFrame(ciclo); api._ = { r, scene, cam, posa, sguardo, LUCE, applica, get luce() { return luce; }, get dpr() { return dpr; } }; return api;
}
