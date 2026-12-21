/* Site menu for the concept pages ("Grham Concept – menu").
   Opens from the header's menu button: a panel on the right over a blurred, dimmed page.
   Include after the header: <script src="menu.js" defer></script> */
(() => {
  const WHATSAPP = 'https://wa.me/918089919555?text=' + encodeURIComponent('Hi Grham Tiles, I would like to know more about your tiles.');
  const main = [
    ['Home', 'home.html'],
    ['Our Tiles', 'tiles.html', ['index.html']],
    ['Portfolio', 'portfolio.html', ['portfolio-detail.html']],
    ['Services', 'services.html'],
    ['About Grham', 'about.html'],
    ['Contact Us', 'contact.html', ['thank-you.html']],
  ];
  const small = [['Blog', 'blog.html'], ['Privacy', 'privacy.html'], ['Terms & Conditions', 'terms.html']];
  // social profiles: add each URL when known; entries without one show as plain text
  const social = [
    ['Facebook', '', '<circle cx="12" cy="12" r="9"/><path d="M13.5 21v-7h2.5l.5-3h-3V9.5c0-.9.4-1.5 1.6-1.5H16.6V5.3c-.3 0-1.3-.1-2.4-.1-2.4 0-3.8 1.4-3.8 4V11H8v3h2.4v7"/>'],
    ['YouTube', '', '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>'],
    ['Instagram', '', '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>'],
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isHere = (href, also = []) => [href, ...also].some(h => h.split('/').pop() === here);

  const wrap = document.createElement('div');
  wrap.className = 'smenu';
  wrap.hidden = true;
  wrap.innerHTML = `
  <div class="smenu-dim"></div>
  <nav class="smenu-panel" id="site-menu" aria-label="Site menu">
   <div class="smenu-a">
    <ul class="smenu-main">${main.map(([t, h, also]) => `<li><a href="${esc(h)}"${isHere(h, also) ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`).join('')}</ul>
    <ul class="smenu-small">${small.map(([t, h]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`).join('')}</ul>
    <a class="smenu-wa" href="${esc(WHATSAPP)}">WhatsApp <img src="i-wa-fill.svg" alt="" width="20" height="20"></a>
   </div>
   <ul class="smenu-b">${social.map(([t, url, icon]) => {
      const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">${icon}</svg>`;
      return `<li>${url ? `<a href="${esc(url)}">${svg}${esc(t)}</a>` : `<span>${svg}${esc(t)}</span>`}</li>`;
    }).join('')}</ul>
  </nav>`;
  document.body.appendChild(wrap);

  const btn = document.querySelector('.hdr .menu');
  if (!btn) return;
  const icon = btn.innerHTML;
  const close = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  btn.setAttribute('aria-controls', 'site-menu');
  btn.setAttribute('aria-expanded', 'false');
  const hdr = document.querySelector('.hdr');
  const panel = wrap.querySelector('.smenu-panel'), dim = wrap.querySelector('.smenu-dim');
  const links = wrap.querySelectorAll('.smenu-main a'), rest = wrap.querySelectorAll('.smenu-small li, .smenu-wa, .smenu-b');

  /* opening: the page dims and blurs, the panel unfolds from the menu button's corner,
     the big links rise in one after another, then the small links, WhatsApp and socials.
     Closing plays a quicker fold back up. Without GSAP or under reduce-motion it's instant. */
  const g = window.gsap, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let tl = null;
  const animateOpen = () => {
    if (!g || still) return;
    if (tl) tl.kill();
    tl = g.timeline({ defaults: { ease: 'expo.out' } })
      .fromTo(dim, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power2.out' }, 0)
      .fromTo(panel, { clipPath: 'inset(0% 0% 100% 30% round 16px)', y: -12 }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: .8 }, 0)
      .fromTo(links, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, stagger: .05 }, .12)
      .fromTo(rest, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .04 }, .35);
  };
  const animateClose = after => {
    if (!g || still) return after();
    if (tl) tl.kill();
    tl = g.timeline({ onComplete: after })
      .to([...links, ...rest], { opacity: 0, y: -8, duration: .2, stagger: .015, ease: 'power2.in' }, 0)
      .to(panel, { clipPath: 'inset(0% 0% 100% 30% round 16px)', duration: .45, ease: 'expo.inOut' }, .05)
      .to(dim, { opacity: 0, duration: .35, ease: 'power2.inOut' }, .15);
  };
  let isOpen = false;
  const set = open => {
    if (open === isOpen) return;
    isOpen = open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    btn.innerHTML = open ? close : icon;
    if (g && !still) g.fromTo(btn.firstElementChild, { rotate: open ? -90 : 90, scale: .6, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: .45, ease: 'back.out(2)' });
    if (open) {
      wrap.style.top = Math.max(0, hdr.getBoundingClientRect().bottom) + 'px'; // sit right under the header
      wrap.hidden = false;
      document.documentElement.classList.add('smenu-open');
      animateOpen();
      links[0].focus({ preventScroll: true });
    } else {
      animateClose(() => {
        if (isOpen) return; // reopened while closing
        wrap.hidden = true;
        document.documentElement.classList.remove('smenu-open');
        if (g) g.set([panel, dim, ...links, ...rest], { clearProps: 'all' });
      });
    }
  };
  btn.addEventListener('click', () => set(!isOpen));
  wrap.querySelector('.smenu-dim').addEventListener('click', () => set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) { set(false); btn.focus(); } });
  // links to a spot on this page (e.g. #call) close the menu first
  wrap.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();
