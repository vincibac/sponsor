# Vetrina dei prototipi

Apri `index.html` per il portale principale.

## Struttura delle cartelle

- `index.html`: portale principale della vetrina.
- `css/guida-base.css`: stile condiviso delle visite guidate dei prototipi.
- `js/`: logica del portale (`main.js`, `PortalEngine.js`, `ProductRepository.js`, `UIFactory.js`) e helper condiviso schermo intero (`guida-schermo.js`).
- `prototypes/`: ogni prototipo di sito vive nella propria cartella autonoma con `index.html`, stili, script, risorse ed eventuale visita guidata (`guida.html`):
  - `prototypes/wine/`: Cantina Vespera (sito + `guida.html`, `guida.css`, `guida.js`, `wine-admin.js`).
  - `prototypes/barberia/`: Forbici & Pettini (sito cliente `index.html`, vista admin `staff.html` + `guida.html`, `guida.js`).
  - `prototypes/spa/`: Æthera Spa (passeggiata video immersiva 1080p + `guida.html`, `guida.css`, `guida.js`).
  - `prototypes/lumina/`: LUMINA Multisala, biglietteria di un cinema in 3D (sito + `guida.html`, `guida.css`, `guida.js`; sorgenti in `src/`, istruzioni nel suo `README.md`).
  - `prototypes/firma/`: macchina da caffè FIRMA, animazione a fotogrammi.
  - `prototypes/aikon/`: orologio Aikon, animazione a fotogrammi.
  - `prototypes/milkshake/`: landing page Fruit Protein con animazioni video.
  - `prototypes/placeholder.html`: anteprima usata dalle voci del portale ancora senza progetto.

Gli archivi originali sono in `source-archives/` dentro il progetto corrispondente e non vengono caricati dal sito.
