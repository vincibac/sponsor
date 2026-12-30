export const ATMOSPHERES = {
  morning: {
    id: 'morning',
    label: 'Mattino',
    videoFilter: ' saturate(1.03) contrast(1.01) brightness(1.0)',
    overlayGradient: 'radial-gradient(circle at 65% 25%, rgba(255, 252, 240, 0.05), transparent 60%)'
  },
  golden: {
    id: 'golden',
    label: 'Ora dorata',
    videoFilter: 'sepia(0.22) saturate(1.22) contrast(1.04) brightness(0.98) hue-rotate(-6deg)',
    overlayGradient: 'linear-gradient(125deg, rgba(255, 176, 84, 0.20) 0%, rgba(180, 98, 40, 0.10) 55%, rgba(18, 30, 26, 0.22) 100%)'
  },
  blue: {
    id: 'blue',
    label: 'Ora blu',
    videoFilter: 'saturate(1.14) contrast(1.08) brightness(0.80) hue-rotate(14deg)',
    overlayGradient: 'linear-gradient(180deg, rgba(16, 46, 78, 0.34) 0%, rgba(14, 58, 68, 0.22) 55%, rgba(8, 22, 30, 0.42) 100%)'
  }
};

export const RITUAL_CATALOG = [
  {
    id: 'percorso-vasche',
    stationId: 'vasche',
    title: 'Percorso Termale delle Due Vasche',
    duration: 90,
    price: 55,
    subtitle: 'Idroterapia minerale a 36°C sotto il grande lucernario'
  },
  {
    id: 'sosta-lavanda',
    stationId: 'relax',
    title: 'Sosta Botanica & Infuso alla Lavanda',
    duration: 30,
    price: 25,
    subtitle: 'Chaise longue a bordo vasca tra spighe di lavanda e luce naturale'
  },
  {
    id: 'respiro-giardino',
    stationId: 'giardino',
    title: 'Camminata Sensoriale nel Giardino Segreto',
    duration: 35,
    price: 30,
    subtitle: 'Percorso su pietra viva tra ulivi, mirto e panca contemplativa'
  },
  {
    id: 'massaggio-botanico',
    stationId: 'suite',
    title: 'Massaggio Olistico nella Suite Botanica',
    duration: 50,
    price: 85,
    subtitle: 'Oli tiepidi spremuti a freddo in cabina di rovere cannettato'
  },
  {
    id: 'rituale-coppia',
    stationId: 'santuario',
    title: 'Rituale d’Ambra nel Santuario di Coppia',
    duration: 80,
    price: 165,
    subtitle: 'Trattamento sincronizzato per due con affaccio sulla corte verde'
  }
];

export const STATIONS = [
  {
    id: 'vasche',
    index: 0,
    indexLabel: '01',
    shortName: 'Sala d’Acqua',
    name: 'La Sala d’Acqua',
    kicker: 'INGRESSO TERMALE · VASCHE A SFIORO',
    subtitle: 'Due specchi d’acqua minerale a 36°C sotto il lucernario, tra palme e lavanda.',
    audioRoom: 'vasche',
    idleVideo: './videos/idle_01.mp4',
    poster: './assets/posters/poster_01.webp',
    tourTimeRange: [0, 6],
    mapPos: { x: 22, y: 72, angle: -15 },
    arrivalVector: 'forward',
    portals: [
      {
        id: 'p-01-to-02',
        kind: 'walk',
        targetId: 'relax',
        x: 34,
        y: 62,
        dir: 'forward',
        hint: 'Cammina a bordo vasca',
        label: 'Colonnato Relax & Lettini'
      },
      {
        id: 'p-01-to-03',
        kind: 'walk',
        targetId: 'giardino',
        x: 84,
        y: 50,
        dir: 'right',
        hint: 'Attraversa la vetrata',
        label: 'Il Giardino Segreto'
      },
      {
        id: 's-01-vasca',
        kind: 'spot',
        ritualId: 'percorso-vasche',
        x: 60,
        y: 74,
        label: 'Acqua Termale 36°C',
        detail: 'Acqua salsobromoiodica riscaldata con caustiche naturali e micro-correnti distensive.'
      }
    ]
  },
  {
    id: 'relax',
    index: 1,
    indexLabel: '02',
    shortName: 'Bordo Vasca',
    name: 'Colonnato Relax & Vasca',
    kicker: 'BORDO PISCINA · SOGLIA SUL GIARDINO',
    subtitle: 'I lettini anatomici costeggiano l’acqua limpida davanti alle grandi vetrate aperte.',
    audioRoom: 'vasche',
    idleVideo: './videos/idle_02.mp4',
    poster: './assets/posters/poster_02.webp',
    tourTimeRange: [12, 12],
    mapPos: { x: 34, y: 48, angle: 32 },
    arrivalVector: 'forward',
    portals: [
      {
        id: 'p-02-to-03',
        kind: 'walk',
        targetId: 'giardino',
        x: 78,
        y: 48,
        dir: 'right',
        hint: 'Varca la porta a vetri',
        label: 'Esci nel Giardino Segreto'
      },
      {
        id: 'p-02-to-01',
        kind: 'walk',
        targetId: 'vasche',
        x: 18,
        y: 68,
        dir: 'back',
        hint: 'Torna indietro',
        label: 'Ingresso Sala d’Acqua'
      },
      {
        id: 's-02-lavanda',
        kind: 'spot',
        ritualId: 'sosta-lavanda',
        x: 32,
        y: 58,
        label: 'Lettini & Infusi Botanici',
        detail: 'Sosta rigenerante su lino naturale con infuso caldo di lavanda e melissa.'
      }
    ]
  },
  {
    id: 'giardino',
    index: 2,
    indexLabel: '03',
    shortName: 'Giardino',
    name: 'Il Giardino Segreto',
    kicker: 'CORTE ESTERNA · SENTIERO DI PIETRA VIVA',
    subtitle: 'Lastre di pietra chiara, ulivi e graminacee conducono alla soglia delle suite.',
    audioRoom: 'giardino',
    idleVideo: './videos/idle_03.mp4',
    poster: './assets/posters/poster_03.webp',
    tourTimeRange: [18, 18],
    mapPos: { x: 54, y: 26, angle: 95 },
    arrivalVector: 'right',
    portals: [
      {
        id: 'p-03-to-04',
        kind: 'walk',
        targetId: 'suite',
        x: 16,
        y: 52,
        dir: 'left',
        hint: 'Apri la vetrata bronzata',
        label: 'Entra nella Suite Botanica'
      },
      {
        id: 'p-03-to-02',
        kind: 'walk',
        targetId: 'relax',
        x: 80,
        y: 68,
        dir: 'back',
        hint: 'Rientra alle vasche',
        label: 'Torna al Bordo Vasca'
      },
      {
        id: 's-03-panca',
        kind: 'spot',
        ritualId: 'respiro-giardino',
        x: 47,
        y: 56,
        label: 'Panca Contemplativa',
        detail: 'Angolo silenzioso immerso nel fruscio degli ulivi prima del massaggio in cabina.'
      }
    ]
  },
  {
    id: 'suite',
    index: 3,
    indexLabel: '04',
    shortName: 'Suite Botanica',
    name: 'Suite Botanica Massaggi',
    kicker: 'CABINA IN ROVERE CANNETTATO · LUCE CALDA',
    subtitle: 'Due lettini ergonomici avvolti dal profumo del legno e dalla vista sul verde.',
    audioRoom: 'suite',
    idleVideo: './videos/idle_04.mp4',
    poster: './assets/posters/poster_04.webp',
    tourTimeRange: [24, 24],
    mapPos: { x: 76, y: 48, angle: 155 },
    arrivalVector: 'left',
    portals: [
      {
        id: 'p-04-to-05',
        kind: 'walk',
        targetId: 'santuario',
        x: 50,
        y: 44,
        dir: 'forward',
        hint: 'Prosegui nella cabina interna',
        label: 'Santuario di Coppia'
      },
      {
        id: 'p-04-to-03',
        kind: 'walk',
        targetId: 'giardino',
        x: 83,
        y: 50,
        dir: 'right',
        hint: 'Esci sul sentiero',
        label: 'Torna nel Giardino'
      },
      {
        id: 's-04-lettini',
        kind: 'spot',
        ritualId: 'massaggio-botanico',
        x: 36,
        y: 64,
        label: 'Lettini Olistici Riscaldati',
        detail: 'Cotone grezzo termoregolato e diffusione lenta di oli essenziali di cedro e mandorla.'
      }
    ]
  },
  {
    id: 'santuario',
    index: 4,
    indexLabel: '05',
    shortName: 'Santuario Coppia',
    name: 'Santuario Rituali di Coppia',
    kicker: 'CUORE DELLA SPA · SIMMETRIA D’AMBRA',
    subtitle: 'Rovere massello, luce indiretta ambrata e quiete assoluta per rituali condivisi.',
    audioRoom: 'santuario',
    idleVideo: './videos/idle_05.mp4',
    poster: './assets/posters/poster_05.webp',
    tourTimeRange: [30, 36],
    mapPos: { x: 62, y: 78, angle: -120 },
    arrivalVector: 'forward',
    portals: [
      {
        id: 'p-05-to-01',
        kind: 'walk',
        targetId: 'vasche',
        x: 15,
        y: 52,
        dir: 'left',
        hint: 'Completa la passeggiata',
        label: 'Torna alla Sala d’Acqua'
      },
      {
        id: 'p-05-to-04',
        kind: 'walk',
        targetId: 'suite',
        x: 84,
        y: 50,
        dir: 'back',
        hint: 'Passo precedente',
        label: 'Suite Botanica'
      },
      {
        id: 's-05-coppia',
        kind: 'spot',
        ritualId: 'rituale-coppia',
        x: 50,
        y: 63,
        label: 'Rituale d’Ambra per Due',
        detail: 'Ottanta minuti di massaggio sincronizzato con pietre tiepide e respiro guidato.'
      }
    ]
  }
];

// Directed transition clips between adjacent stations along the 5-station architectural loop
export const WALK_TRANSITIONS = {
  'vasche->relax': { video: './videos/walk_01_02.mp4', vector: 'forward', label: 'Camminando lungo il bordo vasca…' },
  'relax->vasche': { video: './videos/walk_02_01.mp4', vector: 'back', label: 'Ritornando all’ingresso delle vasche…' },
  'relax->giardino': { video: './videos/walk_02_03.mp4', vector: 'right', label: 'Varcando la vetrata verso il giardino…' },
  'giardino->relax': { video: './videos/walk_03_02.mp4', vector: 'left', label: 'Rientrando nella sala delle vasche…' },
  'giardino->suite': { video: './videos/walk_03_04.mp4', vector: 'left', label: 'Entrando nella Suite Botanica…' },
  'suite->giardino': { video: './videos/walk_04_03.mp4', vector: 'right', label: 'Uscendo sul sentiero del giardino…' },
  'suite->santuario': { video: './videos/walk_04_05.mp4', vector: 'forward', label: 'Avanzando nel Santuario di Coppia…' },
  'santuario->suite': { video: './videos/walk_05_04.mp4', vector: 'back', label: 'Tornando nella Suite Botanica…' },
  'santuario->vasche': { video: './videos/walk_05_01.mp4', vector: 'left', label: 'Rientrando nella Sala d’Acqua…' },
  'vasche->santuario': { video: './videos/walk_01_05.mp4', vector: 'right', label: 'Attraversando la galleria verso il Santuario…' }
};

export const FULL_TOUR_VIDEO = './videos/tour_completo.mp4';
