# ÆTHERA SPA — Passeggiata Video Immersiva 1080p

Esperienza web immersiva a singolo viewport (`100vw × 100svh`) basata su **video Full HD `1080p` (`30fps`)** generati con fotogrammi ponte **Nano Banana 3** e motore video a doppio buffer con movimento coreografato dell'interfaccia e audio spaziale generativo.

## Avvio locale

Dalla cartella `vetrina`:

```powershell
npm run dev
```

Oppure direttamente da `piscina-prototipo`:

```powershell
node server.cjs
```

Apri `http://127.0.0.1:5173/piscina-prototipo/` nel browser.

## Architettura video e navigazione

- **5 Tappe con Loop Ambientali 1080p senza stacchi (`videos/idle_01.mp4` … `idle_05.mp4`)**:
  - `01 · La Sala d'Acqua` (`frame home.png`): acqua naturale in movimento con caustiche e increspature, palme, lavanda e ulivo animati.
  - `02 · Bordo Vasca & Colonnato Relax` (generato con **Nano Banana 3**): vista ravvicinata sui lettini e sulla porta vetrata aperta sul giardino.
  - `03 · Il Giardino Segreto`: sentiero in pietra viva con rami d'ulivo, mirto e graminacee mosse dalla brezza.
  - `04 · Suite Botanica Massaggi`: rovere cannettato, lampada calda e foglie tropicali animate.
  - `05 · Santuario Rituali di Coppia`: cabina simmetrica d'ambra con vista corte.
- **10 Video di Camminata in Prima Persona (`walk_01_02.mp4` … `walk_05_01.mp4` + raccordi inversi)** con fotogrammi architettonici ponte generati da **Nano Banana 3** per attraversare soglie, vetrate e gallerie in continuità.
- **Film completo continuo (`videos/tour_completo.mp4`)** esplorabile tramite lo scrubber interattivo o in modalità **Passeggiata continua**.
- **Interfaccia spaziale coreografata**: titoli, portali direzionali e mini-planimetria SVG con cono visivo si muovono in sincronia con la direzione di camminata e il cursore.
