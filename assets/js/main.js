/* ==========================================================================
   MAIN — preloader, hero canvas, cockpit, contadores, reveal, navegación, cursor
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasIO = 'IntersectionObserver' in window;
  const pad2 = (n) => String(n).padStart(2, '0');

  /* ---------- Precarga ---------- */
  function initPreloader() {
    const pre = $('#preloader');
    if (!pre) { document.body.classList.add('is-loaded'); return; }
    const pct = $('#preloaderPct');
    const bar = $('#preloaderBar');
    let done = false;
    let raf = null;

    function finish() {
      if (done) return;
      done = true;
      if (raf) cancelAnimationFrame(raf);
      if (pct) pct.textContent = '100%';
      if (bar) bar.style.width = '100%';
      pre.classList.add('is-done');
      document.body.classList.add('is-loaded');
      document.dispatchEvent(new CustomEvent('portfolio:loaded'));
      window.setTimeout(() => { pre.style.display = 'none'; }, 600);
    }

    function run() {
      if (done) return;
      const start = performance.now();
      const duration = reduceMotion ? 0 : 240;
      function frame(now) {
        if (done) return;
        const p = duration > 0 ? Math.min(1, (now - start) / duration) : 1;
        const eased = 1 - Math.pow(1 - p, 3);
        const value = Math.round(eased * 100);
        if (pct) pct.textContent = value + '%';
        if (bar) bar.style.width = value + '%';
        if (p < 1) raf = requestAnimationFrame(frame);
        else finish();
      }
      raf = requestAnimationFrame(frame);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
    else run();
    window.setTimeout(finish, 1200);
  }

  function whenLoaded(fn) {
    if (document.body.classList.contains('is-loaded')) fn();
    else document.addEventListener('portfolio:loaded', fn, { once: true });
  }

  /* ---------- Hero: campo de puntos interactivo ---------- */
  function initCanvas() {
    const canvas = $('#heroCanvas');
    const hero = $('.hero');
    if (!canvas || !hero) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, spacing = 44;
    let dots = [];
    let raf = null;
    let visible = true;
    let dotColor = 'rgb(203, 213, 228)';
    let accentColor = 'rgb(200, 255, 61)';
    const mouse = { x: -9999, y: -9999, active: false };
    const ALPHA_BUCKETS = 5;
    let buckets = [];
    let bucketCounts = [];
    const accentDots = [];
    const FPS_INTERVAL = 1000 / 30;
    let lastDraw = -Infinity;

    function readColors() {
      const cs = getComputedStyle(document.documentElement);
      const base = cs.getPropertyValue('--canvas-rgb').trim() || '203, 213, 228';
      const accent = cs.getPropertyValue('--accent-rgb').trim() || '200, 255, 61';
      dotColor = 'rgb(' + base + ')';
      accentColor = 'rgb(' + accent + ')';
    }
    readColors();
    window.addEventListener('portfolio:themechange', () => {
      readColors();
      if (!raf && visible) start();
    });

    function build() {
      const rect = hero.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spacing = w < 700 ? 34 : 44;
      const cols = Math.ceil(w / spacing) + 2;
      const rows = Math.ceil(h / spacing) + 2;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) dots.push({ x: (c - 1) * spacing, y: (r - 1) * spacing });
      }
      buckets = Array.from({ length: ALPHA_BUCKETS }, () => new Float32Array(dots.length * 3));
      bucketCounts = new Array(ALPHA_BUCKETS).fill(0);
      lastDraw = -Infinity;
    }

    function draw(time) {
      raf = null;
      if (!visible) return;
      if (time - lastDraw < FPS_INTERVAL) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastDraw = time;
      const t = time * 0.001;
      ctx.clearRect(0, 0, w, h);
      for (let b = 0; b < ALPHA_BUCKETS; b++) bucketCounts[b] = 0;
      accentDots.length = 0;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const wave = Math.sin(d.x * 0.006 + t * 0.42 + d.y * 0.004) + Math.cos(d.y * 0.008 - t * 0.3 + d.x * 0.003);
        const ox = d.x + Math.sin(t * 0.28 + d.y * 0.011) * 7;
        const oy = d.y + wave * 7;
        let m = 0;
        if (mouse.active) {
          const dx = ox - mouse.x;
          const dy = oy - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 24025) m = Math.max(0, 1 - Math.sqrt(dist2) / 155);
        }
        if (m > 0.04) {
          accentDots.push(ox, oy, 1.05 + m * 2, Math.min(1, 0.11 + Math.max(0, wave) * 0.09 + m * 0.72));
          continue;
        }
        const alpha = 0.11 + Math.max(0, wave) * 0.09;
        let b = Math.floor(((alpha - 0.11) / 0.18) * (ALPHA_BUCKETS - 1));
        if (b < 0) b = 0; else if (b >= ALPHA_BUCKETS) b = ALPHA_BUCKETS - 1;
        const arr = buckets[b];
        const k = bucketCounts[b] * 3;
        arr[k] = ox; arr[k + 1] = oy; arr[k + 2] = 1.05;
        bucketCounts[b] += 1;
      }

      ctx.fillStyle = dotColor;
      for (let b = 0; b < ALPHA_BUCKETS; b++) {
        const count = bucketCounts[b];
        if (!count) continue;
        const arr = buckets[b];
        ctx.globalAlpha = 0.11 + (b / (ALPHA_BUCKETS - 1)) * 0.18;
        ctx.beginPath();
        for (let j = 0; j < count; j++) {
          const k = j * 3;
          const x = arr[k], y = arr[k + 1], r = arr[k + 2];
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (accentDots.length) {
        ctx.fillStyle = accentColor;
        for (let j = 0; j < accentDots.length; j += 4) {
          ctx.globalAlpha = accentDots[j + 3];
          ctx.beginPath();
          ctx.arc(accentDots[j], accentDots[j + 1], accentDots[j + 2], 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion && visible) raf = requestAnimationFrame(draw);
    }

    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; }
    function start() { stop(); raf = requestAnimationFrame(draw); }

    build();
    start();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => { build(); start(); }, 160);
    }, { passive: true });

    if (finePointer && !reduceMotion) {
      hero.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const rect = hero.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { mouse.active = false; });
    }

    if (hasIO && !reduceMotion) {
      new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting && entry.intersectionRatio > 0.05;
          if (visible) start(); else stop();
        });
      }, { threshold: [0, 0.05, 0.25] }).observe(hero);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { build(); start(); }).catch(() => {});
    }
  }

  /* ---------- Hero: gráfico de barras + tooltip ---------- */
  function initCockpit() {
    const barsEl = $('#bars');
    if (!barsEl) return;
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const budget = [90, 88, 92, 90, 86, 91, 88, 90, 86, 89, 87, 88];
    const real = [94, 92, 88, 84, 82, 80, 78, 76, 74, 73, 72, 71];
    const tip = $('#chartTip');
    const wrap = barsEl.parentElement;

    barsEl.innerHTML = months.map((m, i) => `
      <div class="bar-group" data-i="${i}" aria-hidden="true">
        <span class="bar bar--budget" style="--h:${budget[i]};--d:${(0.1 + i * 0.035).toFixed(2)}s"></span>
        <span class="bar bar--real" style="--h:${real[i]};--d:${(0.2 + i * 0.05).toFixed(2)}s"></span>
      </div>`).join('');

    if (!tip || !wrap) return;

    $$('.bar-group', barsEl).forEach((group) => {
      group.addEventListener('mouseenter', () => {
        const i = Number(group.dataset.i);
        const gRect = group.getBoundingClientRect();
        const wRect = wrap.getBoundingClientRect();
        const left = Math.min(Math.max(gRect.left - wRect.left + gRect.width / 2, 56), wRect.width - 56);
        tip.style.left = left + 'px';
        tip.innerHTML = `<b>${months[i]}</b> · real vs. presupuesto`;
        tip.classList.add('is-visible');
      });
      group.addEventListener('mouseleave', () => tip.classList.remove('is-visible'));
    });
  }

  /* ---------- Contadores ---------- */
  function initCounters() {
    const els = $$('[data-counter]');
    if (!els.length) return;

    function format(el, value) {
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      if (decimals > 0) return value.toFixed(decimals);
      return Math.round(value).toLocaleString('en-US');
    }

    function run(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseFloat(el.dataset.counter);
      if (!isFinite(target)) return;
      if (reduceMotion) { el.textContent = format(el, target); return; }
      const duration = target > 1000 ? 1900 : 1300;
      const start = performance.now();
      function frame(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = format(el, target * eased);
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = format(el, target);
      }
      requestAnimationFrame(frame);
    }

    if (!hasIO) { els.forEach(run); return; }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { run(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Reveal al hacer scroll ---------- */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!els.length) return;
    if (!hasIO || reduceMotion) {
      els.forEach((el) => { el.classList.add('is-visible'); el.removeAttribute('data-reveal'); });
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add('is-visible');
        obs.unobserve(el);
        window.setTimeout(() => el.removeAttribute('data-reveal'), 1500);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Header, progreso y navegación activa ---------- */
  function initNavigation() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
      if (header) {
        header.classList.toggle('is-scrolled', y > 40);
        if (!document.body.classList.contains('menu-open')) {
          if (y > 560 && y > lastY + 6) header.classList.add('is-hidden');
          else if (y < lastY - 6 || y < 180) header.classList.remove('is-hidden');
        }
      }
      lastY = y;
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();

    const navLinks = $$('.desktop-nav a[data-nav]');
    const map = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const sections = ['impacto', 'perfil', 'proyectos', 'experiencia', 'stack', 'contacto']
      .map((id) => document.getElementById(id)).filter(Boolean);

    if (hasIO && sections.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => a.classList.remove('is-active'));
          const link = map.get(entry.target.id);
          if (link) link.classList.add('is-active');
        });
      }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
      sections.forEach((s) => io.observe(s));
    }
  }

  /* ---------- Menú móvil ---------- */
  function initMenu() {
    const toggle = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;

    function setMenu(open, returnFocus) {
      toggle.classList.toggle('is-open', open);
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);
      document.body.classList.toggle('is-locked', open);
      if (open) {
        const header = $('#siteHeader');
        if (header) header.classList.remove('is-hidden');
        const first = $('a', menu);
        if (first) first.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'), false));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false, false)));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false, true);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && menu.classList.contains('is-open')) setMenu(false, false);
    }, { passive: true });
  }

  /* ---------- Cursor personalizado ---------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const cursor = $('#cursor');
    const ring = $('#cursorRing');
    const label = $('#cursorLabel');
    if (!cursor || !ring) return;

    let mx = window.innerWidth / 2, my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let shown = false, raf = null;

    function show() {
      if (shown) return;
      shown = true;
      document.body.classList.add('has-cursor');
      cursor.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      rx = mx; ry = my;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      cursor.style.opacity = '1';
      ring.style.opacity = '1';
    }
    function loop() {
      const dx = mx - rx;
      const dy = my - ry;
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rx += dx * 0.45;
        ry += dy * 0.45;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
        raf = requestAnimationFrame(loop);
      } else {
        rx = mx; ry = my;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        raf = null;
      }
    }

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!shown) show();
      cursor.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });

    let cursorState = null;
    function setCursorState(state, text) {
      const value = text || '';
      const key = state + '|' + value;
      if (key === cursorState) return;
      cursorState = key;
      ring.classList.toggle('is-link', state === 'link');
      ring.classList.toggle('is-active', state === 'active');
      if (label && label.textContent !== value) label.textContent = value;
    }
    document.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const target = e.target.closest ? e.target.closest('[data-cursor], a, button') : null;
      if (!target) { setCursorState('', ''); return; }
      const text = target.getAttribute('data-cursor');
      if (text) setCursorState('active', text);
      else setCursorState('link', '');
    }, { passive: true });

    document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { if (shown) { cursor.style.opacity = '1'; ring.style.opacity = '1'; } });
  }

  /* ---------- Botones magnéticos ---------- */
  function initMagnetic() {
    if (!finePointer || reduceMotion) return;
    $$('.magnetic').forEach((el) => {
      let rect = null;
      el.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        rect = el.getBoundingClientRect();
      });
      el.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        if (!rect) rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.28;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }, { passive: true });
      el.addEventListener('pointerleave', () => { rect = null; el.style.transform = ''; });
    });
  }

  /* ---------- Tilt del dashboard del hero ---------- */
  function initTilt() {
    if (!finePointer || reduceMotion) return;
    const visual = $('#heroVisual');
    const cockpit = $('#cockpit');
    if (!visual || !cockpit) return;
    let rect = null;
    let px = 0, py = 0;
    let raf = null;

    function apply() {
      raf = null;
      cockpit.style.transform = `rotateY(${(px * 8).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`;
    }

    visual.addEventListener('pointerenter', () => {
      rect = visual.getBoundingClientRect();
      cockpit.style.transition = 'transform 0.12s linear';
    });
    visual.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      if (!rect) rect = visual.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    visual.addEventListener('pointerleave', () => {
      rect = null;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      cockpit.style.transition = '';
      cockpit.style.transform = '';
    });
  }

  /* ---------- Init ---------- */
  initPreloader();
  initCanvas();
  initCockpit();
  initReveal();
  initNavigation();
  initMenu();
  // initCursor(); desactivado: se usa el cursor normal del sistema
  initMagnetic();
  initTilt();
  whenLoaded(initCounters);

  // Utilidades compartidas con interactions.js
  window.PortfolioUtils = { $, $$, reduceMotion, finePointer, hasIO, pad2, whenLoaded };
})();
