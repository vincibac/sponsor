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

  const stations = {
    ingresso: ['01 · Ingresso Termale', 'Soglia sulla Sala d’Acqua con doppio specchio termale a 36°C sotto il lucernario. Clicca i varchi nello spazio, usa il menu in alto o passa alla visita scorrendo.'],
    vasche: ['02 · Vasche & Colonnato', 'Acqua interattiva a 36°C che si increspa al passaggio del cursore, lettini in teak lungo la parete e porta-finestra aperta sul giardino.'],
    cascata: ['03 · Grotta Blu', 'Idromassaggio a 37°C con cascata dalla roccia, finestra tonda aperta sul cielo e luci blu lungo i bordi del soffitto.'],
    giardino: ['04 · Il Giardino Segreto', 'Corte mediterranea con lastre di pietra chiara su ghiaia di fiume, ulivi, lavanda e panche in pietra e teak. Prova a cambiare l’ora del giorno.'],
    massaggi: ['05 · Suite Botanica Massaggi', 'Cabina in rovere e lino con due lettini affiancati, affacciata sul verde del giardino per trattamenti singoli o di coppia.'],
    prenota: ['06 · Galleria dell’Acqua & Prenota', 'Galleria finale affacciata sul portale in travertino con riepilogo del rituale scelto e richiesta di disponibilità dimostrativa.']
  };

  const clientFrame = document.getElementById('client-frame');
  function updateLive(key) {
    const item = stations[key] || stations.ingresso;
    document.getElementById('spa-action-title').textContent = item[0];
    document.getElementById('spa-action-text').textContent = item[1];
    const card = document.getElementById('spa-action-title').closest('.live-card');
    card.classList.remove('is-changing');
    void card.offsetWidth;
    card.classList.add('is-changing');
  }

  document.querySelector('[data-reload="client"]').addEventListener('click', () => {
    clientFrame.src = clientFrame.src;
    updateLive('ingresso');
  });

  window.addEventListener('message', event => {
    if (event.source !== clientFrame.contentWindow || event.data?.source !== 'spa-guide') return;
    if (event.data.station && stations[event.data.station]) updateLive(event.data.station);
  });

  document.getElementById('guide-back').addEventListener('click', event => {
    if (window.parent === window) return;
    event.preventDefault();
    window.parent.postMessage({ source: 'barber-tour', action: 'close' }, '*');
  });
})();
