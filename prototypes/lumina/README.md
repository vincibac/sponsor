# LUMINA Multisala — Asset Demo & Reference per Agente 3D (COMPLETO 18/18)

Cartella completa e ordinata di tutte le **18 immagini demo** in alta qualità del prototipo **LUMINA Multisala (5 sale)**, pronte per la **Fase 3 (Handoff all'Agente 3D)**.

## Struttura Cartelle

### `assets/01_presentazione/` — Esterno & Grand Foyer (2 file)
- `01_cinema_esterno_hero.jpg` — Facciata esterna LUMINA al tramonto (hero del sito).
- `02_cinema_foyer_interno.jpg` — Grand Foyer interno con biglietteria, lounge bar e portali numerati `01`–`05`.

### `assets/02_piantina_topdown/` — Piantina Architettonica 5 Sale + Zoom (2 file)
- `03_piantina_multisala_5_sale_topdown.jpg` — **Master Blueprint 90° dall'alto** con esterno soleggiato, foyer, muri, porte e tutte le 5 sale distinte.
- `04_zoom_sala4_topdown.jpg` — **Zoom 90° dall'alto sulla Sala 4** (schermo a Ovest/sinistra, 6 file verticali rosso carminio, pannelli rossi con 3 faretti a Sud, porte acustiche verso il foyer a Est).

### `assets/03_interni_pov_360/` — Interni Sale & Visuale 360° dal Sedile (7 file)
- `05_sala_pov_centro_schermo.jpg` — POV prima persona da poltrona centrale verso schermo neutro.
- `05b_sala1_imax_pov_centro_curvo.jpg` — Variante POV centrale con schermo curvo (Sala 01 IMAX).
- `06_sala_pov_laterale_frontale.jpg` — POV prima persona da posto laterale anteriore.
- `06b_sala_pov_laterale_variante.jpg` — Variante POV laterale anteriore.
- `07_sala_vista_posteriore_proiettore_uscita.jpg` — Vista 180° guardando indietro verso cabina di proiezione e porte `USCITA` (in italiano).
- `07b_sala_vista_posteriore_proiettore_scale.jpg` — Variante vista 180° con gradinate e scale laterali illuminate.
- `08_sala_boutique_vip_dettaglio.jpg` — Interno Sala 03 VIP Boutique (poltrone doppie reclinabili pelle cognac + tavolini ottone con lampade calde).

### `assets/04_locandine_film/` — Key Art 16:9 (Cartellone + Texture Schermi 3D) (5 file)
- `09_sala4_action_arachne_skyline.jpg` — **Sala 4** · Action / Supereroi (*Arachne: Skyline*).
- `10_sala1_scifi_orizzonte_zero.jpg` — **Sala 1 IMAX** · Sci-Fi Epico (*Orizzonte Zero*).
- `11_sala2_thriller_ombra_sul_molo.jpg` — **Sala 2 Dolby Atmos** · Thriller Noir (*Ombra sul Molo*).
- `12_sala3_dramma_lisbona.jpg` — **Sala 3 VIP Boutique** · Dramma d'Autore (*L'Ultima Estate a Lisbona*).
- `13_sala5_animazione_volo_lanterna.jpg` — **Sala 5 Family Dome** · Animazione Family (*Il Volo della Lanterna*).

### `assets/05_concept_verifica/` — Reference Compositivi per l'Agente 3D (2 file)
- `14_concept_pov_proiezione_sala4.jpg` — Keyframe stella polare: POV sedile centrale Sala 4 con film proiettato sullo schermo e luce riflessa sulle poltrone.
- `ref_bacheca_5_locandine.jpg` — Bacheca composita di riferimento cromatico.

---

## Il sito

Si apre con un doppio clic su `index.html` (funziona anche senza server) e non carica nulla da internet.

Servono online solo `index.html`, `style.css`, la visita guidata (`guida.html`, `guida.css`, `guida.js`), `cinema-3d.bundle.js`, `assets-inline.js`, `dati-luce/` e `assets/web/`. Le altre cartelle di `assets/` sono gli originali di riferimento.

### Modificarlo

I sorgenti sono in `src/`. I file nella cartella principale vengono riscritti dalla compilazione: non vanno toccati a mano.

| Cosa cambia | File | Poi lancia |
|---|---|---|
| Film, orari, posti liberi, bar | `src/dati.js` | `npm run build` |
| Testi e stile | `src/index.html`, `src/main.js`, `src/style.css` | `npm run build` |
| Locandine e fotografie | `assets/01…04` | `npm run media`, poi `npm run build` |
| Prezzi | `src/layout.js` | `npm run build` |
| Forma delle sale, file di posti, luci | `src/layout.js` | `npm run bake` (circa 2 minuti), poi `npm run build` |

La prima volta: `npm install`.

### Messaggi alla pagina che lo ospita

Dentro un iframe, a ogni cambio di atto invia `{ source: 'cinema-guide', stage, hallId, film, seat }`, con `stage` tra `esterno`, `reception`, `pianta`, `sala`, `pov`, `conferma`.

Aggiungendo `?debug` all'indirizzo si ottiene `window.lumina` in console.
