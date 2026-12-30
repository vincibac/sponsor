// Interfaccia e macchina a stati dei sei atti.
import qrcode from 'qrcode-generator';
import { FILM, GENERI, BAR, filmDi, euro } from './dati.js';
import { SALE, LETTERE, mezzaFila, suFila } from './layout.js';
import { creaScena } from './scena.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], corpo = document.body, due = n => String(n).padStart(2, '0');
const canvas = $('#scena'), S = { atto: 'esterno', genere: 'Tutti', film: null, sala: null, orari: Object.fromEntries(FILM.map(f => [f.sala, f.orari[0][0]])), posto: null, carrello: null, bar: {}, emesso: false };
const hall = id => SALE.find(s => s.id === id), nomePosto = (id, i) => { const p = scena.posti[id][i]; return { fila: p.fila, n: p.n, breve: p.fila + p.n, lungo: `Fila ${p.fila} · Posto ${due(p.n)}` }; };
let scena = null, guasto = false;

// ---------- Posti occupati: gruppi verosimili, identici a ogni visita ----------
const occupati = {};
function occupazione(id, ora) {
  const k = id + ora; if (occupati[k]) return occupati[k]; const h = hall(id), liberi = filmDi(id).orari.find(o => o[0] === ora)[1], tot = h.file * h.posti; let da = tot - liberi, s = id * 9973 + parseInt(ora) * 389 + +ora.slice(3) * 31;
  const rnd = () => { s = (s * 48271) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 9; i++) rnd(); const v = new Set();
  for (let giro = 0; da > 0 && giro < 4000; giro++) { const n = Math.min(da, h.vip ? 2 : [1, 2, 2, 2, 3, 4][(rnd() * 6) | 0]), r = Math.min(h.file - 1, Math.max(0, Math.round((.62 + (rnd() + rnd() - 1) * .75) * (h.file - 1)))); let c = Math.round((.5 + (rnd() + rnd() - 1) * .8) * (h.posti - n)); if (h.vip) c -= c % 2; if (c < 0 || c + n > h.posti) continue; const q = Array.from({ length: n }, (_, i) => r * h.posti + c + i); if (q.some(i => v.has(i))) continue; q.forEach(i => v.add(i)); da -= n; }
  for (let i = 0; da > 0; i = (i + 7) % tot) if (!v.has(i)) { v.add(i); da--; } return occupati[k] = v;
}
const mio = (id, ora) => S.carrello && S.carrello.sala === id && S.carrello.ora === ora ? S.carrello.posti : [];
const liberi = (id, ora) => hall(id).file * hall(id).posti - occupazione(id, ora).size - mio(id, ora).length;
function dipingi(id) { const o = occupazione(id, S.orari[id]), m = mio(id, S.orari[id]); scena?.stati(id, i => m.includes(i) ? 2 : o.has(i) ? 1 : 0); }

// ---------- Messaggi per la visita guidata della vetrina ----------
function avvisa() { if (window.parent !== window) window.parent.postMessage({ source: 'cinema-guide', stage: S.atto, hallId: S.sala || null, film: (S.sala ? filmDi(S.sala) : S.film)?.titolo || null, seat: S.posto !== null && S.sala ? nomePosto(S.sala, S.posto).lungo : null }, '*'); }

// ---------- Cambio di atto ----------
function margini(a) { const w = innerWidth, st = w < 720; if (st && innerHeight <= 520) return a === 'pianta' ? { l: 6, r: 6, t: 84, b: 8 } : { l: 20, r: 6, t: $('#barra-sala').offsetHeight + 54, b: 8 }; return a === 'pianta' ? { l: st ? 8 : 16, r: st ? 8 : 16, t: st ? 112 : 118, b: st ? 16 : 28 } : { l: st ? 26 : 44, r: st ? 10 : 28, t: ($('#barra-sala').offsetHeight || 130) + 64, b: st ? 70 : 74 }; }
function vai(atto, dati = {}) {
  const prima = S.atto; if ('sala' in dati) S.sala = dati.sala; if ('posto' in dati) S.posto = dati.posto; if (['esterno', 'reception', 'pianta'].includes(atto)) { S.posto = null; if (atto !== 'pianta') S.sala = null; }
  if (['pianta', 'sala', 'pov'].includes(atto) && !scena?.pronta) { attesa(() => vai(atto, dati)); return; }
  S.atto = atto; corpo.dataset.atto = atto; corpo.classList.remove('arrivata'); nascondiTip(); const pronto = () => { if (S.atto === atto) corpo.classList.add('arrivata'); }, foto = prima === 'esterno' || prima === 'reception';
  if (atto === 'pianta') { S.sala = null; etichette(); scena.margini(margini('pianta')); scena.consiglia(S.film?.sala); if (foto) scena.decolla(); scena.visibile(true); scena.pianta(pronto); }
  else if (atto === 'sala') { barraSala(); SALE.forEach(h => dipingi(h.id)); scena.margini(margini('sala')); if (foto) scena.decolla(); scena.visibile(true); scena.sala(S.sala, pronto); }
  else if (atto === 'pov') { hud(); scena.visibile(true); if (prima === 'conferma') { scena.smorza(1); pronto(); } else scena.siedi(S.sala, S.posto, pronto); }
  else if (atto === 'conferma') { riepilogo(); scena.smorza(.3); pronto(); }
  else { if (!foto && atto === 'reception') { scena.atterra(() => { if (S.atto === 'reception') scena.visibile(false); }); } else if (!foto) setTimeout(() => { if (S.atto === atto) scena?.visibile(false); }, 900); pronto(); }
  percorso(); avvisa(); const t = { esterno: '#esterno h1', reception: '#reception h2', pianta: '#pianta h2', sala: '#barra-sala h2', conferma: '#conferma h2' }[atto]; if (t && prima !== atto) setTimeout(() => $(t)?.focus({ preventScroll: true }), 60); if (atto === 'pov') setTimeout(() => canvas.focus({ preventScroll: true }), 60);
}
let inAttesa = null; function attesa(f) { inAttesa = f; corpo.classList.add('in-attesa'); $('#attesa span').textContent = guasto ? 'Questo browser non riesce ad aprire la vista 3D. Prova con Chrome o Edge aggiornati.' : 'Accendo le luci delle cinque sale…'; if (guasto) setTimeout(() => corpo.classList.remove('in-attesa'), 5000); }

function percorso() {
  const v = [['reception', 'Reception'], ['pianta', 'Le 5 sale']]; if (S.sala) v.push(['sala', hall(S.sala).nome]); if (S.posto !== null && S.sala) v.push(['pov', 'Posto ' + nomePosto(S.sala, S.posto).breve]);
  $('#percorso').innerHTML = v.map(([a, n]) => `<button type="button" data-a="${a}" ${a === S.atto || (S.atto === 'conferma' && a === 'pov') ? 'aria-current="step"' : ''}>${n}</button>`).join(''); const n = S.carrello?.posti.length || 0, b = $('#carrello'); b.hidden = !n || S.atto === 'conferma'; b.textContent = n === 1 ? '1 posto scelto' : n + ' posti scelti';
}
$('#percorso').addEventListener('click', e => { const a = e.target.closest('button')?.dataset.a; if (a && a !== S.atto && !scena?.inVolo) vai(a); });
$('#marchio').addEventListener('click', () => vai('esterno')); $('#carrello').addEventListener('click', () => { if (scena.inVolo) return; if (S.atto === 'pov' || S.atto === 'conferma') vai('conferma'); else { S.sala = S.carrello.sala; S.orari[S.sala] = S.carrello.ora; S.posto = S.carrello.posti.at(-1); S.emesso = false; vai('pov'); const t = setInterval(() => { if (!scena.inVolo) { clearInterval(t); if (S.atto === 'pov') vai('conferma'); } }, 80); } });
$$('[data-vai]').forEach(b => b.addEventListener('click', () => { if (!scena?.inVolo) vai(b.dataset.vai); }));

// ---------- Atto 2: reception ----------
$('#generi').innerHTML = GENERI.map(g => `<button type="button" aria-pressed="${g === 'Tutti'}">${g}</button>`).join('');
$('#generi').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.genere = b.textContent; $$('#generi button').forEach(x => x.setAttribute('aria-pressed', x === b)); if (S.film && S.genere !== 'Tutti' && S.film.genere !== S.genere) { S.film = null; invito(); } programma(); });
function programma() {
  const v = FILM.filter(f => S.genere === 'Tutti' || f.genere === S.genere); $('#programma').classList.toggle('singolo', v.length === 1);
  $('#programma').innerHTML = v.map(f => { const h = hall(f.sala); return `<article class="${S.film === f ? 'scelto' : ''}" style="--sala:${h.velluto}"><img src="assets/web/${f.img}.webp" alt="Locandina di ${f.titolo}" width="1800" height="1012"><div class="scheda"><h3>${f.titolo}</h3><p class="dati">${f.genere}, ${f.durata}</p><p class="trama">${f.trama}</p><p class="tecnica">${h.nome} <b>${h.tag}</b></p></div><div class="orari" role="group" aria-label="Orari di ${f.titolo}">${f.orari.map(([o]) => `<button type="button" data-f="${f.sala}" data-o="${o}" aria-pressed="${S.film === f && S.orari[f.sala] === o}">${o}<small>${liberi(f.sala, o)} liberi</small></button>`).join('')}</div></article>`; }).join('');
}
$('#programma').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (!b) return; S.film = filmDi(+b.dataset.f); S.orari[S.film.sala] = b.dataset.o; $$('#programma article').forEach(a => { const m = a.contains(b); a.classList.toggle('scelto', m); $$('[data-o]', a).forEach(x => x.setAttribute('aria-pressed', x === b)); }); invito(); avvisa(); });
function invito() { const f = S.film, el = $('#invito'); el.classList.toggle('vuoto', !f); if (!f) { $('p', el).textContent = 'Scegli un film e un orario: ti dico in che sala è e quanti posti restano.'; return; } const o = S.orari[f.sala]; $('p', el).innerHTML = `<strong>${f.titolo}</strong> è in programmazione in <strong>${hall(f.sala).nome}</strong> alle <strong>${o}</strong> (${liberi(f.sala, o)} posti disponibili). Vuoi sollevarti sulla pianta del multisala e vedere i posti rimasti?`; $('#diretto').textContent = `Vai subito in ${hall(f.sala).nome} →`; }
$('#solleva').addEventListener('click', () => vai('pianta')); $('#diretto').addEventListener('click', () => vai('sala', { sala: S.film.sala }));

// ---------- Atto 3: etichette sulle sale ----------
function etichette() {
  $('#etichette').innerHTML = SALE.map(h => { const f = filmDi(h.id), si = S.film === f; return `<button type="button" class="etichetta${si ? ' consigliata' : ''}" data-id="${h.id}" style="--sala:${h.velluto}">${si ? '<em>Consigliata per il tuo film</em>' : ''}<span class="testa">${h.nome} <b>${h.tag}</b></span><img src="assets/web/${f.img}.webp" alt=""><span class="film">${f.titolo}</span><span class="tempi">${f.orari.map(o => `<i>${o[0]}</i>`).join('')}</span><span class="liberi"><b>${liberi(h.id, S.orari[h.id])}</b>/${h.file * h.posti} liberi</span></button>`; }).join('');
}
$('#etichette').addEventListener('click', e => { const b = e.target.closest('button'); if (b && !scena.inVolo) vai('sala', { sala: +b.dataset.id }); });
const evidenzia = id => { scena?.sopraSala(id); $$('.etichetta').forEach(b => b.classList.toggle('sopra', +b.dataset.id === id)); canvas.style.cursor = id ? 'pointer' : ''; };
$('#etichette').addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) evidenzia(+b.dataset.id); }); $('#etichette').addEventListener('focusin', e => evidenzia(+e.target.dataset.id)); $('#etichette').addEventListener('pointerleave', () => evidenzia(0));

// ---------- Atto 4: dentro la pianta di una sala ----------
function barraSala() {
  const h = hall(S.sala), f = filmDi(S.sala), o = S.orari[S.sala]; $('#barra-sala').style.setProperty('--sala', h.velluto); $('#barra-sala h2').innerHTML = `${h.nome} <b>${h.tag}</b>`; $('#barra-sala .film').textContent = f.titolo; $('#barra-sala .conto').textContent = `${liberi(S.sala, o)} posti liberi su ${h.file * h.posti}, ${euro(h.prezzo)} a posto`;
  $('#ore-sala').innerHTML = f.orari.map(([t]) => `<button type="button" aria-pressed="${t === o}">${t}</button>`).join(''); $('#legenda').style.setProperty('--sala', h.velluto); $('#file').innerHTML = Array.from({ length: h.file }, (_, r) => `<span>${LETTERE[r]}</span>`).join(''); tastiera = -1; spunte();
}
function spunte() { $('#spunte').innerHTML = S.sala ? mio(S.sala, S.orari[S.sala]).map(i => `<span data-i="${i}">✓</span>`).join('') : ''; }
$('#ore-sala').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.orari[S.sala] = b.textContent; dipingi(S.sala); barraSala(); nascondiTip(); avvisa(); });
const tip = $('#tip'); let sotto = -1, tastiera = -1; function nascondiTip() { tip.hidden = true; sotto = -1; scena?.spegni(); }
function mostraTip(i, x, y) {
  const o = occupazione(S.sala, S.orari[S.sala]).has(i), m = mio(S.sala, S.orari[S.sala]).includes(i), n = nomePosto(S.sala, i), h = hall(S.sala); sotto = i; scena.hover(S.sala, o || m ? -1 : i); canvas.style.cursor = o ? 'not-allowed' : 'pointer';
  tip.innerHTML = `<b>${n.lungo}</b><span>${h.nome}, ${o ? 'occupato' : m ? 'già scelto da te' : 'libero, ' + euro(h.prezzo)}</span>${o || m ? '' : `<span class="vista">${scena.visuale(S.sala, i).nome}</span>`}`; tip.className = o ? 'pieno' : m ? 'mio' : ''; tip.hidden = false; const r = tip.getBoundingClientRect(); tip.style.transform = `translate(${Math.round(Math.min(Math.max(x - r.width / 2, 8), innerWidth - r.width - 8))}px,${Math.round(y - r.height - 18 < 8 ? y + 26 : y - r.height - 18)}px)`;
}
function scegli(i) { if (i < 0 || scena.inVolo || occupazione(S.sala, S.orari[S.sala]).has(i)) return; S.emesso = false; vai('pov', { posto: i }); }

// ---------- Atto 5: seduti ----------
function hud() { const h = hall(S.sala), n = nomePosto(S.sala, S.posto), v = scena.visuale(S.sala, S.posto), gia = mio(S.sala, S.orari[S.sala]).includes(S.posto); $('#hud .dove').textContent = `${h.nome} · ${n.lungo}`; $('#hud .come').textContent = `Angolo ${v.ang}° · ${v.nome}`; $('#hud .prezzo').textContent = euro(h.prezzo); $('#conferma-posto').textContent = gia ? 'Vai al riepilogo' : '✓ Conferma questo posto'; }
$('#cambia').addEventListener('click', () => { if (!scena.inVolo) vai('sala', { posto: null }); }); $$('[data-guarda]').forEach(b => b.addEventListener('click', () => { scena.guarda(b.dataset.guarda); corpo.classList.add('mosso'); }));
$('#conferma-posto').addEventListener('click', () => { if (scena.inVolo) return; const ora = S.orari[S.sala]; S.avviso = ''; if (S.carrello && (S.carrello.sala !== S.sala || S.carrello.ora !== ora)) { S.avviso = `Una prenotazione vale per un solo spettacolo: ho liberato i posti di ${filmDi(S.carrello.sala).titolo} delle ${S.carrello.ora}.`; S.carrello = null; } S.carrello ||= { sala: S.sala, ora, posti: [] }; if (!S.carrello.posti.includes(S.posto)) S.carrello.posti.push(S.posto); vai('conferma'); });

// ---------- Atto 6: riepilogo e biglietto ----------
const totale = () => S.carrello.posti.length * hall(S.carrello.sala).prezzo + BAR.reduce((t, b) => t + (S.bar[b.id] || 0) * b.prezzo, 0);
function riepilogo() {
  const c = S.carrello, h = hall(c.sala), f = filmDi(c.sala), el = $('#foglio'); if (S.emesso) return biglietto();
  el.innerHTML = `<h2 tabindex="-1">${c.posti.length === 1 ? 'Il posto è tuo' : 'I posti sono tuoi'}</h2>${S.avviso ? `<p class="avviso">${S.avviso}</p>` : ''}<p class="spettacolo"><strong>${f.titolo}</strong><br>Oggi alle ${c.ora}, ${h.nome} ${h.tag}</p><ul class="righe">${c.posti.map(i => `<li><span>${nomePosto(c.sala, i).lungo}</span><span>${euro(h.prezzo)}</span><button type="button" data-togli="${i}" aria-label="Togli ${nomePosto(c.sala, i).lungo}">Togli</button></li>`).join('')}</ul><button type="button" class="secondo largo" id="altro">+ Aggiungi un altro posto</button>
  <h3>Dal bar, se vuoi</h3><ul class="righe bar">${BAR.map(b => `<li><span>${b.nome}<small>${b.nota}</small></span><span>${euro(b.prezzo)}</span><span class="quanti"><button type="button" data-bar="${b.id}" data-d="-1" aria-label="Uno in meno: ${b.nome}" ${S.bar[b.id] ? '' : 'disabled'}>−</button><output>${S.bar[b.id] || 0}</output><button type="button" data-bar="${b.id}" data-d="1" aria-label="Uno in più: ${b.nome}">+</button></span></li>`).join('')}</ul><p class="totale"><span>Totale</span><strong>${euro(totale())}</strong></p><button type="button" class="primo largo" id="completa">Completa la prenotazione</button><button type="button" class="testo largo" id="torna-posto">Torna a sedere</button>`;
}
function biglietto() {
  const c = S.carrello, h = hall(c.sala), f = filmDi(c.sala), p = c.posti.map(i => nomePosto(c.sala, i)), cod = 'LUM-' + (1000 + (c.sala * 1733 + c.posti.reduce((a, b) => a * 31 + b + 7, 11) + parseInt(c.ora) * 97) % 9000), qr = qrcode(0, 'M'); qr.addData(`LUMINA ${cod} | DEMO | ${h.nome} ${c.ora} | ${p.map(x => x.breve).join(' ')}`); qr.make(); const n = qr.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
  const giorno = new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()), bar = BAR.filter(b => S.bar[b.id]).map(b => `${S.bar[b.id]} × ${b.nome}`).join(', ');
  $('#foglio').innerHTML = `<h2 tabindex="-1">Buona visione</h2><article class="biglietto" style="--sala:${h.velluto}"><img src="assets/web/${f.img}.webp" alt=""><div class="corpo"><p class="insegna">LUMINA</p><h3>${f.titolo}</h3><p>${giorno}</p><dl><div><dt>Ore</dt><dd>${c.ora}</dd></div><div><dt>Sala</dt><dd>${due(h.id)}</dd></div><div class="lungo"><dt>${p.length > 1 ? 'Posti' : 'Posto'}</dt><dd>${p.map(x => x.breve).join(', ')}</dd></div></dl>${bar ? `<p class="dal-bar">Al bar: ${bar}</p>` : ''}</div><div class="strappo"><svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="Codice QR dimostrativo"><path d="${d}"/></svg><p><b>${cod}</b><br>Totale ${euro(totale())}<br><small>Prenotazione simulata locale: nessun dato è stato inviato e nessun importo addebitato.</small></p></div></article><button type="button" class="primo largo" id="nuova">Nuova prenotazione</button>`;
  $('#conferma').scrollTop = 0;
}
$('#foglio').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const c = S.carrello;
  if (b.dataset.togli) { c.posti = c.posti.filter(i => i !== +b.dataset.togli); S.avviso = ''; if (!c.posti.length) { S.carrello = null; vai('sala', { posto: null }); return; } if (!c.posti.includes(S.posto)) S.posto = c.posti.at(-1); riepilogo(); percorso(); }
  else if (b.dataset.bar) { S.bar[b.dataset.bar] = Math.min(9, Math.max(0, (S.bar[b.dataset.bar] || 0) + +b.dataset.d)); const k = `[data-bar="${b.dataset.bar}"][data-d="${b.dataset.d}"]`; riepilogo(); const n = $(k); (n.disabled ? n.parentNode.lastElementChild : n).focus(); }
  else if (b.id === 'altro') vai('sala', { posto: null, sala: c.sala }); else if (b.id === 'completa') { S.emesso = true; biglietto(); $('#foglio h2').focus(); avvisa(); } else if (b.id === 'torna-posto') vai('pov');
  else if (b.id === 'nuova') { S.carrello = null; S.bar = {}; S.emesso = false; S.film = null; S.genere = 'Tutti'; $$('#generi button').forEach((x, i) => x.setAttribute('aria-pressed', !i)); invito(); programma(); vai('reception'); } });

// ---------- Puntatore e tastiera sulla scena ----------
let giu = null; const punto = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
canvas.addEventListener('pointerdown', e => { if (!scena || !e.isPrimary) return; giu = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }; if (S.atto === 'pov') { canvas.setPointerCapture(e.pointerId); scena.ferma(); canvas.classList.add('presa'); } });
canvas.addEventListener('pointermove', e => { if (!scena?.pronta) return; const [x, y] = punto(e); if (S.atto === 'pov') { if (giu && !scena.inVolo) { scena.trascina(e.clientX - giu.x, e.clientY - giu.y); giu.x = e.clientX; giu.y = e.clientY; if (Math.abs(e.clientX - giu.x0) > 30) corpo.classList.add('mosso'); } return; } if (scena.inVolo || e.pointerType === 'touch') return;
  if (S.atto === 'pianta') { scena.punta(x, y); evidenzia(scena.salaSotto(x, y)); } else if (S.atto === 'sala') { const i = scena.postoSotto(S.sala, x, y); if (i >= 0) mostraTip(i, x, y); else { nascondiTip(); canvas.style.cursor = ''; } } });
canvas.addEventListener('pointerup', e => { if (!giu) return; const fermo = Math.hypot(e.clientX - giu.x0, e.clientY - giu.y0) < 9; giu = null; canvas.classList.remove('presa'); if (!fermo || scena.inVolo) return; const [x, y] = punto(e); if (S.atto === 'pianta') { const id = scena.salaSotto(x, y); if (id) vai('sala', { sala: id }); } else if (S.atto === 'sala') { const i = scena.postoSotto(S.sala, x, y); if (i >= 0 && occupazione(S.sala, S.orari[S.sala]).has(i)) mostraTip(i, x, y); else scegli(i); } });
canvas.addEventListener('pointercancel', () => { giu = null; canvas.classList.remove('presa'); }); canvas.addEventListener('pointerleave', () => { if (S.atto === 'sala') nascondiTip(); if (S.atto === 'pianta' && !document.querySelector('.etichetta:hover')) evidenzia(0); });
canvas.addEventListener('wheel', e => { if (S.atto === 'pov') { e.preventDefault(); scena.zoom(Math.sign(e.deltaY) * 3); } }, { passive: false });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !scena?.inVolo) { const d = { conferma: 'pov', pov: 'sala', sala: 'pianta', pianta: 'reception', reception: 'esterno' }[S.atto]; if (d && !(S.atto === 'conferma' && S.emesso)) vai(d, d === 'sala' ? { posto: null } : {}); return; }
  if (document.activeElement !== canvas || !scena?.pronta || scena.inVolo) return; const f = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (S.atto === 'pov' && f) { e.preventDefault(); scena.trascina(-f[0] * 26, -f[1] * 18); corpo.classList.add('mosso'); }
  if (S.atto === 'sala') { const h = hall(S.sala); if (f) { e.preventDefault(); if (tastiera < 0) tastiera = Math.floor(h.file / 2) * h.posti + Math.floor(h.posti / 2); else { const r = Math.min(h.file - 1, Math.max(0, Math.floor(tastiera / h.posti) + f[1])), c = Math.min(h.posti - 1, Math.max(0, tastiera % h.posti + f[0])); tastiera = r * h.posti + c; } const p = scena.posti[S.sala][tastiera], [x, y] = scena.proietta(S.sala, p.s, p.y + .9, p.d); mostraTip(tastiera, x, y); $('#voce').textContent = tip.innerText; } else if ((e.key === 'Enter' || e.key === ' ') && tastiera >= 0) { e.preventDefault(); scegli(tastiera); } }
});

// ---------- Elementi HTML agganciati alla scena ----------
function fotogramma(atto, volo) {
  if (S.atto === 'pianta') for (const b of $$('.etichetta')) { const h = hall(+b.dataset.id), [x, y] = h.yaw ? scena.proietta(h.id, -Math.sign(h.yaw) * -h.W * .36, 1, h.D * .52) : scena.proietta(h.id, 0, 0, 4.1); b.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
  if (S.atto === 'sala' && !volo) { const h = hall(S.sala); $$('#file span').forEach((e, r) => { const [s, d] = suFila(h, r, -mezzaFila(h) - .42), [x, y] = scena.proietta(h.id, s, h.fondo + r * h.rise + .6, d); e.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px)`; }); $$('#spunte span').forEach(e => { const p = scena.posti[S.sala][+e.dataset.i], [x, y] = scena.proietta(h.id, p.s, p.y + .6, p.d); e.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px)`; }); }
}
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!scena) return; if (S.atto === 'pianta' || S.atto === 'sala') scena.margini(margini(S.atto)); scena.ridimensiona(); }, 80); });
// Lieve parallasse sulle fotografie dei primi due atti.
if (matchMedia('(hover:hover) and (prefers-reduced-motion: no-preference)').matches) addEventListener('pointermove', e => { if (S.atto === 'esterno' || S.atto === 'reception') { corpo.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); corpo.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3)); } });

programma(); invito(); percorso(); avvisa(); corpo.classList.add('viva');
try { scena = creaScena(canvas, { fotogramma, pronta() { SALE.forEach(h => dipingi(h.id)); corpo.classList.remove('in-attesa'); const f = inAttesa; inAttesa = null; f?.(); } }); scena.prepara().catch(e => { console.error(e); guasto = true; if (inAttesa) attesa(inAttesa); }); if (location.search.includes('debug')) window.lumina = { S, scena, vai }; } catch (e) { console.error(e); guasto = true; }
