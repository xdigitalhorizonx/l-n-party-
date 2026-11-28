/* L&N Party Rentals · home-v2 · app.js
   Progressive enhancement only: every section reads and works without this file.
   Strings live in the page (<script type="application/json" id="ln-i18n">), so EN and ES share one script. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var T = {};
  try { T = JSON.parse(($('#ln-i18n') || {}).textContent || '{}'); } catch (e) { T = {}; }
  var LANG = T.locale || 'en-US';
  var BASE = root.getAttribute('data-base') || '';
  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var hasGsap = typeof window.gsap !== 'undefined';
  if (!hasGsap) root.classList.remove('motion');

  /* ---------- header: shadow on scroll + phone menu ---------- */
  var header = $('.site-header');
  var menuBtn = $('.menu-btn');
  var nav = $('#site-nav');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  function setMenu(open, focusBtn) {
    if (!menuBtn) return;
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    var lbl = $('.menu-label', menuBtn);
    if (lbl) lbl.textContent = open ? menuBtn.getAttribute('data-close') : menuBtn.getAttribute('data-open');
    if (!open && focusBtn) menuBtn.focus();
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') setMenu(false, true);
    });
    doc.addEventListener('click', function (e) {
      if (menuBtn.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) setMenu(false);
    });
  }

  /* ---------- hero: simple set <-> dressed up ---------- */
  var deck = $('.deck');
  var deckBtn = $('.deck-toggle');
  if (deck && deckBtn) {
    deckBtn.addEventListener('click', function () {
      var simple = deck.getAttribute('data-front') !== 'simple';
      if (simple) deck.setAttribute('data-front', 'simple'); else deck.removeAttribute('data-front');
      $('.deck-toggle-label', deckBtn).textContent = simple ? deckBtn.getAttribute('data-to-dressed') : deckBtn.getAttribute('data-to-simple');
    });
  }

  /* ---------- pick your night: tabs (automatic activation, roving tabindex, hash deep links) ---------- */
  var tablist = $('.tabs-list');
  var tabs = tablist ? $$('.tab', tablist) : [];
  var panels = tabs.map(function (t) { return doc.getElementById(t.getAttribute('href').slice(1)); });
  function selectTab(i, focus, animate) {
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (panels[j]) panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (animate && motionOn()) {
      window.gsap.fromTo(panels[i], { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity,visibility' });
    }
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }
  if (tabs.length && panels.every(Boolean)) {
    tablist.setAttribute('role', 'tablist');
    if (tablist.getAttribute('data-label')) tablist.setAttribute('aria-label', tablist.getAttribute('data-label'));
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-controls', panels[i].id);
      panels[i].setAttribute('role', 'tabpanel');
      panels[i].setAttribute('aria-labelledby', t.id);
      panels[i].tabIndex = 0;
      t.addEventListener('click', function (e) { e.preventDefault(); selectTab(i, false, true); });
      t.addEventListener('keydown', function (e) {
        var n = tabs.length, k = e.key, to = -1;
        if (k === 'ArrowRight') to = (i + 1) % n;
        else if (k === 'ArrowLeft') to = (i - 1 + n) % n;
        else if (k === 'Home') to = 0;
        else if (k === 'End') to = n - 1;
        if (to > -1) { e.preventDefault(); selectTab(to, true, true); tabs[to].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      });
    });
    var fromHash = function () {
      var id = (location.hash || '').slice(1);
      var idx = panels.findIndex(function (p) { return p.id === id; });
      return idx;
    };
    var start = fromHash();
    selectTab(start > -1 ? start : 0, false, false);
    window.addEventListener('hashchange', function () {
      var idx = fromHash();
      if (idx > -1) { selectTab(idx, false, true); $('#nights').scrollIntoView(); }
    });
    if (start > -1) requestAnimationFrame(function () { $('#nights').scrollIntoView(); });
  }

  /* ---------- floor plan: HTML buttons over the SVG + a phone list, one detail panel ---------- */
  var plan = $('.plan');
  if (plan) {
    var data = {};
    $$('.fp-all [data-spot]', plan).forEach(function (dt) {
      var dd = dt.nextElementSibling;
      data[dt.getAttribute('data-spot')] = { h: dt.textContent, p: dd ? dd.textContent : '' };
    });
    var dH = $('.fp-detail h3', plan), dP = $('.fp-detail-text', plan), dHint = $('.fp-hint', plan);
    var spotBtns = $$('[data-fp]', plan);
    var setSpot = function (id, animate) {
      if (!data[id]) return;
      spotBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-fp') === id)); });
      $$('.fp-wrap g.fp-zone, .fp-wrap g[id^="fp-"]', plan).forEach(function (g) { g.classList.remove('is-active'); });
      var g = $('.fp-wrap #' + id, plan);
      if (g) g.classList.add('is-active');
      dH.textContent = data[id].h;
      dP.textContent = data[id].p;
      if (dHint) dHint.hidden = true;
      if (animate && motionOn()) window.gsap.fromTo([dH, dP], { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out', clearProps: 'all' });
    };
    spotBtns.forEach(function (b) { b.addEventListener('click', function () { setSpot(b.getAttribute('data-fp'), true); }); });
    var all = $('.fp-all', plan);
    if (all) all.hidden = true;
    var live = $('.fp-detail', plan);
    setSpot('fp-dance', false);
    if (dHint) dHint.hidden = false;
    if (live) live.setAttribute('aria-live', 'polite');
  }

  /* ---------- booking form: validate, then hand off to the phone's texting or email app ---------- */
  var form = $('#book-form');
  if (form) {
    var F = T.form || {};
    var fields = ['name', 'phone', 'event', 'date', 'guests', 'notes'];
    var el = {};
    fields.forEach(function (f) { el[f] = form.elements[f]; });
    var summary = $('.form-summary', form);
    var status = $('.form-status', form.parentNode) || $('.form-status');
    $$('button[type="submit"]', form).forEach(function (b) { b.disabled = false; });
    var parseLocal = function (v) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
      return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (el.date) {
      var pad = function (n) { return (n < 10 ? '0' : '') + n; };
      el.date.min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());
    }
    var setErr = function (name, msg) {
      var input = el[name];
      var box = doc.getElementById('err-' + name);
      if (!input || !box) return;
      if (msg) { input.setAttribute('aria-invalid', 'true'); box.textContent = msg; box.hidden = false; }
      else { input.removeAttribute('aria-invalid'); box.textContent = ''; box.hidden = true; }
    };
    var validate = function () {
      var errs = {};
      if (!el.name.value.trim()) errs.name = F.errName;
      if (el.phone.value.replace(/\D/g, '').length < 10) errs.phone = F.errPhone;
      if (!el.event.value) errs.event = F.errEvent;
      var d = parseLocal(el.date.value);
      if (el.date.value && d && d < today) errs.date = F.errDate;
      var g = el.guests.value.trim();
      if (g || (el.guests.validity && el.guests.validity.badInput)) {
        var n = Number(g);
        if (!g || !isFinite(n) || n < 1 || Math.floor(n) !== n) errs.guests = F.errGuests;
        else if (n > 300) errs.guests = F.errGuestsMax;
      }
      fields.forEach(function (f) { setErr(f, errs[f]); });
      return errs;
    };
    var buildBody = function (crlf) {
      var nl = crlf ? '\r\n' : '\n';
      var d = parseLocal(el.date.value);
      var dateTxt = d ? d.toLocaleDateString(LANG, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '';
      var lines = [F.greeting];
      var add = function (label, v) { v = (v || '').trim(); if (v) lines.push(label + ': ' + v); };
      add(F.lName, el.name.value);
      add(F.lPhone, el.phone.value);
      add(F.lEvent, el.event.value);
      add(F.lDate, dateTxt);
      add(F.lGuests, el.guests.value);
      add(F.lNotes, el.notes.value.replace(/\s+/g, ' '));
      return { body: lines.join(nl), date: dateTxt };
    };
    // A typed edit clears that field's message.
    fields.forEach(function (f) {
      if (!el[f]) return;
      el[f].addEventListener('input', function () { if (el[f].getAttribute('aria-invalid') === 'true') { var e = validate(); setErr(f, e[f]); } });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var via = (e.submitter && e.submitter.value) || 'sms';
      var errs = validate();
      var keys = Object.keys(errs);
      if (keys.length) {
        if (summary) { summary.hidden = false; summary.focus(); }
        if (status) status.textContent = '';
        return;
      }
      if (summary) summary.hidden = true;
      var url;
      if (via === 'email') {
        var b = buildBody(true);
        var subj = b.date ? F.subject.replace('{event}', el.event.value).replace('{date}', b.date) : F.subjectNoDate.replace('{event}', el.event.value);
        url = 'mailto:' + F.email + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(b.body);
      } else {
        url = 'sms:' + F.sms + '?&body=' + encodeURIComponent(buildBody(false).body);
      }
      if (status) status.textContent = F.after;
      window.location.href = url;
    });
  }

  /* ---------- phone call/text bar: tuck away over the form and the footer ---------- */
  var bar = $('[data-callbar]');
  if (bar && 'IntersectionObserver' in window) {
    var seen = new Set(), focusInForm = false;
    var update = function () { bar.classList.toggle('is-tucked', seen.size > 0 || focusInForm); };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) seen.add(en.target); else seen.delete(en.target); });
      update();
    }, { rootMargin: '0px 0px -40px 0px' });
    ['#book-form', '.site-footer'].forEach(function (s) { var n = $(s); if (n) io.observe(n); });
    if (form) {
      form.addEventListener('focusin', function () { focusInForm = true; update(); });
      form.addEventListener('focusout', function () { setTimeout(function () { focusInForm = form.contains(doc.activeElement); update(); }, 0); });
    }
  }

  /* ---------- las luces: type "fiesta" (or the Konami code) or tap the footer bulb 5 times ---------- */
  var E = T.egg || {};
  var luces = null, toast = null, liveEgg = $('#egg-live'), lightsOn = false, lastFocus = null;
  var buildCanopyFallback = function () {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false"><defs><radialGradient id="luces-g"><stop offset="0" stop-color="#FFC24D" stop-opacity=".6"/><stop offset="1" stop-color="#F2A007" stop-opacity="0"/></radialGradient></defs>';
    var i = 0;
    [[40, 300], [10, 220], [120, 380], [70, 260], [0, 180]].forEach(function (row, r) {
      var y0 = row[0], sag = row[1];
      s += '<path d="M0 ' + y0 + 'Q720 ' + (y0 + sag) + ' 1440 ' + y0 + '" fill="none" stroke="#EDF0F2" stroke-opacity=".28" stroke-width="1.3"/>';
      for (var x = 40 + r * 12; x < 1440; x += 64) {
        var t = x / 1440, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag) + t * t * y0;
        i++;
        s += '<g class="bulb" style="--i:' + i + '"><circle cx="' + x + '" cy="' + (y + 6).toFixed(1) + '" r="12" fill="url(#luces-g)"/><circle cx="' + x + '" cy="' + (y + 6).toFixed(1) + '" r="3.4" fill="' + (i % 7 === 0 ? '#F27AAE' : '#F2A007') + '"/></g>';
      }
    });
    return s + '</svg>';
  };
  var ensureLuces = function () {
    if (luces) return Promise.resolve();
    luces = doc.createElement('div');
    luces.className = 'luces';
    luces.hidden = true;
    luces.setAttribute('aria-hidden', 'true');
    luces.innerHTML = '<div class="luces-canopy"></div>';
    doc.body.appendChild(luces);
    toast = doc.createElement('div');
    toast.className = 'luces-toast on-dark';
    toast.hidden = true;
    toast.innerHTML = '<strong></strong><p></p><button type="button" class="btn btn-primary"></button>';
    $('strong', toast).textContent = E.wink || '';
    $('p', toast).textContent = E.line2 || '';
    var off = $('button', toast);
    off.textContent = E.off || 'Lights off';
    off.addEventListener('click', function () { setLights(false); });
    doc.body.appendChild(toast);
    var canopy = $('.luces-canopy', luces);
    var p = window.fetch ? fetch(BASE + 'assets/texture/canopy-luces.svg').then(function (r) { if (!r.ok) throw 0; return r.text(); }) : Promise.reject();
    return p.then(function (txt) {
      txt = txt.replace(/<\?xml[^>]*>/, '').replace(/<metadata>[\s\S]*?<\/metadata>/g, '').replace(/\s+xmlns:c2pa="[^"]*"/g, '')
        .replace(/id="g"/g, 'id="luces-g"').replace(/url\(#g\)/g, 'url(#luces-g)');
      if (txt.indexOf('<svg') !== 0) txt = txt.slice(txt.indexOf('<svg'));
      if (!/class="bulb"/.test(txt) || /<script/i.test(txt)) throw 0;
      canopy.innerHTML = txt;
    }).catch(function () { canopy.innerHTML = buildCanopyFallback(); });
  };
  var setLights = function (on) {
    if (on === lightsOn) return;
    ensureLuces().then(function () {
      lightsOn = on;
      luces.hidden = !on;
      toast.hidden = !on;
      root.classList.toggle('luces-on', on);
      if (liveEgg) liveEgg.textContent = on ? (E.announceOn || '') : (E.announceOff || '');
      if (on) {
        lastFocus = doc.activeElement;
        if (motionOn()) window.gsap.from(toast, { y: 24, autoAlpha: 0, duration: 0.5, ease: 'back.out(1.6)', clearProps: 'all' });
      } else if (lastFocus && toast.contains(doc.activeElement)) {
        lastFocus.focus && lastFocus.focus();
      }
    });
  };
  var isTyping = function (t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  };
  var word = 'fiesta', buf = '';
  var konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], kpos = 0;
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightsOn) { setLights(false); return; }
    if (isTyping(e.target) || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kpos = (k === konami[kpos]) ? kpos + 1 : (k === konami[0] ? 1 : 0);
    if (kpos === konami.length) { kpos = 0; setLights(!lightsOn); return; }
    if (typeof k === 'string' && k.length === 1) {
      buf = (buf + k).slice(-word.length);
      if (buf === word) { buf = ''; setLights(!lightsOn); }
    }
  });
  var bulb = $('.egg-bulb');
  if (bulb) {
    var taps = 0, tapTimer = 0;
    bulb.addEventListener('click', function () {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(function () { taps = 0; }, 2500);
      if (taps >= 5) { taps = 0; setLights(!lightsOn); }
    });
  }
  try {
    if (E.console) console.log('%c' + E.console, 'background:#0E2F2D;color:#F2A007;font:600 13px/1.5 system-ui,sans-serif;padding:6px 10px;border-radius:6px');
  } catch (e) { /* no console */ }

  /* ---------- motion (GSAP + ScrollTrigger, only with prefers-reduced-motion: no-preference) ---------- */
  function motionOn() { return hasGsap && !reduceMQ.matches; }
  if (!hasGsap) return;
  var gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  var mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', function () {
    window.__ln = true;
    root.classList.remove('motion');
    // fromTo with explicit end values: the .motion gate and the frames' CSS opacity transition must not
    // become the tween's end state.
    var frames = gsap.utils.toArray('.frame, .chip');
    gsap.set(frames, { transition: 'none' });
    var A = function (extra) { return Object.assign({ autoAlpha: 1, x: 0, y: 0 }, extra || {}); };
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: function () { gsap.set(frames, { clearProps: 'transition,transform,opacity,visibility' }); } });
    tl.fromTo('.hero .kicker', { y: 16, autoAlpha: 0 }, A({ duration: 0.6 }))
      .fromTo('.hero .h1-line', { y: 28, autoAlpha: 0 }, A({ duration: 0.8, stagger: 0.12 }), '-=0.35')
      .fromTo('.hero-sub, .hero-cta, .hero-micro', { y: 18, autoAlpha: 0 }, A({ duration: 0.6, stagger: 0.08 }), '-=0.45')
      .fromTo('.frame--simple', { x: -30, y: 20, autoAlpha: 0 }, A({ duration: 0.8 }), 0.25)
      .fromTo('.deck-caption', { autoAlpha: 0, y: 10 }, A({ duration: 0.5 }), '-=0.4')
      .fromTo('.chips .chip', { y: 18, autoAlpha: 0 }, A({ duration: 0.5, stagger: 0.07 }), '-=0.45');

    if (!window.ScrollTrigger) return;
    var ST = window.ScrollTrigger;
    var items = gsap.utils.toArray('[data-reveal]');
    gsap.set(items, { opacity: 0, y: 28 }); // opacity only: headings stay in the accessibility tree while waiting
    var show = function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', overwrite: true, clearProps: 'transform' }); };
    ST.batch(items, { start: 'top 90%', once: true, onEnter: show, onLeave: show });
    // Anything already scrolled past (deep link, reload mid-page) shows at once.
    requestAnimationFrame(function () {
      var past = items.filter(function (n) { return n.getBoundingClientRect().bottom < 0; });
      if (past.length) gsap.set(past, { opacity: 1, y: 0 });
    });
    gsap.utils.toArray('.swag-line path').forEach(function (p) {
      var len = p.getTotalLength ? p.getTotalLength() : 220;
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', scrollTrigger: { trigger: p, start: 'top 88%', once: true } });
    });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ST.refresh(); });
    window.addEventListener('load', function () { ST.refresh(); });
    return function () { gsap.set(items, { clearProps: 'all' }); };
  });
})();
