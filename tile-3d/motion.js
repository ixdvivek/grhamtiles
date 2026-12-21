/* Motion for the concept pages (GSAP + ScrollTrigger + SplitText, loaded before this file).
   - Page curtain: a navy panel with the mark covers the page when you follow a link,
     and lifts off the next page.
   - Titles rise in word by word; sections, cards and photos ease in as they scroll into view.
   - Magnetic call buttons whose fill grows from where the cursor enters.
   Nothing moves under prefers-reduced-motion, and pages work as normal if GSAP fails to load. */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'gt-curtain';
  const g = window.gsap;
  const done = () => html.classList.remove('gt-enter');
  if (!g || reduce) { done(); try { sessionStorage.removeItem(KEY); } catch (e) {} return; }
  if (window.ScrollTrigger) g.registerPlugin(ScrollTrigger);
  if (window.SplitText) g.registerPlugin(SplitText);
  const ease = 'expo.out';

  /* ---------- page curtain ---------- */
  const curtain = document.createElement('div');
  curtain.className = 'gt-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);
  const arrived = html.classList.contains('gt-enter');
  g.set(curtain, { yPercent: arrived ? 0 : 100, visibility: 'visible' });
  try { sessionStorage.removeItem(KEY); } catch (e) {}
  if (arrived) {
    done();
    g.to(curtain, { yPercent: -100, duration: .75, ease: 'expo.inOut', delay: .05, onComplete: () => g.set(curtain, { yPercent: 100 }) });
  }

  // links to another page in this folder play the curtain first
  const leaving = (a, e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
    if (a.target && a.target !== '_self') return false;
    if (a.hasAttribute('download')) return false;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$/.test(url.pathname)) return false;
    const herePath = location.pathname.replace(/[^/]*$/, '');
    if (!url.pathname.startsWith(herePath)) return false;
    // same page, only the #part changes: leave in-page anchors alone (tile pages reload on #slug)
    if (url.pathname === location.pathname && url.search === location.search && url.hash && !/index\.html$/.test(url.pathname)) return false;
    return url;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const url = leaving(a, e);
    if (!url) return;
    e.preventDefault();
    try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
    g.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: .55, ease: 'expo.inOut', onComplete: () => { location.href = url.href; } });
  });
  // coming back with the back button can restore a covered page from cache
  addEventListener('pageshow', e => { if (e.persisted) { g.set(curtain, { yPercent: 100 }); done(); } });

  /* ---------- titles: words rise from a mask ---------- */
  const titleSel = '.phero h1, .ptitle, .art h1, .pd-side h1, .legal h1, .story h1, .hero h1, h2';
  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  ready.then(() => {
    document.querySelectorAll(titleSel).forEach(el => {
      if (el.closest('.stage, .smenu, .ftr, .call') || !window.SplitText) return;
      const split = new SplitText(el, { type: 'lines,words', mask: 'lines' });
      const inHero = el.closest('.hero, .phero, .story, .art, .pd-side, .legal') || el.getBoundingClientRect().top < innerHeight;
      const tw = { yPercent: 110, duration: 1.1, ease, stagger: .045 };
      if (inHero) g.from(split.words, { ...tw, delay: arrived ? .35 : .1 });
      else g.from(split.words, { ...tw, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  });

  /* ---------- hero bits ---------- */
  const heroFade = '.phero .kick, .phero .lede, .hero .btn, .hero .post, .story .kick, .story p, .art .kick, .art .meta, .pd-side > :not(h1), .legal .upd, .legal .kick';
  const hero = [...document.querySelectorAll(heroFade)].filter(el => el.getBoundingClientRect().top < innerHeight);
  if (hero.length) g.from(hero, { y: 24, opacity: 0, duration: 1, ease, stagger: .06, delay: arrived ? .45 : .2 });
  const heroBg = document.querySelector('.hero');
  if (heroBg && window.ScrollTrigger) {
    g.to(heroBg.querySelector('.in'), { yPercent: -18, ease: 'none', scrollTrigger: { trigger: heroBg, start: 'top top', end: 'bottom top', scrub: true } });
  }

  if (!window.ScrollTrigger) return;

  /* ---------- photos unveil: a clip opens upward while the picture settles ---------- */
  const photos = '.craft img.ph, .story > img, .workshop figure img, .floor .repeat, .rooms, .pd-stack .media, .art-media .media, .srow .media, .map';
  document.querySelectorAll(photos).forEach(el => {
    g.fromTo(el, { clipPath: 'inset(18% 0% 0% 0% round 12px)', scale: 1.06 }, {
      clipPath: 'inset(0% 0% 0% 0% round 12px)', scale: 1, duration: 1.4, ease,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      clearProps: 'clipPath,transform'
    });
  });

  /* ---------- cards and blocks: staggered rise as each group arrives ---------- */
  const groups = ['.cards', '.three', '.people', '.facts3', '.steps3', '.srows', '.info', '.form', '.legal'];
  const items = '.card-t, .way, .job, .post-c, .person, .facts3 > div, figure, .srow .txt, .info > *, .form > *, .legal section';
  // cards rendered from data arrive after load, so wait a beat for them
  const wire = () => {
    document.querySelectorAll(groups.join(',')).forEach(group => {
      if (group.dataset.gtWired || group.closest('.stage')) return;
      const kids = [...group.querySelectorAll(items)].filter(k => k.closest(groups.join(',')) === group || group.matches('.srows, .legal'));
      if (!kids.length) return;
      group.dataset.gtWired = '1';
      g.set(kids, { y: 40, opacity: 0 });
      ScrollTrigger.batch(kids, {
        start: 'top 92%', once: true,
        onEnter: batch => g.to(batch, { y: 0, opacity: 1, duration: 1, ease, stagger: .08, clearProps: 'transform,opacity' })
      });
    });
    ScrollTrigger.refresh();
  };
  const kickers = [...document.querySelectorAll('.kick, .headrow .more-link, .lead, .seg, .tabs, .heritage .mk')].filter(el => !hero.includes(el) && el.getBoundingClientRect().top >= innerHeight * .9);
  kickers.forEach(el => g.from(el, { y: 18, opacity: 0, duration: .9, ease, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
  (window.grhamDataReady || Promise.resolve()).then(() => setTimeout(wire, 60));
  setTimeout(wire, 600);

  /* call band buttons rise in */
  g.from('.call a', { y: 40, opacity: 0, duration: 1.1, ease, stagger: .1, scrollTrigger: { trigger: '.call', start: 'top 80%', once: true } });

  /* ---------- magnetic call buttons; the fill grows from the cursor's entry point ---------- */
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.call a, .pill-dark, .hero .btn').forEach(b => {
      const xTo = g.quickTo(b, 'x', { duration: .6, ease: 'power3' }), yTo = g.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      const pull = b.closest('.call') ? .35 : .18;
      b.addEventListener('pointerenter', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px'); });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * pull); yTo((e.clientY - r.top - r.height / 2) * pull); });
      b.addEventListener('pointerleave', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', (e.clientX - r.left) + 'px'); b.style.setProperty('--y', (e.clientY - r.top) + 'px'); xTo(0); yTo(0); });
    });
  }
})();
