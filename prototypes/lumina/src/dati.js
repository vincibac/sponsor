// Programmazione dimostrativa: un film per sala. `liberi` è il numero esatto di poltrone libere in ogni orario.
export const FILM = [
  { sala: 4, titolo: 'Arachne: Skyline', genere: 'Action', durata: '2h 11', img: 'arachne', file: '09_sala4_action_arachne_skyline', fuoco: .42,
    trama: 'Una città intera trattiene il fiato: sopra i tetti, qualcuno ha appena deciso di non scendere più.',
    orari: [['16:00', 34], ['18:45', 19], ['21:15', 27]] },
  { sala: 1, titolo: 'Orizzonte Zero', genere: 'Sci-Fi', durata: '2h 28', img: 'orizzonte', file: '10_sala1_scifi_orizzonte_zero', fuoco: .62,
    trama: 'L’ultimo segnale della spedizione arriva da un ghiacciaio che non compare su nessuna mappa.',
    orari: [['17:30', 62], ['20:45', 31]] },
  { sala: 2, titolo: 'Ombra sul Molo', genere: 'Thriller', durata: '1h 52', img: 'molo', file: '11_sala2_thriller_ombra_sul_molo', fuoco: .5,
    trama: 'Il faro si riaccende dopo vent’anni. Chi aspetta sulla banchina sa già il perché.',
    orari: [['18:15', 44], ['21:00', 52]] },
  { sala: 3, titolo: 'L’Ultima Estate a Lisbona', genere: 'Dramma', durata: '2h 04', img: 'lisbona', file: '12_sala3_dramma_lisbona', fuoco: .5,
    trama: 'Un balcone sull’Alfama, un biglietto di sola andata e tre settimane per cambiare idea.',
    orari: [['19:00', 22], ['21:30', 14]] },
  { sala: 5, titolo: 'Il Volo della Lanterna', genere: 'Animazione', durata: '1h 36', img: 'lanterna', file: '13_sala5_animazione_volo_lanterna', fuoco: .42,
    trama: 'Una capitana di dieci anni, una volpe dorata e un’isola che si sposta ogni notte.',
    orari: [['15:30', 38], ['17:45', 21], ['20:00', 33]] },
];
export const GENERI = ['Tutti', 'Action', 'Sci-Fi', 'Thriller', 'Dramma', 'Animazione'];
export const BAR = [
  { id: 'popcorn', nome: 'Popcorn artigianali', nota: 'Mais soffiato al momento, burro salato', prezzo: 6 },
  { id: 'drink', nome: 'Drink', nota: 'Bibita alla spina o acqua', prezzo: 4.5 },
  { id: 'coppia', nome: 'Menu Coppia', nota: 'Popcorn grande e due drink', prezzo: 16 },
];
export const filmDi = sala => FILM.find(f => f.sala === sala);
export const euro = n => n.toFixed(2).replace('.', ',') + ' €';
