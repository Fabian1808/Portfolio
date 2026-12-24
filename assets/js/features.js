/* ==========================================================================
   FEATURES — filtros, vista previa CV, apariencia, demo, acciones y tour
   ========================================================================== */
(function () {
  'use strict';

  const U = window.PortfolioUtils || {};
  const $ = U.$ || ((s, c = document) => c.querySelector(s));
  const $$ = U.$$ || ((s, c = document) => Array.from(c.querySelectorAll(s)));
  const reduceMotion = Boolean(U.reduceMotion);
  const pad2 = U.pad2 || ((n) => String(n).padStart(2, '0'));
  const UI = window.PortfolioUI || {};

  function showToast(message) {
    if (UI.showToast) { UI.showToast(message); return; }
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    window.setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  async function copyText(text) {
    if (UI.copyText) return UI.copyText(text);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) { /* fallback abajo */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    area.remove();
    return ok;
  }

  const store = {
    get(key, fallback) {
      try {
        const value = window.localStorage.getItem(key);
        return value === null ? fallback : value;
      } catch (err) { return fallback; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (err) { /* sin persistencia */ }
    }
  };

  const norm = (value) => (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  /* ======================================================================
     1. FILTROS — repositorios GitHub + certificaciones
     ====================================================================== */
  function setChipState(chips, activeChip) {
    chips.forEach((chip) => {
      const on = chip === activeChip;
      chip.classList.toggle('is-active', on);
      chip.setAttribute('aria-pressed', String(on));
    });
  }

  function initRepoFilter() {
    const bar = $('[data-filter="repos"]');
    if (!bar) return;
    const input = $('[data-filter-input]', bar);
    const chips = $$('[data-filter-value]', bar);
    const items = $$('.gh-grid .repo');
    const grid = $('.gh-grid');
    const count = $('#repoCount');
    const empty = $('#repoEmpty');
    if (!input || !items.length) return;
    let active = 'all';

    function apply() {
      const query = norm(input.value.trim());
      let visible = 0;
      items.forEach((item) => {
        const tags = (item.dataset.repoTags || '').toLowerCase();
        const text = norm(item.textContent + ' ' + tags);
        const okTag = active === 'all' || tags.split(/\s+/).indexOf(active) !== -1;
        const okQuery = !query || text.indexOf(query) !== -1;
        const show = okTag && okQuery;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = visible + ' de ' + items.length + ' repositorios';
      if (empty) empty.hidden = visible !== 0;
      if (grid) grid.classList.toggle('is-empty', visible === 0);
      bar.classList.toggle('is-filtering', active !== 'all' || query.length > 0);
    }

    chips.forEach((chip) => chip.addEventListener('click', () => {
      active = chip.dataset.filterValue || 'all';
      setChipState(chips, chip);
      apply();
    }));
    input.addEventListener('input', apply);
    if (empty) {
      empty.addEventListener('click', (e) => {
        if (!e.target.closest('[data-filter-clear]')) return;
        active = 'all';
        input.value = '';
        setChipState(chips, chips.find((c) => c.dataset.filterValue === 'all'));
        apply();
        input.focus();
      });
    }
    apply();
  }

  function initCertFilter() {
    const bar = $('[data-filter="certs"]');
    if (!bar) return;
    const input = $('[data-filter-input]', bar);
    const chips = $$('[data-filter-value]', bar);
    const groups = $$('.cert-group');
    const items = $$('.cert-item');
    const count = $('#certCount');
    const empty = $('#certEmpty');
    if (!input || !items.length) return;
    let active = 'all';

    groups.forEach((group) => {
      const num = $('.cert-group__num', group);
      if (num) group.dataset.total = num.textContent.trim();
    });

    function apply() {
      const query = norm(input.value.trim());
      const filtering = active !== 'all' || query.length > 0;
      let visibleTotal = 0;
      groups.forEach((group) => {
        const groupKey = group.dataset.certGroup || '';
        const groupAllowed = active === 'all' || groupKey === active;
        const groupItems = $$('.cert-item', group);
        let groupVisible = 0;
        groupItems.forEach((item) => {
          const okQuery = !query || norm(item.textContent).indexOf(query) !== -1;
          const show = groupAllowed && okQuery;
          item.hidden = !show;
          if (show) { groupVisible += 1; visibleTotal += 1; }
        });
        group.hidden = groupVisible === 0;
        const num = $('.cert-group__num', group);
        if (num) {
          const total = group.dataset.total || num.textContent;
          num.textContent = filtering ? pad2(groupVisible) + '/' + total : total;
        }
      });
      if (count) count.textContent = visibleTotal + ' de ' + items.length + ' certificaciones';
      if (empty) empty.hidden = visibleTotal !== 0;
      bar.classList.toggle('is-filtering', filtering);
    }

    chips.forEach((chip) => chip.addEventListener('click', () => {
      active = chip.dataset.filterValue || 'all';
      setChipState(chips, chip);
      apply();
    }));
    input.addEventListener('input', apply);
    if (empty) {
      empty.addEventListener('click', (e) => {
        if (!e.target.closest('[data-filter-clear]')) return;
        active = 'all';
        input.value = '';
        setChipState(chips, chips.find((c) => c.dataset.filterValue === 'all'));
        apply();
        input.focus();
      });
    }
    apply();
  }

  /* ======================================================================
     3. VISTA PREVIA DEL CV — modal accesible
     ====================================================================== */
  const CV_URL = 'assets/CV_Fabian_Urteaga_Ramirez.docx';
  const CV_PDF = 'CV_Fabian_Urteaga_Ramirez.pdf';

  function cvHTML() {
    return `
      <article class="cv-sheet">
        <header class="cv-sheet__top">
          <div>
            <p class="mono cv-sheet__kicker">Vista previa · Currículum</p>
            <h2 id="cvModalTitle">Fabian Urteaga Ramírez</h2>
            <p class="cv-sheet__role">Analista de Datos · Control de Costos y Presupuestos · Business Intelligence</p>
            <p class="cv-sheet__contact mono">Lima, Perú · +51 945 497 604 · fabianurteaga1808@gmail.com</p>
          </div>
          <div class="cv-sheet__actions">
            <a class="btn btn--lime btn--sm" href="${CV_PDF}" download>
              <span>Descargar PDF</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16"/></svg>
            </a>
            <a class="btn btn--ghost btn--sm" href="${CV_URL}" download>
              <span>Descargar .docx</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16"/></svg>
            </a>
          </div>
        </header>
        <p class="cv-sheet__note">Vista previa web del currículum. Descarga el PDF o el archivo Word para la versión completa.</p>

        <div class="cv-grid">
          <section class="cv-block cv-block--wide">
            <h3 class="mono">Perfil profesional</h3>
            <p>Ingeniero Industrial titulado (décimo superior, UTP), con diplomado en Analítica de Datos (ESAN) y 2.5 años de experiencia en análisis de datos, Business Intelligence y control de gestión en minería (Nexa Resources) y operaciones (OCA Global, Dominion). Integro, depuro y modelo datos con SQL, Python y Power Query, construyo dashboards en Power BI y automatizo reportes con Power Automate. Analizo desviaciones frente a lo presupuestado, costos unitarios y productividad con datos de SAP, y cuento con experiencia en indicadores HSE.</p>
            <p class="cv-sheet__highlight"><strong>Resultado en Nexa:</strong> dashboards que sustentaron un plan de 16% de reducción de costos y S/ 3 a 4.5 millones de ahorro estimado. Disponibilidad para campamento minero (8×6, 4×3, 14×7 u otros sistemas) o remoto.</p>
          </section>

          <section class="cv-block">
            <h3 class="mono">Competencias clave</h3>
            <ul class="cv-list">
              <li><strong>Ingeniería y gobernanza de datos:</strong> ETL con SQL (Azure SQL, BigQuery), Python (pandas, numpy) y Power Query; calidad, trazabilidad y auditoría de bases.</li>
              <li><strong>Business Intelligence:</strong> Power BI (modelado, DAX, dashboards), Power Pivot, cubos de datos, Looker Studio y Excel avanzado.</li>
              <li><strong>Análisis de desempeño:</strong> real vs. presupuesto, tendencias, causas de desviación, conciliación de registros, forecast mensual y modelos estadísticos y de pronóstico con Python.</li>
              <li><strong>ERP, costos y presupuesto:</strong> SAP FICO, FM y PS (OC y HES), costos unitarios, OPEX/CAPEX, inventarios y valorización de contratistas.</li>
              <li><strong>Automatización:</strong> Power Automate, Power Apps, Dataverse, AppSheet y VBA; asistentes de IA como apoyo en análisis, SQL y DAX, con validación de resultados.</li>
              <li><strong>HSE y operación:</strong> consolidación y seguimiento de indicadores HSE, inspecciones en campo y presentación de resultados a comités.</li>
            </ul>
          </section>

          <section class="cv-block">
            <h3 class="mono">Logros clave</h3>
            <ul class="cv-list cv-list--check">
              <li>16% de reducción de costos y S/ 3 a 4.5 millones de ahorro total estimado en Nexa Resources, con 3 dashboards de uso diario.</li>
              <li>S/ 250,000 evitados en horas extras en 2026 al reconciliar más de 180,000 marcaciones de molinetes.</li>
              <li>Reportes de control de costos reducidos de 4 horas a 20 minutos.</li>
              <li>Más de S/ 150,000 evitados al validar costos y valorizaciones en salidas de almacén.</li>
              <li>ETL en Python de 2 bases Access con más de 2 millones de filas y seguimiento en línea en Power BI.</li>
            </ul>
          </section>

          <section class="cv-block cv-block--full">
            <h3 class="mono">Proyectos verificados en GitHub</h3>
            <ul class="cv-list cv-list--check">
              <li><strong>mining-cost-control:</strong> simulación end-to-end de costos mineros con datos sintéticos (presupuesto OPEX/CAPEX, forecast con backtesting, costos unitarios y contratistas); 10 páginas Streamlit, 43 tests y CI.</li>
              <li><strong>Maintenance-planning-control-tower:</strong> torre de control de mantenimiento inspirada en SAP PM con KPIs de confiabilidad, backlog, parada mayor y tablero Power BI de 6 páginas; SQLite/SQL, 42 controles de calidad, 6 tests y CI.</li>
              <li><strong>Analisis_Financiero_Integral_SEC:</strong> 25,8 millones de hechos XBRL de la SEC (2025Q1–2026Q3) en DuckDB para analizar crecimiento, rentabilidad y riesgo; notebook ejecutado y tests de integridad.</li>
              <li><strong>SLA_anomalias_y_forecast:</strong> diagnóstico de SLA sobre 2.330 tickets con detección de anomalías y proyección a 8 semanas con backtesting; notebook ejecutado sin errores (21 celdas) y CI.</li>
            </ul>
          </section>

          <section class="cv-block cv-block--full">
            <h3 class="mono">Experiencia profesional</h3>
            <div class="cv-jobs">
              <div class="cv-job">
                <div class="cv-job__head"><strong>Nexa Resources</strong><span class="mono">Jun 2026 — Actualidad</span></div>
                <p class="cv-job__role">Practicante de Business Intelligence · Costos y Presupuesto</p>
                <ul class="cv-list">
                  <li>Integro presupuesto, costos, horas extras y marcaciones en 3 dashboards de Power BI y Power Pivot de uso diario; sustentaron el plan de reducción de costos (16% y S/ 3–4.5 M de ahorro total estimado).</li>
                  <li>Construí el flujo de extracción, limpieza, transformación y conciliación de más de 180,000 marcaciones de molinetes (Power Query, Python y Power BI): la revisión pasó de horas a minutos y se evitaron S/ 250,000 en 2026.</li>
                  <li>Automaticé los reportes de control de costos con Power Query, Power Apps y Power Automate, reduciendo su elaboración de 4 horas a 20 minutos.</li>
                  <li>Analizo a diario lo ejecutado contra el presupuesto (base de S/ 10 millones y US$ 7 millones): tendencias, desviaciones, inductores de costo y oportunidades de ahorro.</li>
                  <li>Diseñé e implementé el control automatizado de salidas de almacén: más de S/ 150,000 evitados al validar costos y valorizaciones.</li>
                  <li>Formulo el presupuesto OPEX y CAPEX y el forecast mensual; diseño la arquitectura de tablas del Sistema Central de Contratos (Power Apps).</li>
                </ul>
              </div>
              <div class="cv-job">
                <div class="cv-job__head"><strong>OCA Global</strong><span class="mono">Ene 2026 — Jun 2026</span></div>
                <p class="cv-job__role">Analista de Control de Gestión</p>
                <ul class="cv-list">
                  <li>Extraje y estructuré datos de SAP (materiales, consumos e inventarios) para construir dashboards y reportes trazables.</li>
                  <li>Analicé el costo del tiempo improductivo de cuadrillas detenidas por demoras del almacén y sustenté mejoras de abastecimiento.</li>
                  <li>Consolidé la información de las áreas para el presupuesto anual, analicé gasto vs. presupuesto y flujo de caja, y ejecuté el cierre de mes.</li>
                </ul>
              </div>
              <div class="cv-job">
                <div class="cv-job__head"><strong>Dominion</strong><span class="mono">Oct 2025 — Ene 2026</span></div>
                <p class="cv-job__role">Analista de Operaciones y Control de Costos</p>
                <ul class="cv-list">
                  <li>Estructuré datos de headcount y horas hombre en indicadores de productividad y costo unitario.</li>
                  <li>Analicé costos y consumos por centro de costo (real vs. presupuesto), identificando desviaciones; revisé estado de resultados y flujo de caja operativo.</li>
                  <li>Consolidé planes y controles de contratistas y apoyé el cierre de mes con reportes trazables.</li>
                </ul>
              </div>
              <div class="cv-job">
                <div class="cv-job__head"><strong>OCA Global</strong><span class="mono">May 2025 — Oct 2025</span></div>
                <p class="cv-job__role">Asistente de Análisis de Datos HSE</p>
                <ul class="cv-list">
                  <li>Depuré, consolidé y analicé bases de indicadores de desempeño HSE en Excel y elaboré reportes de seguimiento.</li>
                  <li>Cuantifiqué el valor económico de EPP, cartón y materiales reciclados para reportes de sostenibilidad.</li>
                  <li>Desarrollé proyectos personales en Python sobre riesgos de seguridad: detección de somnolencia, velocidad de maquinarias y proximidad.</li>
                </ul>
              </div>
              <div class="cv-job">
                <div class="cv-job__head"><strong>OCA Global</strong><span class="mono">Jun 2024 — May 2025</span></div>
                <p class="cv-job__role">Practicante de Control de Gestión</p>
                <ul class="cv-list">
                  <li>Transformé datos con Power Query y Excel avanzado para elaborar reportes de gestión.</li>
                  <li>Analicé datos de costos, recursos y procesos para detectar oportunidades de mejora y di seguimiento a inspecciones operativas en campo.</li>
                </ul>
              </div>
              <div class="cv-job">
                <div class="cv-job__head"><strong>OCA Global</strong><span class="mono">Dic 2022 — Mar 2023</span></div>
                <p class="cv-job__role">Operador de Logística</p>
                <ul class="cv-list">
                  <li>Controlé datos de inventario (ingresos, salidas y stock) con registros trazables y coordiné almacenamiento, pedidos y despacho de mercancías.</li>
                  <li>Gestioné y verifiqué la documentación de transporte, despacho y almacenamiento.</li>
                </ul>
              </div>
            </div>
          </section>

          <section class="cv-block">
            <h3 class="mono">Formación académica</h3>
            <ul class="cv-list">
              <li><strong>Universidad Tecnológica del Perú (UTP):</strong> Titulado en Ingeniería Industrial, décimo superior.</li>
              <li><strong>ESAN Graduate School of Business:</strong> Diplomado en Analítica de Datos.</li>
              <li><strong>Certificaciones destacadas:</strong> Power BI Avanzado (IBM), SQL Avanzado (HackerRank), Python Avanzado (freeCodeCamp), Data Analytics (DataCamp), Excel Avanzado (Udemy).</li>
            </ul>
          </section>

          <section class="cv-block">
            <h3 class="mono">Herramientas e idiomas</h3>
            <ul class="cv-list">
              <li><strong>Herramientas:</strong> Power BI (DAX), SQL, Python (pandas, numpy, Polars), DuckDB, Power Query, Power Automate, Excel avanzado y VBA, SAP (FICO, FM, PS; OC y HES), sistemas de almacén, Looker Studio, Power Apps, AppSheet y Access.</li>
              <li><strong>Idiomas:</strong> español (nativo), inglés (avanzado).</li>
            </ul>
          </section>
        </div>

        <footer class="cv-sheet__foot">
          <p class="mono">Portafolio: fabian1808.github.io/Portfolio/ · LinkedIn: /in/fabian-urteaga-ramirez-454750252</p>
          <div class="cv-sheet__foot-actions">
            <a class="btn btn--lime btn--sm" href="${CV_PDF}" download><span>Descargar CV (PDF)</span></a>
            <a class="btn btn--ghost btn--sm" href="${CV_URL}" download><span>Descargar CV (.docx)</span></a>
            <a class="btn btn--ghost btn--sm" href="mailto:fabianurteaga1808@gmail.com?subject=Oportunidad%20laboral%20%E2%80%94%20Fabian%20Urteaga"><span>Escribir correo</span></a>
          </div>
        </footer>
      </article>`;
  }

  function initCvPreview() {
    const modal = $('#cvModal');
    const dialog = modal ? $('.modal__dialog', modal) : null;
    const content = $('#cvPreview');
    const closeBtn = modal ? $('.modal__close', modal) : null;
    if (!modal || !dialog || !content || !closeBtn) return;
    content.innerHTML = cvHTML();
    const regions = [$('#main'), $('#siteHeader'), $('.footer'), $('.ticker')].filter(Boolean);
    let lastFocused = null;

    function openCv() {
      if (document.body.classList.contains('menu-open')) {
        const toggle = $('#menuToggle');
        if (toggle) toggle.click();
      }
      lastFocused = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked', 'modal-open');
      regions.forEach((r) => { r.inert = true; });
      content.scrollTop = 0;
      window.setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
    }

    function closeCv(restoreFocus) {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked', 'modal-open');
      regions.forEach((r) => { r.inert = false; });
      if (restoreFocus && lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus({ preventScroll: true });
      }
    }

    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-open-cv]');
      if (opener) {
        e.preventDefault();
        openCv();
        return;
      }
      const closer = e.target.closest('[data-close-cv]');
      if (closer && modal.contains(closer)) {
        e.preventDefault();
        closeCv(true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closeCv(true); return; }
      if (e.key !== 'Tab') return;
      const list = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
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
  }

  /* ======================================================================
     4. TEMA Y ACENTO — localStorage + prefers-color-scheme
     ====================================================================== */
  function initTheme() {
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const toggle = $('#appearanceToggle');
    const panel = $('#appearancePanel');
    const themeButtons = $$('[data-theme-set]');
    const accentButtons = $$('[data-accent-set]');
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const THEMES = ['auto', 'light', 'dark'];
    const ACCENTS = ['lime', 'sky', 'coral', 'amber'];
    const accentNames = { lime: 'lima', sky: 'cielo', coral: 'coral', amber: 'ámbar' };

    function resolve(pref) {
      return pref === 'auto' ? (mq.matches ? 'light' : 'dark') : pref;
    }

    function syncButtons(pref, accent) {
      themeButtons.forEach((btn) => {
        const on = btn.dataset.themeSet === pref;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
      accentButtons.forEach((btn) => {
        const on = btn.dataset.accentSet === accent;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });
    }

    function applyTheme(pref, opts) {
      const o = opts || {};
      const value = THEMES.indexOf(pref) !== -1 ? pref : 'auto';
      const resolved = resolve(value);
      root.dataset.themePref = value;
      root.dataset.theme = resolved;
      if (o.persist !== false) store.set('portfolio-theme', value);
      if (meta) meta.setAttribute('content', resolved === 'light' ? '#f1efe8' : '#07090c');
      syncButtons(value, root.dataset.accent || 'lime');
      window.dispatchEvent(new CustomEvent('portfolio:themechange', {
        detail: { theme: resolved, pref: value }
      }));
      if (o.announce) {
        const msg = value === 'auto'
          ? 'Tema automático según tu sistema'
          : (resolved === 'light' ? 'Tema claro activado' : 'Tema oscuro activado');
        showToast(msg);
      }
    }

    function applyAccent(accent, opts) {
      const o = opts || {};
      const value = ACCENTS.indexOf(accent) !== -1 ? accent : 'lime';
      root.dataset.accent = value;
      if (o.persist !== false) store.set('portfolio-accent', value);
      syncButtons(root.dataset.themePref || 'auto', value);
      window.dispatchEvent(new CustomEvent('portfolio:themechange', {
        detail: { theme: root.dataset.theme, pref: root.dataset.themePref }
      }));
      if (o.announce) showToast('Acento ' + (accentNames[value] || value) + ' activado');
    }

    const storedPref = store.get('portfolio-theme', 'auto');
    const initialPref = THEMES.indexOf(root.dataset.themePref) !== -1
      ? root.dataset.themePref
      : (THEMES.indexOf(storedPref) !== -1 ? storedPref : 'auto');
    const initialAccent = ACCENTS.indexOf(root.dataset.accent) !== -1 ? root.dataset.accent : 'lime';
    applyTheme(initialPref, { persist: false });
    applyAccent(initialAccent, { persist: false });

    themeButtons.forEach((btn) => btn.addEventListener('click', () => {
      applyTheme(btn.dataset.themeSet, { announce: true });
    }));
    accentButtons.forEach((btn) => btn.addEventListener('click', () => {
      applyAccent(btn.dataset.accentSet, { announce: true });
    }));

    const onSystemChange = () => {
      if ((root.dataset.themePref || 'auto') === 'auto') applyTheme('auto', { persist: false });
    };
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onSystemChange);
    else if (typeof mq.addListener === 'function') mq.addListener(onSystemChange);

    if (!toggle || !panel) return;

    function setPanel(open, focusFirst) {
      toggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      toggle.classList.toggle('is-active', open);
      if (open && focusFirst) {
        const first = $('button', panel);
        if (first) window.setTimeout(() => first.focus({ preventScroll: true }), 30);
      }
    }

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = panel.hidden;
      setPanel(open, open);
    });
    panel.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('click', (e) => {
      if (panel.hidden) return;
      if (e.target.closest('#appearancePanel') || e.target.closest('#appearanceToggle')) return;
      setPanel(false, false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        setPanel(false, false);
        toggle.focus({ preventScroll: true });
      }
    });
    const header = $('#siteHeader');
    if (header && 'MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (header.classList.contains('is-hidden') && !panel.hidden) setPanel(false, false);
      });
      mo.observe(header, { attributes: true, attributeFilter: ['class'] });
    }
  }

  /* ======================================================================
     5. MINI-DEMO — presupuesto vs. real con sliders
     ====================================================================== */
  function initBudgetDemo() {
    const budget = $('#demoBudget');
    const overtime = $('#demoOvertime');
    const control = $('#demoControlRate');
    if (!budget || !overtime || !control) return;

    const budgetOut = $('#demoBudgetOut');
    const overtimeOut = $('#demoOvertimeOut');
    const controlOut = $('#demoControlRateOut');
    const barBudget = $('#demoBarBudget');
    const barNoControl = $('#demoBarNoControl');
    const barWithControl = $('#demoBarWithControl');
    const barNoControlWrap = $('#demoBarNoControlWrap');
    const barWithControlWrap = $('#demoBarWithControlWrap');
    const savingEl = $('#demoSaving');
    const driftEl = $('#demoDrift');
    const barsRegion = $('.budget-demo__bars');
    const inputs = [budget, overtime, control];

    const fmtM = (value) => Number(value.toFixed(2)).toLocaleString('en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2
    });

    function setFill(input) {
      const min = parseFloat(input.min);
      const max = parseFloat(input.max);
      const val = parseFloat(input.value);
      const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
      input.style.setProperty('--pct', pct.toFixed(2) + '%');
    }

    function update() {
      const base = parseFloat(budget.value);
      const overRate = parseFloat(overtime.value) / 100;
      const controlRate = parseFloat(control.value) / 100;
      const overCost = base * overRate;
      const saving = overCost * controlRate;
      const realNo = base + overCost;
      const realWith = base + overCost * (1 - controlRate);
      const drift = base > 0 ? ((realWith - base) / base) * 100 : 0;
      const maxScale = base * 1.25;

      if (budgetOut) budgetOut.textContent = 'S/ ' + fmtM(base) + ' M';
      if (overtimeOut) overtimeOut.textContent = overtime.value + '%';
      if (controlOut) controlOut.textContent = control.value + '%';
      if (barBudget) barBudget.textContent = 'S/ ' + fmtM(base) + ' M';
      if (barNoControl) barNoControl.textContent = 'S/ ' + fmtM(realNo) + ' M';
      if (barWithControl) barWithControl.textContent = 'S/ ' + fmtM(realWith) + ' M';
      if (barNoControlWrap) barNoControlWrap.style.setProperty('--h', Math.min(100, (realNo / maxScale) * 100).toFixed(2) + '%');
      if (barWithControlWrap) barWithControlWrap.style.setProperty('--h', Math.min(100, (realWith / maxScale) * 100).toFixed(2) + '%');
      if (savingEl) savingEl.textContent = 'S/ ' + fmtM(saving) + ' M';
      if (driftEl) driftEl.textContent = (drift >= 0 ? '+' : '') + drift.toFixed(1) + '%';
      if (barsRegion) {
        barsRegion.setAttribute('aria-label',
          'Comparación visual: presupuesto S/ ' + fmtM(base) + ' millones; real sin control S/ ' + fmtM(realNo) +
          ' millones; real con control S/ ' + fmtM(realWith) + ' millones. Ahorro estimado S/ ' + fmtM(saving) + ' millones.');
      }
      inputs.forEach(setFill);
    }

    inputs.forEach((input) => input.addEventListener('input', update));
    update();
  }

  /* ======================================================================
     6. ACCIONES RÁPIDAS PARA RECLUTADORES
     ====================================================================== */
  const RECRUITER_SUMMARY = [
    'Fabian Urteaga Ramírez — Analista de Datos · Control de Costos y Presupuestos · Business Intelligence',
    'Ingeniero Industrial (UTP, décimo superior) con diplomado en Analítica de Datos (ESAN) y 2.5 años de experiencia en minería, operaciones y control de gestión.',
    'Actualmente en Nexa Resources: dashboards de Power BI y Power Pivot, control presupuestal (base S/ 10 M y US$ 7 M), reconciliación de +180,000 marcaciones (S/ 250,000 evitados en 2026), reportes de costos de 4 h a 20 min y plan que sustentó −16% de costos (S/ 3–4.5 M de ahorro estimado).',
    'Stack: Power BI (DAX), SQL, Python (pandas, numpy, Polars), DuckDB, Power Query, Power Apps, Power Automate, SAP FICO/FM/PS, Excel + VBA.',
    'Repositorios verificados en GitHub: mining-cost-control (43 tests), Maintenance-planning-control-tower (6 tests, 42 controles SQL), Analisis_Financiero_Integral_SEC (notebook ejecutado) y SLA_anomalias_y_forecast (21 celdas, 0 errores).',
    'Disponibilidad: campamento minero (8×6, 4×3, 14×7 u otros sistemas) o remoto.',
    'Contacto: fabianurteaga1808@gmail.com · +51 945 497 604 · LinkedIn: https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252 · Portafolio: https://fabian1808.github.io/Portfolio/'
  ].join('\n');

  function initRecruiterActions() {
    const summaryBtn = $('[data-copy-summary]');
    if (summaryBtn) {
      const label = $('strong', summaryBtn);
      const original = label ? label.textContent : '';
      summaryBtn.addEventListener('click', async () => {
        const ok = await copyText(RECRUITER_SUMMARY);
        showToast(ok ? 'Resumen copiado ✓' : 'No se pudo copiar el resumen');
        if (ok && label) {
          label.textContent = '¡Resumen copiado!';
          window.setTimeout(() => { label.textContent = original; }, 2000);
        }
      });
    }

    const vcardBtn = $('[data-vcard]');
    if (vcardBtn) {
      vcardBtn.addEventListener('click', () => {
        const lines = [
          'BEGIN:VCARD',
          'VERSION:3.0',
          'N:Urteaga Ramírez;Fabian;;;',
          'FN:Fabian Urteaga Ramírez',
          'TITLE:Analista de Datos · Control de Costos y Presupuestos · Business Intelligence',
          'TEL;TYPE=CELL,VOICE:+51945497604',
          'EMAIL;TYPE=INTERNET:fabianurteaga1808@gmail.com',
          'ADR;TYPE=WORK:;;Lima;Lima;;Perú',
          'URL:https://fabian1808.github.io/Portfolio/',
          'URL:https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252',
          'URL:https://github.com/Fabian1808',
          'NOTE:Disponibilidad para campamento minero (8x6, 4x3, 14x7 u otros sistemas) o remoto.',
          'END:VCARD'
        ];
        const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Fabian_Urteaga_Ramirez.vcf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1600);
        showToast('vCard descargada ✓');
      });
    }
  }

  /* ======================================================================
     7. TOUR GUIADO — primera visita con progreso
     ====================================================================== */
  function initTour() {
    const tour = $('#tour');
    if (!tour) return;
    const spot = $('#tourSpot');
    const card = $('#tourCard');
    const stepEl = $('#tourStep');
    const titleEl = $('#tourTitle');
    const textEl = $('#tourText');
    const progress = $('#tourProgress');
    const prevBtn = $('#tourPrev');
    const nextBtn = $('#tourNext');
    const skipBtn = $('#tourSkip');
    const closeBtn = $('#tourClose');
    const startBtn = $('#startTour');
    if (!spot || !card || !stepEl || !titleEl || !textEl || !progress || !prevBtn || !nextBtn) return;

    const steps = [
      {
        target: '#inicio .hero__title',
        fallback: '#inicio',
        title: 'Hola, soy Fabian',
        text: 'Analista de Datos enfocado en control de costos, presupuestos y Business Intelligence. Aquí resumo quién soy; desde el encabezado puedes previsualizar o descargar mi CV.'
      },
      {
        target: '#impacto .section-head',
        fallback: '#impacto',
        title: 'Resultados que se ven',
        text: 'Cada proyecto nace de una pregunta de negocio. Estas tarjetas resumen el impacto real: reducción de costos, ahorro estimado, sobretiempos y eficiencia operativa.'
      },
      {
        target: '#demo .budget-demo__controls',
        fallback: '#impacto',
        title: 'Prueba la mini-demo',
        text: 'Mueve los supuestos de presupuesto, horas extras y control de marcaciones para ver cómo cambia el gasto real. Es una simulación ilustrativa, no una cifra oficial.'
      },
      {
        target: '#perfil .pipeline__panel',
        fallback: '#perfil',
        title: 'Cómo trabajo',
        text: 'Mi proceso tiene cuatro etapas: integrar, modelar, analizar y decidir. Selecciona cada etapa para ver el enfoque y las herramientas que uso.'
      },
      {
        target: '#proyectos .section-head',
        fallback: '#proyectos',
        title: 'Casos de estudio',
        text: 'Abre cualquier caso para ver el reto, lo que hice y el impacto. Dentro del caso puedes copiar su enlace directo y navegar con las flechas ← → o cerrar con Esc.'
      },
      {
        target: '#github .gh__head',
        fallback: '#proyectos',
        title: 'Repositorios y certificaciones',
        text: 'Aquí tienes cuatro repositorios verificados con búsqueda y filtros por tema, además de dos prototipos en evolución. Más abajo, en Stack, puedes filtrar mis 17 certificaciones por área o emisor.'
      },
      {
        target: '#contacto .quick-actions',
        fallback: '#contacto',
        title: 'Hablemos',
        text: 'Usa las acciones rápidas: vista previa del CV, WhatsApp con el mensaje ya redactado, copiar un resumen para correo o descargar mi contacto en vCard. ¡Gracias por visitar!'
      }
    ];

    const regions = [$('#main'), $('#siteHeader'), $('.footer'), $('.ticker'), $('#mobileMenu')].filter(Boolean);
    let active = false;
    let index = 0;
    let lastFocused = null;
    let raf = null;

    function resolveTarget(step) {
      if (!step) return null;
      return $(step.target) || (step.fallback ? $(step.fallback) : null);
    }

    function updateGeometry() {
      raf = null;
      if (!active) return;
      const target = resolveTarget(steps[index]);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = vw < 640 ? 6 : 10;
      const rect = target ? target.getBoundingClientRect() : null;
      let left = 16, top = 16, right = vw - 16, bottom = vh - 16;

      if (rect) {
        const rawLeft = rect.left - pad;
        const rawTop = rect.top - pad;
        const rawRight = rect.right + pad;
        const rawBottom = rect.bottom + pad;
        const offscreen = rawBottom <= 0 || rawTop >= vh;
        spot.style.opacity = offscreen ? '0' : '1';
        left = Math.max(10, Math.min(vw - 10, rawLeft));
        top = Math.max(10, Math.min(vh - 10, rawTop));
        right = Math.max(left, Math.min(vw - 10, rawRight));
        bottom = Math.max(top, Math.min(vh - 10, rawBottom));
      } else {
        spot.style.opacity = '0';
      }
      spot.style.left = left + 'px';
      spot.style.top = top + 'px';
      spot.style.width = Math.max(0, right - left) + 'px';
      spot.style.height = Math.max(0, bottom - top) + 'px';

      if (vw < 760) {
        card.style.left = '12px';
        card.style.right = '12px';
        card.style.top = 'auto';
        card.style.bottom = '12px';
        card.style.width = 'auto';
      } else {
        card.style.right = 'auto';
        card.style.bottom = 'auto';
        card.style.width = '';
        const cw = card.offsetWidth || 400;
        const ch = card.offsetHeight || 230;
        const margin = 16;
        let cardTop;
        let cardLeft;
        if (rect) {
          const tTop = Math.max(0, rect.top);
          const tBottom = Math.min(vh, rect.bottom);
          if (tBottom + margin + ch <= vh - margin) cardTop = tBottom + margin;
          else if (tTop - margin - ch >= margin) cardTop = tTop - margin - ch;
          else cardTop = Math.max(margin, vh - ch - margin);
          const centerX = rect.left + rect.width / 2;
          cardLeft = Math.max(margin, Math.min(vw - cw - margin, centerX - cw / 2));
        } else {
          cardTop = Math.max(margin, vh - ch - margin);
          cardLeft = Math.max(margin, (vw - cw) / 2);
        }
        card.style.left = cardLeft + 'px';
        card.style.top = cardTop + 'px';
      }
    }

    function scheduleGeometry() {
      if (raf !== null) return;
      raf = window.requestAnimationFrame(updateGeometry);
    }

    function scrollToStep(step) {
      const target = resolveTarget(step);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const vh = window.innerHeight;
      const targetTop = rect.top + window.scrollY;
      const visibleHeight = Math.min(rect.height, vh - 220);
      const offset = window.innerWidth < 760 ? 92 : Math.max(110, (vh - Math.max(120, visibleHeight)) / 2);
      const top = Math.max(0, targetTop - offset);
      try {
        window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
      } catch (err) {
        window.scrollTo(0, top);
      }
    }

    function render(shouldScroll) {
      const step = steps[index];
      stepEl.textContent = 'Paso ' + (index + 1) + ' de ' + steps.length;
      titleEl.textContent = step.title;
      textEl.textContent = step.text;
      progress.style.width = (((index + 1) / steps.length) * 100) + '%';
      prevBtn.disabled = index === 0;
      nextBtn.textContent = index === steps.length - 1 ? 'Finalizar' : 'Siguiente';
      if (shouldScroll !== false) scrollToStep(step);
      updateGeometry();
    }

    function go(delta) {
      if (!active) return;
      var targetIndex = index + delta;
      if (targetIndex < 0) return;
      if (targetIndex >= steps.length) {
        finish('completed');
        return;
      }
      index = targetIndex;
      render(true);
      if ((prevBtn.disabled && document.activeElement === prevBtn) || document.activeElement === document.body) {
        nextBtn.focus({ preventScroll: true });
      }
    }

    function finish(reason) {
      if (!active) return;
      active = false;
      tour.classList.remove('is-open');
      tour.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('tour-open');
      regions.forEach((r) => { r.inert = false; });
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKeydown);
      store.set('portfolio-tour-v1', 'done');
      if (reason === 'completed') showToast('Tour completado ✓');
      const restore = lastFocused;
      lastFocused = null;
      if (restore && restore !== document.body && document.contains(restore) && typeof restore.focus === 'function') {
        window.setTimeout(() => restore.focus({ preventScroll: true }), 60);
      }
    }

    function start() {
      if (active) return;
      const openModal = $('.modal.is-open');
      if (openModal) return;
      active = true;
      index = 0;
      lastFocused = document.activeElement;
      regions.forEach((r) => { r.inert = true; });
      document.body.classList.add('tour-open');
      tour.classList.add('is-open');
      tour.setAttribute('aria-hidden', 'false');
      render(true);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });
      document.addEventListener('keydown', onKeydown);
      window.setTimeout(() => {
        if (active) nextBtn.focus({ preventScroll: true });
      }, 80);
    }

    function onScroll() { scheduleGeometry(); }
    function onResize() { scheduleGeometry(); }

    function onKeydown(e) {
      if (!active) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        finish('skipped');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      } else if (e.key === 'Tab') {
        const list = $$('button:not([disabled]), a[href]', card).filter((el) => el.offsetParent !== null);
        if (!list.length) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && (document.activeElement === first || !card.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !card.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    function preventScroll(e) {
      if (active && e.cancelable) e.preventDefault();
    }

    nextBtn.addEventListener('click', () => go(1));
    prevBtn.addEventListener('click', () => go(-1));
    if (skipBtn) skipBtn.addEventListener('click', () => finish('skipped'));
    if (closeBtn) closeBtn.addEventListener('click', () => finish('skipped'));
    tour.addEventListener('wheel', preventScroll, { passive: false });
    tour.addEventListener('touchmove', preventScroll, { passive: false });

    if (startBtn) startBtn.addEventListener('click', () => start());
  }

  /* ---------- Init ---------- */
  initRepoFilter();
  initCertFilter();
  initCvPreview();
  initTheme();
  initBudgetDemo();
  initRecruiterActions();
  initTour();
})();
