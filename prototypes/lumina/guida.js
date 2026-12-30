(() => {
  document.querySelectorAll('.tour .story').forEach(story => {
    const nodes = [...story.children].filter(node =>
      (node.matches('p') && !node.classList.contains('eyebrow')) || node.matches('details'));
    const live = story.querySelector('.live-card');
    const pages = document.createElement('div');
    pages.className = 'guide-pages';
    for (let index = 0; index < nodes.length; index += 2) {
      const page = document.createElement('div');
      page.className = 'guide-page';
      page.hidden = index !== 0;
      page.append(...nodes.slice(index, index + 2));
      pages.append(page);
    }
    story.insertBefore(pages, live);
    const nav = document.createElement('div');
    nav.className = 'guide-page-nav';
    const prev = document.createElement('button');
    const next = document.createElement('button');
    const count = document.createElement('span');
    prev.type = next.type = 'button';
    prev.textContent = '← Precedente';
    next.textContent = 'Continua →';
    let index = 0;
    const update = () => {
      [...pages.children].forEach((page, i) => { page.hidden = i !== index; });
      prev.disabled = index === 0;
      next.disabled = index === pages.children.length - 1;
      count.textContent = `${index + 1} / ${pages.children.length}`;
    };
    prev.addEventListener('click', () => { index--; update(); });
    next.addEventListener('click', () => { index++; update(); });
    nav.append(prev, count, next);
    story.insertBefore(nav, live);
    update();
  });

  const halls = { 1: 'Sala 01 IMAX', 2: 'Sala 02 Atmos', 3: 'Sala 03 VIP', 4: 'Sala 04 4K Laser', 5: 'Sala 05 Family' };
  const stages = {
    esterno: () => ['01 · Esterno', 'La facciata del multisala al tramonto. Entra dalla Reception, oppure vai subito alla pianta delle cinque sale.'],
    reception: ({ film }) => ['02 · Reception', film
      ? `Hai scelto ${film}. Sollevati sulle 5 sale per vedere dove si trova, o vai subito nella sua sala.`
      : 'Filtra i film per genere e scegli un orario: sotto ogni orario vedi quanti posti restano.'],
    pianta: ({ film }) => ['03 · Le 5 sale dall’alto', film
      ? `La sala di ${film} è evidenziata, ma puoi entrare in tutte.`
      : 'Il cinema senza tetto. Passa sopra una sala per vedere il film, clicca per entrare.'],
    sala: ({ hallId, film }) => [`04 · ${halls[hallId]}`, `In programma ${film}. Le poltrone colorate sono libere, quelle scure occupate. Clicca una poltrona libera per sederti.`],
    pov: ({ hallId, seat }) => [`05 · ${seat}`, `Questo è lo schermo visto dal tuo posto in ${halls[hallId]}. Trascina per guardarti intorno, poi conferma o prova un altro posto.`],
    conferma: ({ film }) => ['06 · Conferma e biglietto', `Il riepilogo per ${film}: aggiungi altri posti o qualcosa dal bar, poi completa per ricevere il biglietto con il QR dimostrativo.`]
  };

  const clientFrame = document.getElementById('client-frame');
  const actionTitle = document.getElementById('lumina-action-title');
  const actionText = document.getElementById('lumina-action-text');
  function updateLive(data) {
    const [title, text] = stages[data.stage](data);
    if (actionTitle.textContent === title && actionText.textContent === text) return;
    actionTitle.textContent = title;
    actionText.textContent = text;
    const card = actionTitle.closest('.live-card');
    card.classList.remove('is-changing');
    void card.offsetWidth;
    card.classList.add('is-changing');
  }
  updateLive({ stage: 'esterno' });

  document.querySelector('[data-reload="client"]').addEventListener('click', () => {
    clientFrame.src = clientFrame.src;
    updateLive({ stage: 'esterno' });
  });

  window.addEventListener('message', event => {
    if (event.source !== clientFrame.contentWindow || event.data?.source !== 'cinema-guide') return;
    if (Object.hasOwn(stages, event.data.stage)) updateLive(event.data);
  });

  document.getElementById('guide-back').addEventListener('click', event => {
    if (window.parent === window) return;
    event.preventDefault();
    window.parent.postMessage({ source: 'barber-tour', action: 'close' }, '*');
  });
})();
