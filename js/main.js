/* DataKnit site behaviour: language switch, smooth scroll, scroll-driven motion.
   Motion is built only when the visitor has no reduced-motion preference. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var T = window.DK_I18N;
  var q = function (s, c) { return (c || doc).querySelector(s); };
  var qa = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var motionOK = !reduceMQ.matches && !!(window.gsap && window.ScrollTrigger);
  if (!motionOK) root.classList.remove('js');

  /* ------------------------------------------------------------------ *
   * Scene markup (the pinned "connect your systems" diagram)
   * ------------------------------------------------------------------ */
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(name, attrs, parent) {
    var el = doc.createElementNS(NS, name);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  function buildScene() {
    var svg = q('#scene-svg');
    if (!svg) return;
    var C = 300, R_NODE = 205, R_RING = 66, CHIP_W = 124, CHIP_H = 34, N = 8;

    var glow = svgEl('circle', { cx: C, cy: C, r: 150, fill: 'url(#twinGlow)', 'class': 'twin-glow' }, svg);
    var bnd = svgEl('g', { 'class': 'boundary-g' }, svg);
    svgEl('circle', { cx: C, cy: C, r: 285, 'class': 'boundary' }, bnd);
    var lab = svgEl('g', { 'class': 'boundary-label' }, bnd);
    svgEl('rect', { x: C - 82, y: 4, width: 164, height: 22, rx: 11 }, lab);
    var lt = svgEl('text', { x: C, y: 15, 'data-i18n': 'scene.boundary' }, lab);
    lt.textContent = T.en['scene.boundary'];

    var threads = svgEl('g', { 'class': 'threads' }, svg);
    var pulses = svgEl('g', { 'class': 'pulses' }, svg);
    var chips = svgEl('g', { 'class': 'chips' }, svg);

    for (var i = 0; i < N; i++) {
      var a = (-90 + i * (360 / N)) * Math.PI / 180;
      var nx = C + Math.cos(a) * R_NODE, ny = C + Math.sin(a) * R_NODE;
      var ex = C + Math.cos(a) * R_RING, ey = C + Math.sin(a) * R_RING;
      var mx = (nx + ex) / 2, my = (ny + ey) / 2;
      var off = (i % 2 ? 1 : -1) * 26;
      var cx = mx + Math.cos(a + Math.PI / 2) * off, cy = my + Math.sin(a + Math.PI / 2) * off;
      svgEl('path', { 'class': 'thread', pathLength: 1, d: 'M' + nx.toFixed(1) + ' ' + ny.toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) }, threads);
      svgEl('circle', { 'class': 'pulse', r: 3.6, cx: nx.toFixed(1), cy: ny.toFixed(1) }, pulses);

      var pos = svgEl('g', { transform: 'translate(' + nx.toFixed(1) + ' ' + ny.toFixed(1) + ')' }, chips);
      var inner = svgEl('g', { 'class': 'chip' }, pos);
      svgEl('rect', { x: -CHIP_W / 2, y: -CHIP_H / 2, width: CHIP_W, height: CHIP_H, rx: 8 }, inner);
      var tx = svgEl('text', { x: 0, y: 0, 'data-i18n': 'scene.n' + (i + 1) }, inner);
      tx.textContent = T.en['scene.n' + (i + 1)];
    }

    var twin = svgEl('g', { 'class': 'twin' }, svg);
    svgEl('circle', { cx: C, cy: C, r: R_RING, 'class': 'twin-ring' }, twin);
    var t1 = svgEl('text', { x: C, y: C - 3, 'data-i18n': 'scene.twin1' }, twin);
    t1.textContent = T.en['scene.twin1'];
    var t2 = svgEl('text', { x: C, y: C + 15, 'data-i18n': 'scene.twin2' }, twin);
    t2.textContent = T.en['scene.twin2'];
    void glow;
  }

  /* ------------------------------------------------------------------ *
   * i18n
   * ------------------------------------------------------------------ */
  var lang = 'en';

  // Wrap each word in a mask + inner span so it can rise into view. Keeps <em> wrappers.
  function splitWords(el) {
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.nodeValue.split(/(\s+)/);
          var frag = doc.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(' ')); return; }
            var w = doc.createElement('span'); w.className = 'w';
            var wi = doc.createElement('span'); wi.className = 'wi';
            wi.textContent = p; w.appendChild(wi); frag.appendChild(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    }
    walk(el);
  }

  function applyLang(l) {
    lang = l;
    var dict = T[l];
    root.setAttribute('lang', l);
    qa('[data-i18n]').forEach(function (el) {
      var v = dict[el.getAttribute('data-i18n')];
      if (v !== undefined) el.innerHTML = v;
    });
    doc.title = dict['meta.title'];
    var md = q('meta[name="description"]'); if (md) md.setAttribute('content', dict['meta.desc']);
    var ot = q('meta[property="og:title"]'); if (ot) ot.setAttribute('content', dict['meta.title']);
    var od = q('meta[property="og:description"]'); if (od) od.setAttribute('content', dict['meta.desc']);
    qa('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    var skip = q('.skip'); if (skip) skip.textContent = l === 'el' ? 'Μετάβαση στο περιεχόμενο' : 'Skip to content';
    var ar = q('#scene-svg');
    if (ar) ar.setAttribute('aria-label', l === 'el'
      ? 'Διάγραμμα: χωριστά εταιρικά συστήματα συνδέονται σε ένα Ψηφιακό Δίδυμο, μέσα σε ιδιωτικό όριο'
      : 'Diagram: separate company systems connected into one Digital Twin, inside a private boundary');
    qa('[data-split]').forEach(splitWords);
  }

  function detectLang() {
    var m = /[?&]lang=(en|el)/.exec(location.search);
    if (m) return m[1];
    try { var s = localStorage.getItem('dk-lang'); if (s === 'en' || s === 'el') return s; } catch (e) { /* storage blocked */ }
    return (navigator.language || '').toLowerCase().indexOf('el') === 0 ? 'el' : 'en';
  }

  /* ------------------------------------------------------------------ *
   * Motion
   * ------------------------------------------------------------------ */
  var lenis = null, ctx = null;

  function initSmoothScroll() {
    if (!window.Lenis) return;
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  function batchReveal(sel, o) {
    o = o || {};
    var els = gsap.utils.toArray(sel);
    if (!els.length) return;
    var y = o.y == null ? 40 : o.y;
    var targetsOf = function (list) {
      return o.inner ? list.reduce(function (a, el) { return a.concat(qa(':scope > *', el)); }, []) : list;
    };
    gsap.set(targetsOf(els), { autoAlpha: 0, y: y });
    ScrollTrigger.batch(els, {
      start: o.start || 'top 88%', once: true,
      onEnter: function (b) {
        gsap.to(targetsOf(b), { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out', stagger: o.stagger == null ? .09 : o.stagger });
      }
    });
  }

  function buildMotion(first) {
    var NAV = q('#nav');

    /* progress bar */
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .2 } });

    /* nav: hide when scrolling down, show when scrolling up */
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: function (self) { NAV.classList.toggle('hide', self.direction === 1 && self.scroll() > 320); }
    });

    /* hero intro */
    var heroWords = qa('[data-split="hero"] .wi');
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.nav', { opacity: 0, duration: .9 }, 0)
      .from('.hero-art path', { strokeDashoffset: 1, duration: 2.6, stagger: .18, ease: 'power2.inOut' }, 0)
      .fromTo('[data-hero="eyebrow"]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .8 }, .25)
      .from(heroWords, { yPercent: 118, duration: 1.15, stagger: .07, ease: 'power4.out' }, .35)
      .fromTo('[data-hero="fade"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .9, stagger: .12 }, .95);
    if (!first) tl.progress(1);

    /* hero: threads drift up and fade as you leave; glow follows the pointer */
    gsap.to('.hero-art', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-inner', { y: -70, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center top', end: 'bottom top', scrub: true } });
    var glow = q('.glow');
    if (glow && window.matchMedia('(hover: hover)').matches) {
      var gs = glow.offsetWidth / 2;
      gsap.set(glow, { x: innerWidth * .5 - gs, y: innerHeight * .3 - gs });
      var gx = gsap.quickTo(glow, 'x', { duration: 1.4, ease: 'power3' });
      var gy = gsap.quickTo(glow, 'y', { duration: 1.4, ease: 'power3' });
      var heroEl = q('.hero');
      heroEl.addEventListener('pointermove', function (e) { gx(e.clientX - gs); gy(e.clientY - gs); });
    }

    /* headings rise word by word */
    qa('[data-split]').forEach(function (el) {
      var kind = el.getAttribute('data-split');
      if (kind === 'hero') return;
      var words = qa('.wi', el);
      if (kind === 'scrub') {
        gsap.fromTo(words, { opacity: .16 }, {
          opacity: 1, ease: 'none', stagger: .12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true }
        });
      } else {
        gsap.from(words, { yPercent: 112, duration: 1, ease: 'power4.out', stagger: .05, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
      }
    });
    batchReveal('[data-reveal]', { y: 28, stagger: .1 });

    buildSceneMotion();

    /* services: rule lines draw, rows rise */
    var rows = gsap.utils.toArray('.svc');
    gsap.set(rows.map(function (r) { return qa('.svc-line', r); }).reduce(function (a, b) { return a.concat(b); }, []), { scaleX: 0 });
    gsap.set(rows, { autoAlpha: 0, y: 34 });
    ScrollTrigger.batch(rows, {
      start: 'top 90%', once: true,
      onEnter: function (b) {
        gsap.to(b, { autoAlpha: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .08 });
        gsap.to(b.reduce(function (a, r) { return a.concat(qa('.svc-line', r)); }, []), { scaleX: 1, duration: 1.3, ease: 'power3.inOut', stagger: .08 });
      }
    });

    /* platform: counters and cards */
    qa('[data-count]').forEach(function (el) {
      var end = +el.getAttribute('data-count'), o = { v: 0 };
      el.textContent = '0';
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); }, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
    batchReveal('.offer', { y: 44, stagger: .14, start: 'top 88%' });
    batchReveal('.stat', { y: 28 });
    batchReveal('.pillar', { y: 36, inner: true, stagger: .04, start: 'top 90%' });
    batchReveal('.cap-copy', { y: 40, start: 'top 86%' });
    batchReveal('.cap-vis', { y: 50, start: 'top 90%' });

    /* security: ticks draw */
    var checks = gsap.utils.toArray('.checks li');
    gsap.set(checks, { autoAlpha: 0, x: -24 });
    gsap.set(qa('.checks circle, .checks path'), { strokeDashoffset: 1 });
    ScrollTrigger.batch(checks, {
      start: 'top 90%', once: true,
      onEnter: function (b) {
        gsap.to(b, { autoAlpha: 1, x: 0, duration: .8, ease: 'power3.out', stagger: .1 });
        b.forEach(function (li, i) {
          gsap.to(qa('circle, path', li), { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut', stagger: .25, delay: .15 + i * .1 });
        });
      }
    });

    /* deployment: horizontal scroll on desktop, stacked reveal on small screens */
    var mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', function () {
      var track = q('.deploy-track');
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var st = { trigger: '.deploy-pin', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 };
      gsap.to(track, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: st });
      gsap.to('.deploy-bar i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.deploy-pin', start: 'top top', end: function () { return '+=' + dist(); }, scrub: true, invalidateOnRefresh: true } });
    });
    mm.add('(max-width: 899px)', function () { batchReveal('.panel', { y: 36 }); });

    /* process: the thread fills as you scroll */
    var proc = q('.proc');
    ScrollTrigger.create({
      trigger: proc, start: 'top 62%', end: 'bottom 62%',
      onUpdate: function (self) { proc.style.setProperty('--p', self.progress.toFixed(3)); }
    });
    qa('.proc-step').forEach(function (step) {
      ScrollTrigger.create({ trigger: step, start: 'top 62%', toggleClass: { targets: step, className: 'on' } });
    });
    batchReveal('.proc-step > :not(.proc-dot)', { y: 26, stagger: .06, start: 'top 90%' });

    /* contact: threads draw in */
    gsap.from('.contact-art path', { strokeDashoffset: 1, duration: 2.6, stagger: .25, ease: 'power2.inOut', scrollTrigger: { trigger: '.contact', start: 'top 70%', once: true } });
    batchReveal('.clink', { y: 30, stagger: .12, start: 'top 94%' });
  }

  /* the pinned diagram: one scrubbed timeline, four steps */
  function buildSceneMotion() {
    var svg = q('#scene-svg');
    if (!svg) return;
    var chipIns = qa('.chip', svg), rects = qa('.chip rect', svg), threads = qa('.thread', svg), pulses = qa('.pulse', svg);
    var steps = qa('.step');
    var twin = q('.twin', svg), glow = q('.twin-glow', svg), bnd = q('.boundary-g', svg);
    var O = '300 300';

    gsap.set(steps.slice(1), { autoAlpha: 0, y: 24 });
    gsap.set(pulses, { autoAlpha: 0 });

    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.scene-section', start: 'top top', end: '+=420%', pin: true, scrub: .7, anticipatePin: 1 }
    });

    // 1. systems appear, scattered, then settle
    tl.fromTo(chipIns,
      { autoAlpha: 0, scale: .8, x: function (i) { return ((i * 37) % 11 - 5) * 9; }, y: function (i) { return ((i * 53) % 9 - 4) * 10; } },
      { autoAlpha: 1, scale: 1, x: 0, y: 0, duration: .9, ease: 'power2.out', stagger: .07 }, 0);

    // 2. threads connect them to the centre
    tl.fromTo(threads, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .8, ease: 'power1.inOut', stagger: .07 }, 1);

    // 3. the digital twin forms
    tl.fromTo(glow, { autoAlpha: 0, scale: .4, svgOrigin: O }, { autoAlpha: 1, scale: 1, svgOrigin: O, duration: .9, ease: 'power2.out' }, 2)
      .fromTo(twin, { autoAlpha: 0, scale: .5, svgOrigin: O }, { autoAlpha: 1, scale: 1, svgOrigin: O, duration: .7, ease: 'back.out(1.6)' }, 2)
      .to(rects, { stroke: '#ff6b3d', duration: .6 }, 2.15);

    // 4. work flows inside a private boundary
    tl.fromTo(bnd, { autoAlpha: 0, scale: .9, svgOrigin: O }, { autoAlpha: 1, scale: 1, svgOrigin: O, duration: .8, ease: 'power2.out' }, 3);
    pulses.forEach(function (dot, i) {
      var path = threads[i], len = path.getTotalLength(), prox = { p: 0 };
      var at = 3.05 + i * .05;
      tl.set(dot, { autoAlpha: 1 }, at)
        .to(prox, { p: 1, duration: .85, ease: 'power1.inOut', onUpdate: function () { var pt = path.getPointAtLength(len * (1 - prox.p)); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y); } }, at)
        .to(dot, { autoAlpha: 0, duration: .08 }, at + .85);
    });
    tl.to({}, { duration: .5 }, 4);

    // captions
    function swap(from, to, at) {
      tl.to(steps[from], { autoAlpha: 0, y: -24, duration: .25, ease: 'power1.in' }, at - .05)
        .fromTo(steps[to], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .35, ease: 'power2.out' }, at + .2);
    }
    swap(0, 1, 1); swap(1, 2, 2); swap(2, 3, 3);

    tl.fromTo('.step-bar i', { scaleX: 0 }, { scaleX: 1, duration: 4.5, ease: 'none' }, 0);
  }

  /* ------------------------------------------------------------------ *
   * Boot
   * ------------------------------------------------------------------ */
  function rebuild() {
    if (!motionOK) return;
    var y = window.scrollY;
    ctx.revert();
    qa('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
    ctx = gsap.context(function () { buildMotion(false); });
    ScrollTrigger.refresh();
    window.scrollTo(0, y);
  }

  function setLang(l) {
    if (l === lang) return;
    try { localStorage.setItem('dk-lang', l); } catch (e) { /* storage blocked */ }
    // text swap happens before rebuilding so heights are right
    var y = window.scrollY; // read before revert: removing pin spacers clamps scroll
    if (motionOK) ctx.revert();
    applyLang(l);
    if (motionOK) {
      qa('[data-count]').forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
      ctx = gsap.context(function () { buildMotion(false); });
      ScrollTrigger.refresh();
      window.scrollTo(0, y);
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    }
  }

  function bindUI() {
    qa('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // anchor links: use Lenis when active so the scroll stays smooth
    qa('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        var target = id === '#top' ? doc.body : q(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(id === '#top' ? 0 : target, { duration: 1.6, easing: function (t) { return 1 - Math.pow(1 - t, 4); } });
        else (id === '#top' ? window.scrollTo(0, 0) : target.scrollIntoView());
        if (history.replaceState) history.replaceState(null, '', id);
      });
    });

    // cursor spotlight on platform cards
    if (window.matchMedia('(hover: hover)').matches) {
      qa('.pillar').forEach(function (p) {
        p.addEventListener('pointermove', function (e) {
          var r = p.getBoundingClientRect();
          p.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          p.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });
    }

    var y = q('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  buildScene();
  applyLang(detectLang());
  bindUI();

  if (motionOK) {
    gsap.registerPlugin(ScrollTrigger);
    initSmoothScroll();
    ctx = gsap.context(function () { buildMotion(true); });
    var refresh = function () { ScrollTrigger.refresh(); };
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(refresh);
    window.addEventListener('load', refresh);
  }

  // expose for debugging only
  window.__dk = { setLang: setLang, rebuild: rebuild };
})();
