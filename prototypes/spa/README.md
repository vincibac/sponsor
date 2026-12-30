# Æthera Spa · Il Percorso Completo in 3D

Avvio dalla cartella `piscina-prototipo`:
```bash
node server.cjs
```
Poi apri http://localhost:5173/piscina-prototipo/spa-3d/

## Ambienti collegati in un unico percorso 3D
1. **Ingresso (`#ingresso`)** — Soglia sulla Sala d'Acqua con doppio specchio termale sotto il lucernario.
2. **Vasche & Colonnato (`#vasche`)** — Acqua interattiva a 36°C, lettini in teak e porta-finestra aperta sul giardino.
3. **Grotta Blu (`#cascata`)** — Dietro la seconda rientranza a sinistra: idromassaggio tondo, cascata sulla roccia, finestra tonda sul cielo da cui entra il sole, LED blu lungo i bordi del soffitto.
4. **Il Giardino Segreto (`#giardino`)** — Corte mediterranea con lastre irregolari su ghiaia di fiume, ulivi, lavanda e panche in pietra e teak.
5. **Massaggi (`#massaggi`)** — Suite Botanica: un'unica sala con due lettini, per un ospite o per la coppia. Da qui un corridoio vetrato porta alla Galleria.
6. **Galleria dell'Acqua & Prenota (`#prenota`)** — Galleria di raccordo affacciata sul grande portale in travertino che chiude l'anello verso le vasche.

## Visita guidata
Due modi, si passa dall’uno all’altro con il comando in basso a destra:
- **Bottoni:** sospesi nelle stanze e agganciati ai luoghi veri (`SPOTS` in `main.js`), più il menu in alto e le frecce. Trascinando si guarda intorno.
- **Scorrimento:** solo rotellina, dito o frecce su/giù, senza bottoni. Ordine fisso: Ingresso, Vasche, Idromassaggio, Giardino, Massaggi, di nuovo Ingresso, in cerchio (`STAGES`). Esc per uscire.

## Architettura del codice
- `layout.js`: pianta metrica di tutte le stanze, varchi, sole, lampade, lanterne (`LANTERNE`) e globi del giardino (`GLOBI`) per Mattino, Tramonto e Sera.
- `models.js`: architettura, arredi con imbottiture cucite, teli piegati e arrotolati, rovere cannettato e vegetazione 3D.
- `materials.js`: texture procedurali GPU, illuminazione globale multi-stanza, imperfezioni (macchie, grana, bordo bagnato) e tessuti.
- `water.js`: simulazione onde, caustiche, increspature al tocco e riflessi.
- `grotta.js`: roccia, cascata, spruzzi, finestra tonda, LED e acqua dell'idromassaggio.
- `main.js`: percorso della camera (`way`), pannelli `CSS3D`, visita a bottoni, accumulo temporale e riflessi sui pavimenti.
- `ombre.js`: ombra di contatto, calcolata all'avvio: scurisce il pavimento sotto letti, vasi e arredi.
- `fronde.js`: il cursore tra le foglie. Una rete di molle sullo schermo piega i rami, li fa oscillare e in giardino stacca qualche fogliolina.
- `tools/build.mjs`: pubblica la spa nella vetrina (`node tools/build.mjs`, destinazione `progetto sponsor/prototypes/spa`). Va rilanciato dopo ogni modifica ai sorgenti.
- `tools/bake.mjs`: ricalcola i volumi di luce rimbalzata (`node tools/bake.mjs`, circa 16 minuti) in `data/*.luce`. Va rilanciato quando in `layout.js` cambiano muri, lampade, lanterne o colori dei materiali.

## Resa grafica
- **Luce:** un volume di 148 x 24 x 136 punti per ogni ora del giorno, compresso (circa 4 MB l'uno). All'avvio si scarica solo il Mattino, gli altri arrivano in sottofondo.
- **Ombre del sole:** penombra che si allarga con la distanza da ciò che la proietta (`ombraSole` in `materials.js`).
- **Nitidezza:** due livelli, uno in cammino e uno da fermi (`Q` in `main.js`), regolati da soli sulla velocità della scheda grafica.
- **Esposizione:** ogni stanza ha la sua (`day`, `night`, `con`, `sat` in `main.js`); da dentro, ciò che si vede fuori dalle vetrate è esposto a parte (`uOut`).
- **Controllo errori degli shader:** aprire la pagina con `?debug`.
