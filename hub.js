{
  const el = (tag, eigenschaften = {}, ...kinder) => {
    const e = Object.assign(document.createElement(tag), eigenschaften);
    e.append(...kinder);
    return e;
  };
  const repoLink = name => `https://github.com/${GITHUB}/${name}`;
  const kacheln = new Map();

  for (const p of PROJEKTE) {
    const knopf = el('a', { className: 'knopf', href: p.link }, p.knopf);
    knopf.setAttribute('aria-label', `${p.name}: ${p.knopf}`);
    const fuss = el('div', { className: 'fuss' }, knopf);
    if (p.repo) fuss.append(el('a', { className: 'code', href: repoLink(p.repo), ariaLabel: `Code von ${p.name}` }, 'Code'));
    if (p.hinweis) fuss.append(el('small', {}, p.hinweis));

    const titel = el('h2', {}, p.logo ? el('img', { src: 'bilder/' + p.logo, alt: p.name }) : p.name);
    const kachel = el('article', { className: p.art || '' },
      el('div', { className: 'bild' }, el('img', { src: 'bilder/' + p.bild, alt: p.bildtext || '' })),
      el('div', { className: 'info' }, titel, el('p', {}, p.text), fuss));
    kachel.style.setProperty('--f', p.farbe);
    kachel.style.setProperty('--s', p.schrift);
    document.getElementById('projekte').append(kachel);
    if (p.repo) kacheln.set(p.repo.toLowerCase(), { p, knopf, fuss });
  }

  // GitHub fragen: Welche Projekte haben (noch) keine Webseite, welche fehlen hier?
  // Klappt das nicht, bleibt die Seite einfach so, wie sie ist.
  fetch(`https://api.github.com/users/${GITHUB}/repos?per_page=100&sort=pushed`)
    .then(r => r.ok ? r.json() : [])
    .then(repos => {
      const neue = [];
      for (const r of repos) {
        const k = kacheln.get(r.name.toLowerCase());
        if (k) {
          if (!r.has_pages && k.p.link.includes('.github.io/')) {
            k.knopf.href = r.html_url;
            k.knopf.textContent = 'Auf GitHub ansehen';
            k.knopf.setAttribute('aria-label', `${k.p.name} auf GitHub ansehen`);
            k.fuss.querySelector('.code')?.remove();
          }
        } else if (r.name.toLowerCase() !== 'hub' && !r.fork && !r.archived) {
          const ziel = r.has_pages ? `https://${GITHUB.toLowerCase()}.github.io/${r.name}/` : r.html_url;
          neue.push(el('li', {}, el('a', { href: ziel }, r.name), r.description ? el('span', {}, r.description) : ''));
        }
      }
      document.getElementById('liste').append(...neue);
      document.getElementById('weitere').hidden = !neue.length;
    })
    .catch(() => {});
}
