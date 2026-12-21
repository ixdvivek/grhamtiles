/* Card helpers for the concept pages, built on the site's data.js
   (GRHAM_PROJECTS, GRHAM_POSTS) and the concept catalogue tiles.js (GRHAM_CONCEPT_TILES).
   Real Sanity photos win; without one, a card shows its oxide swatch colour. */
(function (g) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const swatchCss = sw => (sw && String(sw).indexOf('--') === 0 ? `var(${sw})` : (sw || 'var(--oxide-coffee)'));
  const cssUrl = u => `url("${String(u).replace(/["\\\n]/g, '')}")`;
  const media = (swatch, image) => image ? `background-image:${cssUrl(image)};background-color:${swatchCss(swatch)}` : `background:${swatchCss(swatch)}`;

  // a tile named in a project links to its 3D page when it's in the concept catalogue
  const slugFor = name => String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const conceptTile = name => (g.GRHAM_CONCEPT_TILES || []).find(t => t.slug === slugFor(name));

  const jobCard = p => `<a class="job" href="portfolio-detail.html?project=${encodeURIComponent(p.slug)}">
    <div class="sw media" style="${esc(media(p.swatch, p.image))}"></div>
    <h3>${esc(p.project)}</h3><small>${esc(p.location)}</small>
    <div class="chips">${(p.tiles || []).map(t => `<span>${esc(t)}</span>`).join('')}</div></a>`;

  const postCard = p => `<a class="post-c" href="blog-article.html?post=${encodeURIComponent(p.slug)}">
    <div class="media" style="${esc(media(p.swatch, p.image))}"></div>
    <small>${esc(p.date)}</small><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></a>`;

  const ready = fn => (g.grhamDataReady || Promise.resolve()).then(fn);
  const param = k => new URLSearchParams(location.search).get(k);

  g.GC = { esc, media, swatchCss, slugFor, conceptTile, jobCard, postCard, ready, param };
})(window);
