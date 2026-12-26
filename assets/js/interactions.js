/* ==========================================================================
   INTERACTIONS — pipeline, experiencia, casos de estudio, contacto
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const U = window.PortfolioUtils || {};
  const $ = U.$ || ((s, c = document) => c.querySelector(s));
  const $$ = U.$$ || ((s, c = document) => Array.from(c.querySelectorAll(s)));
  const reduceMotion = Boolean(U.reduceMotion);
  const pad2 = U.pad2 || ((n) => String(n).padStart(2, '0'));

  /* ---------- UI compartida: toast + portapapeles ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) { /* fallback abajo */ }
    }
    const area = document.createElement('textarea');
    const prevFocus = document.activeElement;
    area.value = text;
    area.setAttribute('readonly', '');
    area.setAttribute('aria-hidden', 'true');
    area.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;';
    document.body.appendChild(area);
    area.focus({ preventScroll: true });
    area.select();
    try { area.setSelectionRange(0, text.length); } catch (err) { /* noop */ }
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    area.remove();
    if (prevFocus && typeof prevFocus.focus === 'function') {
      try { prevFocus.focus({ preventScroll: true }); } catch (err) { /* noop */ }
    }
    return ok;
  }
  window.PortfolioUI = { showToast, copyText };

  /* ======================================================================
     PIPELINE — 4 etapas interactivas
     ====================================================================== */
  function vizIntegrate() {
    return `<svg viewBox="0 0 300 230" aria-hidden="true">
      <rect x="4" y="18" width="94" height="34" rx="9" class="viz-box"/><text x="51" y="39" text-anchor="middle" class="viz-label">SAP</text>
      <rect x="4" y="68" width="94" height="34" rx="9" class="viz-box"/><text x="51" y="89" text-anchor="middle" class="viz-label">ACCESS</text>
      <rect x="4" y="118" width="94" height="34" rx="9" class="viz-box"/><text x="51" y="139" text-anchor="middle" class="viz-label">SQL</text>
      <rect x="4" y="168" width="94" height="34" rx="9" class="viz-box"/><text x="51" y="189" text-anchor="middle" class="viz-label">EXCEL</text>
      <path d="M98 35 C146 35 142 115 168 115" class="viz-line viz-line--lime viz-dash"/>
      <path d="M98 85 C140 85 142 115 168 115" class="viz-line viz-line--lime viz-dash"/>
      <path d="M98 135 C140 135 142 115 168 115" class="viz-line viz-line--lime viz-dash"/>
      <path d="M98 185 C146 185 142 115 168 115" class="viz-line viz-line--lime viz-dash"/>
      <circle cx="222" cy="115" r="62" class="viz-ring viz-dash"/>
      <circle cx="222" cy="115" r="50" class="viz-box viz-box--lime"/>
      <circle cx="172" cy="115" r="4" class="viz-dot"/>
      <text x="222" y="106" text-anchor="middle" class="viz-label viz-label--dim">DATA</text>
      <text x="222" y="126" text-anchor="middle" class="viz-big viz-big--lime" style="font-size:19px">LIMPIA</text>
      <text x="222" y="143" text-anchor="middle" class="viz-label viz-label--dim" style="font-size:7px">1 FUENTE</text>
    </svg>`;
  }

  function vizModel() {
    return `<svg viewBox="0 0 300 230" aria-hidden="true">
      <line x1="150" y1="86" x2="150" y2="44" class="viz-line viz-line--lime"/>
      <line x1="150" y1="144" x2="150" y2="186" class="viz-line viz-line--lime"/>
      <line x1="96" y1="115" x2="78" y2="115" class="viz-line viz-line--lime"/>
      <line x1="204" y1="115" x2="222" y2="115" class="viz-line viz-line--lime"/>
      <rect x="108" y="10" width="84" height="34" rx="9" class="viz-box viz-box--blue"/><text x="150" y="31" text-anchor="middle" class="viz-label">TIEMPO</text>
      <rect x="100" y="186" width="100" height="34" rx="9" class="viz-box viz-box--blue"/><text x="150" y="207" text-anchor="middle" class="viz-label">MARCACIONES</text>
      <rect x="2" y="98" width="76" height="34" rx="9" class="viz-box viz-box--blue"/><text x="40" y="119" text-anchor="middle" class="viz-label">C. COSTO</text>
      <rect x="222" y="98" width="76" height="34" rx="9" class="viz-box viz-box--blue"/><text x="260" y="119" text-anchor="middle" class="viz-label">CONTRATISTA</text>
      <rect x="92" y="84" width="116" height="62" rx="14" class="viz-box viz-box--lime"/>
      <text x="150" y="109" text-anchor="middle" class="viz-label viz-label--lime">FACT COSTOS</text>
      <text x="150" y="126" text-anchor="middle" class="viz-label viz-label--dim">OPEX · SAP</text>
      <circle cx="150" cy="86" r="3.5" class="viz-dot"/><circle cx="150" cy="144" r="3.5" class="viz-dot"/>
      <circle cx="96" cy="115" r="3.5" class="viz-dot"/><circle cx="204" cy="115" r="3.5" class="viz-dot"/>
    </svg>`;
  }

  function vizAnalyze() {
    const xs = [46, 74, 102, 130, 158, 186, 214, 242];
    const hs = [112, 96, 102, 82, 72, 58, 64, 46];
    const bars = xs.map((x, i) => `<rect x="${x}" y="${190 - hs[i]}" width="16" height="${hs[i]}" rx="4" class="${i === 5 ? 'viz-bar viz-bar--lime' : 'viz-bar'}"/>`).join('');
    return `<svg viewBox="0 0 300 230" aria-hidden="true">
      <line x1="24" y1="190" x2="282" y2="190" class="viz-line"/>
      <line x1="24" y1="16" x2="24" y2="190" class="viz-line"/>
      <line x1="30" y1="74" x2="280" y2="74" class="viz-line viz-line--lime viz-dash"/>
      <text x="30" y="66" class="viz-label viz-label--lime" style="font-size:7.5px">PRESUPUESTO</text>
      ${bars}
      <path d="M228 54 L198 132" class="viz-line viz-line--lime"/>
      <circle cx="194" cy="132" r="4" class="viz-dot"/>
      <rect x="170" y="24" width="116" height="30" rx="9" class="viz-box viz-box--lime"/>
      <text x="228" y="43" text-anchor="middle" class="viz-label viz-label--lime">−12% ILUSTR.</text>
      <text x="150" y="220" text-anchor="middle" class="viz-label viz-label--dim" style="font-size:7.5px">DESVIACIÓN · INDUCTORES · AHORRO</text>
    </svg>`;
  }

  function vizDecide() {
    return `<svg viewBox="0 0 300 230" aria-hidden="true">
      <line x1="80" y1="50" x2="120" y2="80" class="viz-line viz-line--lime viz-dash"/>
      <line x1="220" y1="50" x2="180" y2="80" class="viz-line viz-line--lime viz-dash"/>
      <line x1="80" y1="182" x2="120" y2="152" class="viz-line viz-line--lime viz-dash"/>
      <line x1="220" y1="182" x2="180" y2="152" class="viz-line viz-line--lime viz-dash"/>
      <rect x="4" y="18" width="100" height="32" rx="9" class="viz-box"/><text x="54" y="38" text-anchor="middle" class="viz-label">COMITÉ</text>
      <rect x="196" y="18" width="100" height="32" rx="9" class="viz-box"/><text x="246" y="38" text-anchor="middle" class="viz-label">FINANZAS</text>
      <rect x="4" y="182" width="100" height="32" rx="9" class="viz-box"/><text x="54" y="202" text-anchor="middle" class="viz-label">OPERACIÓN</text>
      <rect x="196" y="182" width="100" height="32" rx="9" class="viz-box"/><text x="246" y="202" text-anchor="middle" class="viz-label">MEDICIÓN</text>
      <circle cx="150" cy="116" r="74" class="viz-ring viz-dash"/>
      <circle cx="150" cy="116" r="58" class="viz-box viz-box--lime"/>
      <text x="150" y="96" text-anchor="middle" class="viz-label viz-label--dim" style="font-size:7px">DECISIÓN</text>
      <text x="150" y="119" text-anchor="middle" class="viz-big viz-big--lime" style="font-size:20px">S/ 100K</text>
      <text x="150" y="135" text-anchor="middle" class="viz-label viz-label--dim" style="font-size:7px">EVITADOS</text>
    </svg>`;
  }

  function initPipeline() {
    const stages = DATA.pipeline || [];
    const tabs = $$('.pipe-step');
    const content = $('#pipeContent');
    const viz = $('#pipeViz');
    const panel = $('#pipe-panel');
    if (!stages.length || !tabs.length || !content || !viz || !panel) return;
    const visuals = { integrate: vizIntegrate, model: vizModel, analyze: vizAnalyze, decide: vizDecide };
    const total = pad2(stages.length);

    function render(index, animate) {
      const stage = stages[index];
      if (!stage) return;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle('is-active', active);
        tab.classList.toggle('is-done', i < index);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', 'pipe-tab-' + index);
      content.innerHTML = `<span class="pipe-panel__kicker mono">ETAPA ${stage.step} / ${total}</span>
        <h3>${stage.title}</h3>
        <p>${stage.text}</p>
        <div class="chip-row">${stage.chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>`;
      viz.innerHTML = visuals[stage.viz] ? visuals[stage.viz]() : '';
      if (animate && !reduceMotion) {
        [content, viz].forEach((el) => {
          el.classList.remove('is-switching');
          void el.offsetWidth;
          el.classList.add('is-switching');
        });
      }
    }

    tabs.forEach((tab, i) => tab.addEventListener('click', () => render(i, true)));
    tabs.forEach((tab, i) => {
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        if (next === null) return;
        e.preventDefault();
        render(next, true);
        tabs[next].focus();
      });
    });
    render(0, false);
  }

  /* ======================================================================
     EXPERIENCIA — timeline con detalle
     ====================================================================== */
  function initExperience() {
    const items = $$('.exp-item');
    const detail = $('#expDetail');
    const inner = $('#expDetailInner');
    const list = DATA.experience || [];
    if (!items.length || !detail || !inner || !list.length) return;
    const total = pad2(list.length);

    function render(index, animate) {
      const exp = list[index];
      if (!exp) return;
      items.forEach((item, i) => {
        const active = i === index;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });
      detail.setAttribute('aria-labelledby', 'exp-tab-' + index);
      inner.innerHTML = `
        <div class="exp-detail__top">
          <span class="exp-detail__index mono">${pad2(index + 1)} / ${total}</span>
          <span class="tag">${exp.current ? 'Actual' : 'Experiencia'}</span>
        </div>
        <h3 class="exp-detail__company">${exp.company}</h3>
        <p class="exp-detail__role">${exp.role}${exp.area ? ` <span>· ${exp.area}</span>` : ''}</p>
        <p class="exp-detail__period mono">${exp.period}</p>
        <p class="exp-detail__summary">${exp.summary}</p>
        <ul class="exp-detail__list">${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
        <div class="exp-detail__tags">${exp.tags.map((t) => `<span class="chip chip--dark">${t}</span>`).join('')}</div>`;
      if (animate && !reduceMotion) {
        inner.classList.remove('is-switching');
        void inner.offsetWidth;
        inner.classList.add('is-switching');
      }
    }

    function select(index) {
      render(index, true);
      if (window.matchMedia('(max-width: 960px)').matches) {
        window.setTimeout(() => {
          detail.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }, 80);
      }
    }

    items.forEach((item, i) => item.addEventListener('click', () => select(i)));
    items.forEach((item, i) => {
      item.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % items.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + items.length) % items.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = items.length - 1;
        if (next === null) return;
        e.preventDefault();
        render(next, true);
        items[next].focus();
      });
    });
    render(0, false);
  }

  /* ======================================================================
     PROYECTOS — casos de estudio en modal
     ====================================================================== */
  function initProjects() {
    const modal = $('#projectModal');
    const dialog = modal ? $('.modal__dialog', modal) : null;
    const content = $('#modalContent');
    const closeBtn = modal ? $('.modal__close', modal) : null;
    if (!modal || !dialog || !content || !closeBtn) return;

    const projects = DATA.projects || {};
    const keys = Object.keys(projects);
    if (!keys.length) return;
    const regions = [$('#main'), $('#siteHeader'), $('.footer'), $('.ticker')].filter(Boolean);
    let lastFocused = null;
    let currentKey = null;

    $$('.project__overlay').forEach((btn) => btn.setAttribute('data-cursor', 'VER CASO'));

    function caseHTML(p, key) {
      const idx = keys.indexOf(key);
      const prev = projects[keys[(idx - 1 + keys.length) % keys.length]];
      const next = projects[keys[(idx + 1) % keys.length]];
      return `<div class="case" data-case="${key}">
        <header class="case__hero" data-num="${p.num}">
          <div class="case__top mono"><span>CASO ${p.num} / ${p.company}</span><span>${p.year}</span></div>
          <h2 id="modalTitle">${p.title}</h2>
          <p class="case__lead">${p.lead}</p>
          <div class="case__tags">${p.tags.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        </header>
        <div class="case__metrics">
          ${p.metrics.map((m) => `<div class="case__metric"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('')}
        </div>
        <div class="case__body">
          <div class="case__main">
            <h3><span>01</span> El reto</h3><p>${p.challenge}</p>
            <h3><span>02</span> Qué hice</h3><ul>${p.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
            <h3><span>03</span> Impacto</h3><p>${p.impact}</p>
            ${p.evidence ? `<h3><span>04</span> Evidencia</h3>
              <p class="case__evidence-status">${p.evidence.status}</p>
              <p>${p.evidence.note}</p>
              <p class="case__evidence-links">${(p.evidence.links || []).map((link) => link.type === 'file'
                ? `<a href="${link.path}">${link.label}</a>`
                : `<a href="${link.path}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
              ).join(' · ')}</p>` : ''}
          </div>
          <aside class="case__aside">
            <div><span class="mono">Rol</span><p>${p.role}</p></div>
            <div><span class="mono">Contexto</span><p>${p.context}</p></div>
            <div><span class="mono">Herramientas</span><div class="case__tools">${p.tools.map((t) => `<span class="chip">${t}</span>`).join('')}</div></div>
            <blockquote>“${p.quote}”</blockquote>
          </aside>
        </div>
        <div class="case__foot">
          <div class="case__foot-actions">
            <button class="btn btn--lime" type="button" data-close-modal><span>Cerrar caso</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
            <a class="btn btn--ghost" href="#contacto" data-close-modal><span>Hablemos de tu reto</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m0 0-6-6m6 6-6 6"/></svg></a>
            <button class="btn btn--ghost case__share" type="button" data-share-case>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.2 1.2M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.2-1.2"/></svg>
              <span>Copiar enlace</span>
            </button>
          </div>
          <div class="case__pager" role="group" aria-label="Navegar entre casos de estudio">
            <button class="case__pager-btn" type="button" data-case-prev aria-label="Caso anterior: ${prev.title}" title="Anterior: ${prev.title}">←</button>
            <span class="case__pager-count mono" aria-live="polite">${pad2(idx + 1)} / ${pad2(keys.length)}</span>
            <button class="case__pager-btn" type="button" data-case-next aria-label="Caso siguiente: ${next.title}" title="Siguiente: ${next.title}">→</button>
          </div>
        </div>
        <p class="case__hint mono">Usa ← → para cambiar de caso · Esc para cerrar · Enlace directo: #caso-${key}</p>
      </div>`;
    }

    function setHash(key, mode) {
      const hash = '#caso-' + key;
      if (location.hash === hash) return;
      const url = location.pathname + location.search + hash;
      if (mode === 'push') history.pushState({ case: key }, '', url);
      else history.replaceState({ case: key }, '', url);
    }

    function openModal(key, opts) {
      const project = projects[key];
      if (!project) return;
      const o = opts || {};
      const wasOpen = modal.classList.contains('is-open');
      if (!wasOpen) lastFocused = document.activeElement;
      currentKey = key;
      content.innerHTML = caseHTML(project, key);
      content.scrollTop = 0;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked', 'modal-open');
      regions.forEach((r) => { r.inert = true; });
      if (o.pushHistory) setHash(key, 'push');
      else if (o.replaceHistory) setHash(key, 'replace');
      if (o.focus !== false) window.setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
    }

    function closeModal(restoreFocus, updateHistory) {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked', 'modal-open');
      regions.forEach((r) => { r.inert = false; });
      currentKey = null;
      if (updateHistory && location.hash.indexOf('#caso-') === 0) {
        history.replaceState(null, '', location.pathname + location.search + '#proyectos');
      }
      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus({ preventScroll: true });
      }
    }

    function navigate(delta, focusTarget) {
      if (!currentKey) return;
      const idx = keys.indexOf(currentKey);
      if (idx === -1) return;
      const nextKey = keys[(idx + delta + keys.length) % keys.length];
      openModal(nextKey, { replaceHistory: true, focus: false });
      const target = focusTarget === 'prev'
        ? $('[data-case-prev]', content)
        : focusTarget === 'next'
          ? $('[data-case-next]', content)
          : closeBtn;
      if (target) target.focus({ preventScroll: true });
    }

    function syncFromHash() {
      const match = location.hash.match(/^#caso-([a-z0-9-]+)$/i);
      const key = match && projects[match[1]] ? match[1] : null;
      if (key) {
        if (currentKey !== key) openModal(key, { focus: true });
      } else if (modal.classList.contains('is-open')) {
        closeModal(false, false);
      }
    }

    function focusables() {
      return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
    }

    document.addEventListener('click', (e) => {
      const opener = e.target.closest('.project__overlay');
      if (opener) {
        e.preventDefault();
        openModal(opener.dataset.project, { pushHistory: true, focus: true });
        return;
      }
      if (!modal.classList.contains('is-open')) return;
      const pager = e.target.closest('[data-case-prev], [data-case-next]');
      if (pager && modal.contains(pager)) {
        const isPrev = pager.hasAttribute('data-case-prev');
        navigate(isPrev ? -1 : 1, isPrev ? 'prev' : 'next');
        return;
      }
      const share = e.target.closest('[data-share-case]');
      if (share && modal.contains(share)) {
        const url = new URL(location.href);
        url.hash = '#caso-' + currentKey;
        copyText(url.toString()).then((ok) => {
          showToast(ok ? 'Enlace del caso copiado ✓' : 'Copia el enlace desde la barra de direcciones');
          const label = $('span', share);
          if (ok && label) {
            const original = label.textContent;
            label.textContent = '¡Copiado!';
            window.setTimeout(() => { label.textContent = original; }, 2000);
          }
        });
        return;
      }
      const closer = e.target.closest('[data-close-modal]');
      if (closer && modal.contains(closer)) {
        const viaLink = closer.tagName === 'A';
        closeModal(!viaLink, !viaLink);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeModal(true, true); return; }
      if (e.key === 'ArrowLeft' && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        navigate(-1, 'prev');
        return;
      }
      if (e.key === 'ArrowRight' && !e.altKey && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        navigate(1, 'next');
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    syncFromHash();
  }

  /* ======================================================================
     HERO — streams de marcaciones, ticker, reloj, copiar correo, toast
     ====================================================================== */
  function initStreams() {
    const left = $('#streamLeft');
    const right = $('#streamRight');
    if (!left || !right) return;
    const rowsA = [['07:02:14', 'T1'], ['07:03:41', 'T1'], ['14:58:03', 'T2'], ['15:01:27', 'T2'], ['22:56:48', 'T3'], ['23:04:12', 'T3']];
    const rowsB = [['07:00', 'SOL.'], ['07:10', 'SOL.'], ['15:00', 'SOL.'], ['15:05', 'SOL.'], ['23:00', 'SOL.'], ['23:10', 'SOL.']];
    const build = (rows) => rows.map((r, i) => `<div class="match__row${i % 3 === 1 ? ' is-match' : ''}"><span>${r[0]}</span><span>${r[1]}</span></div>`).join('');
    left.innerHTML = build(rowsA) + build(rowsA);
    right.innerHTML = build(rowsB) + build(rowsB);
  }

  function initTicker() {
    const track = $('#tickerTrack');
    if (track) track.innerHTML += track.innerHTML;
  }

  function initClock() {
    const el = $('#limaTime');
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
    if (!el) return;
    function update() {
      try {
        el.textContent = new Intl.DateTimeFormat('es-PE', {
          timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(new Date());
      } catch (err) {
        el.textContent = new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
      }
    }
    update();
    window.setInterval(update, 30000);
  }

  function initCopy() {
    const btn = $('#copyEmail');
    if (!btn) return;
    const label = $('span', btn);
    let labelTimer = null;

    btn.addEventListener('click', async () => {
      const email = btn.dataset.copy || 'fabianurteaga1808@gmail.com';
      const ok = await copyText(email);
      showToast(ok ? 'Correo copiado ✓' : 'Escríbeme a ' + email);
      if (ok && label) {
        label.textContent = '¡Copiado!';
        window.clearTimeout(labelTimer);
        labelTimer = window.setTimeout(() => { label.textContent = 'Copiar correo'; }, 2200);
      }
    });
  }

  /* ---------- Init ---------- */
  initPipeline();
  initExperience();
  initProjects();
  initStreams();
  initTicker();
  initClock();
  initCopy();
})();
