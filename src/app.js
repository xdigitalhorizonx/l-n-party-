(() => {
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // nav background after scrolling past the top
  const nav = d.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // floor plan zones
  const data = JSON.parse(d.getElementById('zoneData').textContent);
  const img = d.getElementById('zoneImg'), zt = d.getElementById('zoneT'), zp = d.getElementById('zoneP');
  const groups = d.querySelectorAll('#floorplan .zone'), chips = d.querySelectorAll('.chip');
  const show = key => {
    const z = data[key]; if (!z) return;
    groups.forEach(g => g.classList.toggle('is-active', g.dataset.zone === key));
    chips.forEach(c => { const on = c.dataset.zone === key; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
    zt.textContent = z.t; zp.textContent = z.p;
    if (!img.src.endsWith(z.src.replace(/^(\.\.\/)+/, ''))) { img.style.opacity = 0; const n = new Image(); n.onload = () => { img.src = z.src; img.alt = z.alt; img.style.opacity = 1; }; n.src = z.src; }
    else img.alt = z.alt;
  };
  groups.forEach(g => {
    g.setAttribute('role', 'button');
    g.addEventListener('click', () => show(g.dataset.zone));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(g.dataset.zone); } });
  });
  // on phones the map scrolls sideways at a readable size: keep the chosen zone in view
  const sc = d.getElementById('planScroll');
  const center = (key, smooth) => {
    if (!sc || sc.scrollWidth <= sc.clientWidth + 1) return;
    const g = d.querySelector(`#floorplan .zone[data-zone="${key}"]`); if (!g) return;
    const gb = g.getBoundingClientRect(), sb = sc.getBoundingClientRect();
    sc.scrollTo({ left: sc.scrollLeft + gb.left - sb.left - (sc.clientWidth - gb.width) / 2, behavior: smooth && !reduce ? 'smooth' : 'auto' });
  };
  chips.forEach(c => c.addEventListener('click', () => { show(c.dataset.zone); center(c.dataset.zone, true); }));
  show('dance'); center('dance', false);
  let lastW = innerWidth; // mobile URL bars fire resize on scroll; only re-center when the width really changes
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; const a = d.querySelector('.chip.is-active'); center(a ? a.dataset.zone : 'dance', false); }, { passive: true });

  // review row scrolls sideways on phones: make it keyboard-focusable only when it actually scrolls
  const rg = d.getElementById('revGrid');
  const revFocus = () => { if (!rg) return; if (rg.scrollWidth > rg.clientWidth + 1) rg.tabIndex = 0; else rg.removeAttribute('tabindex'); };
  revFocus(); addEventListener('resize', revFocus, { passive: true });

  // phone action bar: hidden while the hero's own buttons are on screen
  const mbar = d.querySelector('.mbar'), ctas = d.querySelector('.hero__ctas');
  if (mbar && ctas && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => mbar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(ctas);
  } else if (mbar) mbar.classList.add('is-on');

  // inquiry form -> prefilled text message or email (nothing is stored or sent by the site)
  const form = d.getElementById('inquiry');
  if (form) {
    const err = d.getElementById('formErr'); const lbl = JSON.parse(form.dataset.lbl);
    form.addEventListener('submit', e => {
      e.preventDefault();
      const via = (e.submitter && e.submitter.dataset.via) || 'sms';
      const f = new FormData(form);
      const name = (f.get('name') || '').trim(), phone = (f.get('phone') || '').trim(), date = f.get('date') || '';
      if (!name || (!phone && !date)) { err.textContent = form.dataset.err; err.hidden = false; (name ? d.getElementById('f-phone') : d.getElementById('f-name')).focus(); return; }
      err.hidden = true;
      const lines = [form.dataset.intro];
      const add = (k, v) => { v = String(v || '').trim(); if (v) lines.push(`${lbl[k]}: ${v}`); };
      add('name', name); add('phone', phone); add('date', date); add('guests', f.get('guests')); add('type', f.get('type'));
      add('need', f.getAll('need').join(', ')); add('msg', f.get('msg'));
      const body = encodeURIComponent(lines.join('\n'));
      const url = via === 'mail'
        ? `mailto:${form.dataset.email}?subject=${encodeURIComponent(form.dataset.intro)}&body=${body}`
        : `sms:${form.dataset.phone}${/iPhone|iPad|Mac/.test(navigator.userAgent) ? '&' : '?'}body=${body}`;
      form.dataset.lastUrl = url; // read by QA
      location.href = url;
    });
  }

  // easter egg: type "fiesta", the Konami code, or tap the footer logo 5 times
  const egg = d.getElementById('egg'); let buf = '', taps = 0, tapT;
  const party = () => { if (egg.classList.contains('is-on')) return; egg.classList.add('is-on'); setTimeout(() => egg.classList.remove('is-on'), reduce ? 2500 : 4200); };
  const konami = 'ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';
  addEventListener('keydown', e => {
    if (/input|textarea|select/i.test(e.target.tagName)) return;
    buf = (buf + e.key).slice(-80);
    if (buf.toLowerCase().endsWith('fiesta') || buf.endsWith(konami)) { party(); buf = ''; }
  });
  const fl = d.querySelector('.foot__brand img');
  if (fl) fl.addEventListener('click', () => { clearTimeout(tapT); if (++taps >= 5) { taps = 0; party(); } tapT = setTimeout(() => taps = 0, 1500); });
  console.log('%c✦ L&N ✦ %cEvery good party has a secret. Try typing the word for party in Spanish.', 'color:#DDBE7E;font:700 14px Georgia', 'color:#B79BC0');

  const y = d.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();

  // motion: one engine (GSAP). Skipped entirely for reduced motion.
  const rv = d.querySelectorAll('.sec-head, .offer, .rcard, .step, .gal__item, .quote, .fam__photo, .fam__copy, .qa, .plan__map, .plan__panel, .form');
  if (reduce || !window.gsap) { rv.forEach(el => el.classList.remove('rv')); return; }
  const gsap = window.gsap; gsap.registerPlugin(window.ScrollTrigger);
  rv.forEach(el => el.classList.add('rv'));
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.hero__copy > *:not(.hero__h)', { y: 24, opacity: 0, duration: .8, stagger: .1 })
    .from('.hero__h', { y: 20, duration: .9 }, 0)
    .from('.arch--a', { y: 60, opacity: 0, duration: 1 }, .15)
    .from('.arch--b, .arch--c', { y: 80, opacity: 0, duration: 1, stagger: .12 }, .3)
    .from('.spark', { scale: 0, rotate: -90, duration: .6, stagger: .15 }, .9)
    .from('.cred li', { y: 16, opacity: 0, duration: .6, stagger: .08 }, .6);
  window.ScrollTrigger.batch('.rv', { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'power3.out', overwrite: true }) });
  gsap.set('.arch--a img', { scale: 1.12 }); gsap.to('.arch--a img', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
})();
