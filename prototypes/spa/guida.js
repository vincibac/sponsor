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
    vasche: ['01 · La Sala d’Acqua', 'Ingresso termale con due specchi d’acqua minerale a 36°C sotto il lucernario. Clicca i varchi luminosi o usa le frecce per camminare nella SPA.'],
    relax: ['02 · Bordo Vasca & Colonnato', 'I lettini anatomici costeggiano l’acqua davanti alle vetrate aperte. Da qui puoi varcare la soglia verso il giardino esterno.'],
    giardino: ['03 · Il Giardino Segreto', 'Sentiero in pietra viva tra ulivi, mirto e panca contemplativa che accompagna verso le suite per i trattamenti.'],
    suite: ['04 · Suite Botanica Massaggi', 'Cabina in rovere cannettato e luce calda affacciata sul verde, con lettini olistici riscaldati.'],
    santuario: ['05 · Santuario Rituali di Coppia', 'Il cuore riservato della SPA, con simmetria ambrata e quiete assoluta per rituali condivisi.']
  };

  const clientFrame = document.getElementById('client-frame');
  function updateLive(key) {
    const item = stations[key] || stations.vasche;
    document.getElementById('spa-action-title').textContent = item[0];
    document.getElementById('spa-action-text').textContent = item[1];
    const card = document.getElementById('spa-action-title').closest('.live-card');
    card.classList.remove('is-changing');
    void card.offsetWidth;
    card.classList.add('is-changing');
  }

  document.querySelector('[data-reload="client"]').addEventListener('click', () => {
    clientFrame.src = clientFrame.src;
    updateLive('vasche');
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
