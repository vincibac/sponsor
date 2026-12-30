# BRIEF TECNICO PER AGENTE 3D — LUMINA MULTISALA INTERATTIVO (5 SALE)

> **Obiettivo**: Realizzare il sito web 3D interattivo del multisala **LUMINA** direttamente dentro `c:\Users\utente\Desktop\idee\vetrina\progetto sponsor\prototypes\lumina\` (destinato allo Slot 05 di `progetto sponsor`).
>
> **Regola d’oro**: **OGNI SINGOLA SALA (tutte e 5: Sala 01, Sala 02, Sala 03, Sala 04, Sala 05) deve avere la propria animazione di zoom, la propria geometria reale fedele alla piantina, ogni singola poltrona selezionabile con il cursore, l’anteprima 3D in prima persona (POV) da quel preciso sedile con rotazione 360° e la locandina del film proiettata sullo schermo.**

---

## 1. Asset di Riferimento Disponibili (Obbligatorio consultarli tutti)

Tutte le 18 immagini demo in alta qualità sono organizzate per categoria dentro `./assets/`:

| Cartella | File | Ruolo per l'Agente 3D |
| :--- | :--- | :--- |
| `01_presentazione/` | `01_cinema_esterno_hero.jpg` | Facciata esterna LUMINA al tramonto (Atto 1) |
| `01_presentazione/` | `02_cinema_foyer_interno.jpg` | Grand Foyer / Reception con banco in noce/ottone e portali `01`–`05` (Atto 2) |
| `02_piantina_topdown/` | `03_piantina_multisala_5_sale_topdown.jpg` | **MASTER BLUEPRINT 3D**: pianta esatta dell’intero multisala con esterno soleggiato, foyer, muri, porte e 5 sale (Atto 3) |
| `02_piantina_topdown/` | `04_zoom_sala4_topdown.jpg` | Dettaglio ortogonale dall’alto della Sala 4: passo file, poltrone, luci gradini, porte verso il corridoio (Atto 4) |
| `03_interni_pov_360/` | `05_sala_pov_centro_schermo.jpg` | POV prima persona posto centrale (schermo piano, pareti noce/antracite, strip LED ambra) |
| `03_interni_pov_360/` | `05b_sala1_imax_pov_centro_curvo.jpg` | POV prima persona Sala 01 IMAX (schermo gigante curvo + gradino frontale) |
| `03_interni_pov_360/` | `06_sala_pov_laterale_frontale.jpg` | POV prima persona posto laterale vicino allo schermo (prospettiva angolata reale) |
| `03_interni_pov_360/` | `06b_sala_pov_laterale_variante.jpg` | Seconda reference prospettiva laterale |
| `03_interni_pov_360/` | `07_sala_vista_posteriore_proiettore_uscita.jpg` | **Reference 180° (guardandosi indietro)**: cabina di proiezione con fascio volumetrico, gradinate, porte `USCITA` |
| `03_interni_pov_360/` | `07b_sala_vista_posteriore_proiettore_scale.jpg` | Reference 180° scale laterali illuminate e applique ambra |
| `03_interni_pov_360/` | `08_sala_boutique_vip_dettaglio.jpg` | **Reference Sala 03 VIP**: poltrone doppie reclinabili pelle cognac + tavolini noce/ottone con lampade accese |
| `04_locandine_film/` | `09_sala4_action_arachne_skyline.jpg` | **Texture Schermo + Card** — Sala 04 · Action/Supereroi (*Arachne: Skyline*) |
| `04_locandine_film/` | `10_sala1_scifi_orizzonte_zero.jpg` | **Texture Schermo + Card** — Sala 01 · Sci-Fi IMAX (*Orizzonte Zero*) |
| `04_locandine_film/` | `11_sala2_thriller_ombra_sul_molo.jpg` | **Texture Schermo + Card** — Sala 02 · Thriller Noir (*Ombra sul Molo*) |
| `04_locandine_film/` | `12_sala3_dramma_lisbona.jpg` | **Texture Schermo + Card** — Sala 03 · Dramma VIP (*L'Ultima Estate a Lisbona*) |
| `04_locandine_film/` | `13_sala5_animazione_volo_lanterna.jpg` | **Texture Schermo + Card** — Sala 05 · Animazione (*Il Volo della Lanterna*) |
| `05_concept_verifica/` | `14_concept_pov_proiezione_sala4.jpg` | **Keyframe Stella Polare**: calibrazione esatta del bagliore del film proiettato sulle poltrone e sulle pareti laterali |

---

## 2. Regia Completa dell'Esperienza (6 Atti Sequenziali)

L'interfaccia deve guidare il cliente attraverso **6 stati fluidi e reversibili**, con una macchina a stati della camera 3D senza stacchi bruschi.

```text
[ATTO 1: ESTERNO HERO]
        │  Click "Entra nella Reception"
        ▼
[ATTO 2: RECEPTION / FOYER] ──► Scelta Genere / Film / Orario (es. Action → Arachne: Skyline · Sala 4 · 16:00)
        │  Click "Esplora le sale dall'alto" / "Vedi posti in Sala X"
        ▼
[ATTO 3: SOLLEVAMENTO IN ALTO — PIANTINA 3D 5 SALE] ──► Vista aerea completa con etichette Film + Orario + Posti su TUTTE e 5 le sale
        │  Click su una qualsiasi delle 5 sale (Sala 01 / 02 / 03 / 04 / 05)
        ▼
[ATTO 4: ZOOM DALL'ALTO SULLA SALA SCELTA] ──► Inquadratura top-down dedicata su quella sala; cursore evidenzia ogni singola poltrona
        │  Click su una singola poltrona libera (es. Fila D · Posto 06)
        ▼
[ATTO 5: DISCESA POV SUL SEDILE + ROTAZIONE 360°] ──► Seduto esattamente su quel posto, film proiettato sullo schermo, mouse/touch per girarsi 360°
        │
        ├──► Click "← Cambia posto" ──► Risale dolcemente ad ATTO 4 (stessa sala) per testare altre poltrone
        └──► Click "✓ Conferma questo posto" ──► ATTO 6: Riepilogo / Multi-posto / Biglietto digitale LUMINA con QR
```

### Dettaglio Atto per Atto

#### ATTO 1 — Vista Esterna del Cinema & Introduzione
- **Visuale**: Apertura a pieno schermo sull’esterno architettonico del multisala **LUMINA** al tramonto (`01_cinema_esterno_hero.jpg` con lieve parallasse/movimento atmosferico, oppure facciata 3D coerente).
- **Contenuto editoriale**:
  - Marchio `LUMINA · MULTISALA ESPERIENZIALE`.
  - Titolo evocativo e **2 brevi paragrafi di introduzione** che presentano l'architettura, le 5 sale acustiche (IMAX, Dolby Atmos, Boutique VIP, 4K Laser, Family) e il sistema interattivo di scelta del posto con anteprima reale.
  - Bottone principale evidente: **`Accedi alla Reception →`** (più scorciatoia secondaria `Esplora la pianta 5 sale`).

#### ATTO 2 — Ingresso nella Reception / Grand Foyer (Scelta Genere, Film & Sala)
- **Transizione**: Ingresso morbido verso il Grand Foyer (`02_cinema_foyer_interno.jpg` come scenografia atmosferica o interno foyer 3D illuminato dal sole obliquo delle vetrate, con banco noce/ottone e portali `01`–`05` sullo sfondo).
- **Interfaccia Reception**:
  - Barra filtri per **Genere**: `Tutti` · `Action` · `Sci-Fi` · `Thriller` · `Dramma` · `Animazione`.
  - Griglia/Carosello delle **5 schede film** con locandina `16:9` ad alta qualità, genere, durata, badge tecnologico della sala e **orari cliccabili**.
  - **Esempio interazione**: il cliente clicca `Action` → compare **Arachne: Skyline** con badge **`SALA 04 · 4K LASER`** e gli orari **`16:00` · `18:45` · `21:15`**.
  - Selezionando film + orario appare la card di invito:
    > *"Arachne: Skyline è in programmazione in **Sala 04** alle **16:00** (34 posti disponibili). Vuoi sollevarti sulla pianta del multisala e vedere i posti rimasti?"*
  - Pulsante primario: **`Sollevati sulle 5 Sale ↑`** (e pulsante diretto opzionale **`Vai subito in Sala 04 →`**).

#### ATTO 3 — Sollevamento in Alto: Piantina Architettonica 3D delle 5 Sale
- **Animazione Camera**: Movimento verticale cinematografico che **si solleva in alto** fino alla vista ortogonale/leggermente prospettica dall’alto dell’intero complesso multisala 3D (fedele al 100% a `03_piantina_multisala_5_sale_topdown.jpg`).
- **Cosa deve essere visibile in 3D**:
  - **Esterno soleggiato** sul lato Sud (piazzale in pietra chiara, alberi/ulivi lungo il perimetro, **luce solare calda da Sud-Ovest** che entra obliqua attraverso la grande vetrata e proietta ombre architettoniche nette sul pavimento del Foyer!).
  - **Muri perimetrali e tramezzi spessi** tagliati in modo pulito (tetto rimosso), **porte acustiche** visibili verso ogni sala, corridoi di distribuzione, banco reception a sinistra e bar curvo a destra nel Foyer.
  - **Tutte e 5 le sale** visibili contemporaneamente dall’alto, ognuna con il proprio colore di poltrone, orientamento schermo, luce soffusa dello schermo acceso e segnapasso LED ambra lungo le gradinate.
- **Overlay Spaziale sulle 5 Sale**:
  - Sopra ogni sala galleggia un badge pulito e cliccabile che indica:
    - `SALA 01 · IMAX` — *Orizzonte Zero* (`17:30 · 20:45`) · `62/80 liberi`
    - `SALA 02 · ATMOS` — *Ombra sul Molo* (`18:15 · 21:00`) · `44/64 liberi`
    - `SALA 03 · VIP` — *L'Ultima Estate a Lisbona* (`19:00 · 21:30`) · `22/32 liberi`
    - `SALA 04 · 4K LASER` — *Arachne: Skyline* (`16:00 · 18:45 · 21:15`) · `34/48 liberi`
    - `SALA 05 · FAMILY` — *Il Volo della Lanterna* (`15:30 · 17:45 · 20:00`) · `38/48 liberi`
  - La sala corrispondente al film scelto in Reception pulsa delicatamente con bordo oro/ambra (`Consigliata per il tuo film`), ma **tutte e 5 le sale sono cliccabili e pienamente esplorabili**!
  - Passando col mouse su una sala dall’alto, il volume della sala si illumina dolcemente e mostra un’anteprima mini-locandina del film proiettato in quella sala.

#### ATTO 4 — Zoom dall'Alto nella Sala Specifica (Individuale per Tutte e 5 le Sale)
- **Animazione Camera**: Cliccando su una qualsiasi delle 5 sale, la camera esegue uno **zoom fluido e centrato, sempre dall’alto** (`top-down` ruotato/inquadrato in modo che la sala riempia in modo leggibile il viewport, replicando l'estetica di `04_zoom_sala4_topdown.jpg`).
  - *Nota orientamento*: ogni sala mantiene la sua posizione reale nel multisala (l'edificio intorno sfuma/si scurisce leggermente per focalizzare l'attenzione sulla sala scelta, oppure la camera ruota con eleganza allineando lo schermo in modo comodo da leggere!).
- **Selezione con il Cursore su Ogni Singola Poltrona**:
  - **Ogni singolo sedile della sala** è un oggetto 3D indipendente (o istanziato con `instanceId` raycastabile!) con 4 stati visivi chiarissimi:
    1. **Libero**: colore velluto/pelle originale della sala (bordeaux / blu notte / cognac / carminio / petrolio).
    2. **Hover (Cursore sopra)**: il sedile si illumina con rim-glow dorato, leggero micro-sollevamento e **tooltip flottante** (`Sala 04 · Fila C · Posto 05 · Libero · €10,50` + indicazione qualità visuale es. `Visuale Centrale Ottimale`).
    3. **Occupato**: grigio scuro antracite spento / non selezionabile (con legenda chiara).
    4. **Confermato / Nel Carrello**: oro luminoso / verde smeraldo con segno di spunta.
  - **Barra superiore contestuale**: nome sala, titolo film, switch rapido dell'orario (cambiando orario cambia anche la mappa dei posti occupati/liberi in modo realistico!), legenda stati e bottone **`← Tutte le 5 sale`**.
  - Un click su qualsiasi sedile libero lancia immediatamente la discesa in **ATTO 5**.

#### ATTO 5 — Anteprima Interattiva POV dal Sedile Selezionato (con Rotazione 360° e Film sullo Schermo)
- **Animazione Camera**: Transizione cinematografica fluida (circa `1.1s` con easing cubico): la camera scende dalla vista aerea, ruota verso lo schermo della sala e si posiziona **esattamente sopra il sedile cliccato** all’altezza reale degli occhi di uno spettatore seduto (`eyeHeight ≈ +1.05m` rispetto alla base della poltrona).
  - La chiusura del soffitto della sala si abbassa/riappare dolcemente durante la discesa, così una volta seduto il cliente si trova **dentro una vera sala chiusa, buia, realistica e fotorealistica**!
- **Cosa vede il cliente dal sedile scelto**:
  1. **Prospettiva fisicamente esatta di quel sedile**:
     - Sedile in **Fila A laterale** → schermo enorme, vicino, molto angolato lateralmente e verso l’alto.
     - Sedile in **Fila centrale (Sweet Spot)** → schermo centrato, distanza ideale, schienali delle file anteriori che digradano verso il basso.
     - Sedile in **Ultima fila** → visione panoramica dell'intera gradinata sotto di sé.
  2. **Proiezione Reale del Film sullo Schermo 3D**:
     - Lo schermo della sala mostra la **locandina / key-art 16:9 ad alta risoluzione** del film in proiezione in quella sala (`04_locandine_film/*.jpg`), con shader emissivo cinematografico realistico (leggero sfarfallio/respiro di proiezione impercettibile e vignettatura).
     - **Rimbalzo di luce reale (Screen Bounce Light)**: una `RectAreaLight` o coppia di luci morbide colorate con la tinta dominante della locandina illumina realisticamente gli schienali delle poltrone davanti e le pareti acustiche laterali (riferimento: `14_concept_pov_proiezione_sala4.jpg`).
  3. **Possibilità di Girarsi a 360° (Look-Around Interattivo)**:
     - Trascinando con mouse o touch (oppure con pulsanti rapidi *Guarda lo schermo* / *Guardati intorno* / *Guarda il proiettore*), la testa della camera ruota liberamente (`yaw` ±180°, `pitch` -25° / +45°).
     - Voltandosi indietro a 180° lo spettatore vede:
       - le **gradinate di poltrone** che salgono dietro di sé,
       - le **pareti laterali in legno scanalato e pannelli acustici** con strip LED verticali ambra,
       - le **doppie porte acustiche** con la targhetta discreta **`USCITA`**,
       - la **finestrella della cabina di proiezione** in alto sul muro posteriore da cui parte un **fascio di luce volumetrico (cone shader)** diretto verso lo schermo (`07_sala_vista_posteriore_proiettore_uscita.jpg`).
  4. **Differenziazione fedele per ciascuna delle 5 sale**:
     - **Sala 01 IMAX**: schermo gigante **curvo**, gradino/palco nero, poltrone velluto **bordeaux scuro**, 5–7 file curve.
     - **Sala 02 Dolby Atmos**: schermo leggermente curvo, poltrone velluto **blu notte**, pannelli acustici laterali blu profondo con punti luce caldi.
     - **Sala 03 VIP Boutique**: poltrone **pelle cognac doppie (Love Seats)**, **tavolini laterali in noce/ottone con micro-lampada calda accesa**, pareti in legno caldo scanalato (`08_sala_boutique_vip_dettaglio.jpg`).
     - **Sala 04 4K Action**: poltrone velluto **rosso carminio**, pannelli acustici laterali rossi con faretti caldi, porta d'uscita con targhetta **`HALL 4`**.
     - **Sala 05 Family**: poltrone velluto **verde petrolio**, dettagli caldi e luce segnapasso accogliente.

#### ATTO 6 — Conferma del Posto o Cambio Poltrona (+ Biglietto Finale)
- **HUD Minimale sovrapposta in basso durante l’anteprima POV** (che non copre mai lo schermo!):
  - Badge a sinistra: `SALA 04 · FILA C · POSTO 05` · Indicatore qualità visuale (es. `Angolo 4° · Visuale Ottimale`) · Prezzo (`€10,50`).
  - Indicazione discreta: `Trascina per guardarti intorno (360°)` + tasto `Centra schermo`.
  - **Due bottoni decisionali chiari**:
    1. **`← Prova un altro posto`** → risale fluidamente ad **ATTO 4** (zoom dall'alto sulla stessa sala) per cliccare una nuova poltrona.
    2. **`✓ Conferma questo posto`** → fissa il sedile scelto come confermato e apre il pannello finale di chiusura:
       - Possibilità di **aggiungere un altro posto** (torna ad Atto 4 mantenendo il primo posto bloccato in oro!) oppure **completare la prenotazione**.
       - Aggiunta rapida facoltativa di **Combo Bar** (Popcorn artigianali, Drink, Menu Coppia).
       - Generazione del **Biglietto Digitale LUMINA** (con titolo film, locandina, Sala, Fila/Posti, Orario, QR dimostrativo e nota "Prenotazione simulata locale").

---

## 3. Tabella Architettonica Esatta delle 5 Sale (Estratta da `03_piantina_multisala_5_sale_topdown.jpg`)

Usa questo sistema di coordinate metriche (unità = metri, `X` da Ovest `-` a Est `+`, `Z` da Nord `-` a Sud `+`, `Y` verso l’alto):

- **Ingombro edificio**: `X ∈ [-26, +26]` (52m larghezza), `Z ∈ [-16, +14]` (30m profondità), altezza muri tagliati in vista top-down `H = 5.5m` (in POV chiuso `H = 7.2m`).
- **Piazzale Esterno Soleggiato**: `Z ∈ [+14, +24]`, pietra chiara travertino, 4 ulivi in fioriere, sole direzionale basso da Sud-Ovest `dir = (-0.62, 0.42, 0.66)` che attraversa la vetrata centrale (`X ∈ [-7.5, +7.5], Z = +14`) e proietta strisce di luce calda diagonale sul pavimento del Foyer!
- **Grand Foyer Centrale**: `X ∈ [-8.5, +8.5]`, `Z ∈ [+3, +14]` + corridoi laterali verso le 5 sale; banco biglietteria curvo a Ovest (`X ≈ -5.5`), Lounge Bar a ferro di cavallo a Est (`X ≈ +4.5`).

| Sala | Box 3D `(X_min..X_max, Z_min..Z_max)` | Lato Schermo | Tipo Schermo | Geometria File × Sedili | Colore Poltrone & Accenti | Film Associato (Texture) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **SALA 01 · IMAX** | `X: [-8.5, +8.5]`, `Z: [-15, -1]` | **Nord (`Z = -14.2`)** | Curvo gigante (`13.5m × 5.6m`) | **6 file curve** × 14 sedili = **84 posti** | Velluto bordeaux `#5a1422`, pareti bordeaux/noce | `10_sala1_scifi_orizzonte_zero.jpg` (*Orizzonte Zero* · Sci-Fi) |
| **SALA 02 · ATMOS** | `X: [-25, -10.5]`, `Z: [-15, -2.5]` | **Nord (`Z = -14.2`)** | Leggermente curvo (`11.2m × 4.7m`) | **7 file** × 10 sedili = **70 posti** | Velluto blu notte `#13233d`, pannelli blu + faretti oro | `11_sala2_thriller_ombra_sul_molo.jpg` (*Ombra sul Molo* · Thriller) |
| **SALA 03 · VIP** | `X: [+10.5, +25]`, `Z: [-15, -2.5]` | **Nord (`Z = -14.2`)** | Curvo raffinato (`10.8m × 4.5m`) | **4 file** × 4 Love Seats doppie = **32 posti** (16 coppie + tavolini) | Pelle cognac `#9c5628`, tavolini noce/ottone + micro-lampade calde | `12_sala3_dramma_lisbona.jpg` (*L'Ultima Estate a Lisbona* · Dramma) |
| **SALA 04 · 4K LASER** | `X: [-25, -11]`, `Z: [+1.5, +13]` | **Ovest (`X = -24.2`)** | Piano ultra-nitido (`9.4m × 4.1m`) | **6 file** (orientate verso Ovest) × 8 sedili = **48 posti** | Velluto rosso carminio `#8f1927`, pannelli rossi parete Sud + 3 faretti | `09_sala4_action_arachne_skyline.jpg` (*Arachne: Skyline* · Action) |
| **SALA 05 · FAMILY** | `X: [+11, +25]`, `Z: [+1.5, +13]` | **Est (`X = +24.2`)** | Piano nitido (`9.4m × 4.1m`) | **6 file** (orientate verso Est) × 8 sedili = **48 posti** | Velluto verde petrolio `#1b5e63`, pannelli petrolio parete Sud + 3 faretti | `13_sala5_animazione_volo_lanterna.jpg` (*Il Volo della Lanterna* · Animazione) |

> **Nota fondamentale sull’orientamento**:
> - Sale **01, 02, 03** guardano verso **Nord (`-Z`)**; la cabina proiezione è a **Sud (`+Z`)**.
> - Sala **04** guarda verso **Ovest (`-X`)**; la cabina proiezione e le doppie porte d’ingresso sono a **Est (`+X`, lato foyer)**.
> - Sala **05** guarda verso **Est (`+X`)**; la cabina proiezione e le doppie porte d’ingresso sono a **Ovest (`-X`, lato foyer)**.
> L'algoritmo di posizionamento camera POV e di rotazione 360° deve calcolare automaticamente `forward` verso lo schermo della sala attiva, così **tutte e 5 le sale funzionano con lo stesso motore senza eccezioni!**

---

## 4. Vincoli Tecnici Obbligatori (Lezione appresa da Æthera Spa)

1. **Funzionamento garantito al 100% sia su `file://` sia su `http://`**:
   - **NON** usare `<script type="module">` o `<script type="importmap">` nell’`index.html` finale distribuibile: Chrome/Edge bloccano ES modules e `fetch()` via `file://`!
   - Sviluppare pure in moduli puliti dentro `src/`, ma prevedere uno script di build `esbuild` che compila tutto in un singolo **`cinema-3d.bundle.js` (formato IIFE classico)** caricato con `<script defer src="cinema-3d.bundle.js"></script>`.
   - **Caricamento immagini/texture compatibile `file://`**:
     - Le texture WebGL caricate via `THREE.TextureLoader` su `file://` possono generare *tainted canvas / CORS error* in Chrome/Edge!
     - **Soluzione collaudata**: generare un file **`assets-inline.js`** (o `posters.data.js`) che esporta le immagini ottimizzate in WebP base64 su `window.__CINEMA_ASSETS` (caricato via `<script>` classico) oppure `new Image()` da data-URL → `THREE.Texture` zero-CORS su qualsiasi browser, sia `file://` sia `http://`!
2. **Performance fluide (60 fps anche su portatili senza GPU dedicata)**:
   - Usare `THREE.InstancedMesh` per le poltrone (o geometry condivise leggere ma ben sagomate: seduta, schienale ergonomico, braccioli con portabicchiere, base).
   - Luci mirate e performanti: 1 `DirectionalLight` con ombre per il sole esterno/top-down + luci locali attivate solo nella sala corrente durante il POV (per non calcolare 5 sale illuminate insieme quando sei dentro una sola).
   - Controllo `devicePixelRatio` limitato a `Math.min(window.devicePixelRatio, 2)`.
3. **Bridge per la futura Visita Guidata della Vetrina (`progetto sponsor`)**:
   - Ogni volta che cambia lo stato (`atto`: `'esterno' | 'reception' | 'pianta' | 'sala' | 'pov' | 'conferma'`, più `salaId`, `filmTitle`, `seatLabel`), inviare un messaggio pulito:
     ```js
     if (window.parent !== window) {
       window.parent.postMessage({
         source: 'cinema-guide',
         stage: currentStage,
         hallId: activeHall?.id || null,
         film: activeFilm?.title || null,
         seat: activeSeat?.label || null
       }, '*');
     }
     ```
   - Così la colonna guida laterale di `progetto sponsor` si aggiornerà dal vivo spiegando al cliente esattamente cosa sta facendo!

---

## 5. Checklist di Accettazione (Verifica prima della consegna)

Prima di considerare completato il prototipo 3D, verificare tutti questi punti:

- [ ] **Atto 1**: Vista esterna `LUMINA` con paragrafi introduttivi e pulsante ingresso funzionante.
- [ ] **Atto 2**: Reception con filtro per **Genere**, visualizzazione locandine reali, scelta film + orario e messaggio *"Film X disponibile in Sala Y alle ore ZZ:ZZ"*.
- [ ] **Atto 3**: Sollevamento camera fluido verso la **piantina 3D dall’alto** con esterno soleggiato, foyer, muri, porte e **tutte e 5 le sale** etichettate con film, orario e posti liberi.
- [ ] **Atto 4**: Click su **OGNI sala (01, 02, 03, 04, 05)** esegue uno **zoom dedicato dall’alto** su quella sala specifica; tutte le poltrone rispondono al passaggio del cursore con tooltip preciso (Fila, Posto, Stato, Prezzo).
- [ ] **Atto 5**: Click su **OGNI singola poltrona libera** in **OGNI sala** scende in POV seduto esattamente su quel posto, mostra la **locandina del film proiettata sullo schermo** con luce riflessa realistica, differenzia l'aspetto delle 5 sale (inclusa Sala 3 VIP cognac con lampade e Sala 1 IMAX curva), e permette di **girarsi a 360°** vedendo pareti, gradinate, porte `USCITA` e fascio del proiettore.
- [ ] **Atto 6**: Pulsanti **`Prova un altro posto`** (torna ad Atto 4) e **`Conferma questo posto`** (genera riepilogo + biglietto digitale LUMINA con QR dimostrativo).
- [ ] **Test `file://`**: Apertura diretta di `index.html` da disco locale su Chrome/Edge **senza server HTTP** e con zero errori in console.
