/* ==========================================================================
   PANEL DE OPERACIÓN — OPEX/CAPEX y sobretiempos ilustrativos (SVG + vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  const DATA = (window.PORTFOLIO_DATA || {}).panel;
  const root = document.getElementById('datapanel');
  if (!DATA || !root) return;

  const chartEl = document.getElementById('panelChart');
  const chartHead = document.getElementById('panelChartHead');
  const kpisEl = document.getElementById('panelKpis');
  const readingEl = document.getElementById('panelReading');
  const metaEl = document.getElementById('panelMeta');
  const tip = document.getElementById('panelTip');
  const stage = document.getElementById('panelStage');
  const tableEl = document.getElementById('panelTable');
  const tabs = Array.from(root.querySelectorAll('[data-panel-tab]'));
  if (!chartEl || !chartHead || !kpisEl || !readingEl || !metaEl) return;

  const MONTHS = DATA.months || ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const fmt2 = (v) => Number(v).toFixed(2);
  const fmt1 = (v) => Number(v).toFixed(1);
  const fmtInt = (v) => Math.round(v).toLocaleString('en-US');
  const sum = (arr) => arr.reduce((a, b) => a + b, 0);

  let currentTab = 'opex';
  let seriesKey = 'opex';
  let tips = [];

  /* ---------- Tooltip compartido (puntero y teclado) ---------- */
  function hideTip() {
    if (!tip) return;
    tip.classList.remove('is-visible');
    tip.setAttribute('aria-hidden', 'true');
  }

  function placeTipAt(clientX) {
    if (!tip) return;
    const wrap = chartEl.parentElement;
    const wr = wrap.getBoundingClientRect();
    const half = Math.min(150, (tip.offsetWidth || 220) / 2);
    const x = Math.min(Math.max(clientX - wr.left, half), Math.max(half, wr.width - half));
    tip.style.left = x + 'px';
    tip.style.top = (chartEl.offsetTop || 0) + 'px';
  }

  function showTip(g, e) {
    const idx = Number(g.getAttribute('data-tip'));
    if (!tip || !tips[idx]) return;
    tip.innerHTML = tips[idx];
    tip.setAttribute('aria-hidden', 'false');
    tip.classList.add('is-visible');
    if (e && typeof e.clientX === 'number' && e.type !== 'focus') {
      placeTipAt(e.clientX);
      return;
    }
    const gr = g.getBoundingClientRect();
    placeTipAt(gr.left + gr.width / 2);
  }

  function bindTips() {
    if (!tip) return;
    chartEl.querySelectorAll('[data-tip]').forEach((g) => {
      const show = (e) => showTip(g, e);
      g.addEventListener('pointerenter', show);
      g.addEventListener('pointermove', show);
      g.addEventListener('pointerleave', hideTip);
      g.addEventListener('focus', show);
      g.addEventListener('blur', hideTip);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideTip();
      });
    });
  }

  /* ======================================================================
     GRÁFICO 1 — OPEX / CAPEX: barras mensuales presupuesto vs. real
     ====================================================================== */
  function opexChart(key) {
    const s = DATA.opexCapex[key];
    const budget = s.budget;
    const real = s.real;
    const W = 720, H = 300;
    const P = { l: 52, r: 18, t: 26, b: 38 };
    const plotW = W - P.l - P.r;
    const plotH = H - P.t - P.b;
    const maxVal = Math.max.apply(null, budget.concat(real));
    const max = Math.max(0.4, Math.ceil(maxVal / 0.2) * 0.2);
    const y = (v) => P.t + plotH - (v / max) * plotH;
    const colW = plotW / budget.length;
    const steps = 4;

    let grid = '';
    for (let i = 0; i <= steps; i++) {
      const v = (max / steps) * i;
      const yy = y(v).toFixed(1);
      const label = v === 0 ? '0' : Number(v.toFixed(2)).toString();
      grid += `<line x1="${P.l}" y1="${yy}" x2="${W - P.r}" y2="${yy}" class="dp-grid"/>`;
      grid += `<text x="${P.l - 8}" y="${(Number(yy) + 3).toFixed(1)}" text-anchor="end" class="dp-axis-label">${label}</text>`;
    }

    tips = [];
    let groups = '';
    let labels = '';
    budget.forEach((b, i) => {
      const r = real[i];
      const cx = P.l + colW * (i + 0.5);
      const bw = Math.min(15, colW * 0.28);
      const gap = 4;
      const bx = cx - bw - gap / 2;
      const rx = cx + gap / 2;
      const bh = (b / max) * plotH;
      const rh = (r / max) * plotH;
      const diff = ((r - b) / b) * 100;
      const diffTxt = (diff > 0 ? '+' : '') + fmt1(diff) + '%';
      tips[i] = `<b>${MONTHS[i]}</b> · presupuesto ${fmt2(b)} · real ${fmt2(r)} ${s.unit} · ${diffTxt}`;
      const tipText = tips[i].replace(/<[^>]+>/g, '');
      groups += `<g class="dp-group" data-tip="${i}" tabindex="0" focusable="true" role="img" aria-label="${tipText}">
        <rect x="${(cx - colW / 2).toFixed(1)}" y="${P.t}" width="${colW.toFixed(1)}" height="${plotH}" class="dp-hit"/>
        <rect x="${bx.toFixed(1)}" y="${y(b).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" class="dp-bar dp-bar--muted" style="animation-delay:${(i * 0.03).toFixed(2)}s"/>
        <rect x="${rx.toFixed(1)}" y="${y(r).toFixed(1)}" width="${bw.toFixed(1)}" height="${rh.toFixed(1)}" rx="3" class="dp-bar dp-bar--real" style="animation-delay:${(0.08 + i * 0.03).toFixed(2)}s"/>
      </g>`;
      labels += `<text x="${cx.toFixed(1)}" y="${H - 16}" text-anchor="middle" class="dp-axis-label">${MONTHS[i]}</text>`;
    });

    const totalB = sum(budget);
    const totalR = sum(real);
    const aria = `Gráfico de barras mensuales de ${key.toUpperCase()} 2026: presupuesto total ${fmt1(totalB)} ${s.unit} y real total ${fmt1(totalR)} ${s.unit}, una variación de ${fmt1((totalR - totalB) / totalB * 100)} por ciento. Series ilustrativas.`;

    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">
      <text x="${P.l}" y="14" class="dp-axis-label dp-axis-label--unit">${s.unit}</text>
      ${grid}${groups}${labels}
    </svg>`;
  }

  /* ======================================================================
     GRÁFICO 2 — SOBRETIEMPOS: solicitadas vs. validadas por turno
     ====================================================================== */
  function overtimeChart() {
    const rows = (DATA.overtime && DATA.overtime.rows) || [];
    const W = 720, H = 300;
    const P = { l: 104, r: 100, t: 22, b: 34 };
    const plotW = W - P.l - P.r;
    const plotH = H - P.t - P.b;
    const maxVal = Math.max.apply(null, rows.map((r) => r.solicitadas));
    const max = Math.max(20000, Math.ceil(maxVal / 20000) * 20000);
    const x = (v) => P.l + (v / max) * plotW;

    let grid = '';
    const tickStep = max / 4;
    for (let i = 0; i <= 4; i++) {
      const v = tickStep * i;
      const xx = x(v).toFixed(1);
      grid += `<line x1="${xx}" y1="${P.t}" x2="${xx}" y2="${P.t + plotH}" class="dp-grid dp-grid--v"/>`;
      grid += `<text x="${xx}" y="${H - 12}" text-anchor="middle" class="dp-axis-label">${v === 0 ? '0' : Math.round(v / 1000) + 'k'}</text>`;
    }

    tips = [];
    let groups = '';
    const rowH = plotH / Math.max(1, rows.length);
    rows.forEach((r, i) => {
      const top = P.t + rowH * i + rowH * 0.5;
      const barH = Math.min(18, rowH * 0.24);
      const gap = 8;
      const wS = Math.max(0, (r.solicitadas / max) * plotW);
      const wV = Math.max(0, (r.validadas / max) * plotW);
      const diff = r.solicitadas - r.validadas;
      const pct = r.solicitadas ? (diff / r.solicitadas) * 100 : 0;
      tips[i] = `<b>${r.turno}</b> · solicitadas ${fmtInt(r.solicitadas)} · validadas ${fmtInt(r.validadas)} · diferencia ${fmtInt(diff)} (${fmt1(pct)}%)`;
      const tipText = tips[i].replace(/<[^>]+>/g, '');
      groups += `<g class="dp-hgroup" data-tip="${i}" tabindex="0" focusable="true" role="img" aria-label="${tipText}">
        <rect x="${P.l}" y="${(P.t + rowH * i).toFixed(1)}" width="${plotW}" height="${rowH.toFixed(1)}" class="dp-hit"/>
        <rect x="${P.l}" y="${(top - gap / 2 - barH).toFixed(1)}" width="${wS.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" class="dp-hbar dp-hbar--muted" style="animation-delay:${(i * 0.07).toFixed(2)}s"/>
        <rect x="${P.l}" y="${(top + gap / 2).toFixed(1)}" width="${wV.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" class="dp-hbar dp-hbar--real" style="animation-delay:${(0.1 + i * 0.07).toFixed(2)}s"/>
        <text x="${P.l - 14}" y="${(top + 4).toFixed(1)}" text-anchor="end" class="dp-axis-label" style="fill:#d7dde7">${r.turno}</text>
        <text x="${(P.l + wS + 10).toFixed(1)}" y="${(top - gap / 2 - 3).toFixed(1)}" class="dp-axis-label">${fmtInt(r.solicitadas)}</text>
        <text x="${(P.l + wV + 10).toFixed(1)}" y="${(top + gap / 2 + barH - 2).toFixed(1)}" class="dp-axis-label" style="fill:var(--lime)">${fmtInt(r.validadas)}</text>
        <text x="${W - P.r + 10}" y="${(top + 4).toFixed(1)}" class="dp-diff">−${fmtInt(diff)}</text>
      </g>`;
    });

    const totalS = sum(rows.map((r) => r.solicitadas));
    const totalV = sum(rows.map((r) => r.validadas));
    const aria = `Barras horizontales por turno: ${fmtInt(totalS)} horas solicitadas y ${fmtInt(totalV)} validadas contra marcaciones de molinetes; ${fmtInt(totalS - totalV)} sin respaldo. Distribución ilustrativa.`;

    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">
      <text x="${P.l}" y="14" class="dp-axis-label dp-axis-label--unit">Registros por turno</text>
      ${grid}${groups}
    </svg>`;
  }

  /* ======================================================================
     CONTENIDO POR PESTAÑA
     ====================================================================== */
  const CONTENT = {
    opex: {
      kpis: [
        { v: 'S/ 10 M', l: 'base presupuestal OPEX bajo control' },
        { v: 'US$ 7 M', l: 'base presupuestal CAPEX bajo control' },
        { v: '−16%', l: 'reducción de costos del plan' }
      ],
      reading: 'Serie ilustrativa: el gasto real cierra <strong>−16 %</strong> frente al presupuesto OPEX, en línea con el plan de reducción de costos. En CAPEX, ejecutar por debajo del 100 % no siempre es ahorro: parte del gasto se reprograma al siguiente periodo.',
      chips: ['Power BI', 'Power Pivot', 'DAX', 'SAP FICO / FM / PS', 'Forecast mensual']
    },
    sobretiempos: {
      kpis: [
        { v: '+180,000', l: 'marcaciones reconciliadas en 3 turnos' },
        { v: 'S/ 250 K', l: 'evitados en 2026 en horas extras' },
        { v: '4 h → 20 min', l: 'reportes de costos automatizados' }
      ],
      reading: 'Distribución ilustrativa: cerca del <strong>4 %</strong> de las horas solicitadas no tendría respaldo en marcaciones. La cifra verificada del proyecto es la reconciliación de <strong>+180,000 marcaciones</strong> en 3 turnos, que permitió evitar <strong>S/ 250,000</strong> y pasar de horas a minutos de revisión.',
      chips: ['Power Query', 'Power BI', 'Python', 'Control de sobretiempos', '3 turnos']
    }
  };

  function renderKpis(tab) {
    const items = (CONTENT[tab] && CONTENT[tab].kpis) || [];
    kpisEl.innerHTML = items.map((k) =>
      `<div class="dp-kpi"><strong>${k.v}</strong><span>${k.l}</span></div>`
    ).join('');
  }

  function renderSide(tab) {
    const c = CONTENT[tab] || {};
    readingEl.innerHTML = c.reading || '';
    let html = (c.chips || []).map((ch) => `<span class="dp-chip">${ch}</span>`).join('');
    metaEl.innerHTML = html;
  }

  function legend(items) {
    return `<div class="dp-legend">${items.map((it) =>
      `<span><i class="${it.cls}"></i>${it.label}</span>`
    ).join('')}</div>`;
  }

  /* ---------- Tabla alternativa de datos (accesible y copiable) ---------- */
  function renderDataTable(tab) {
    if (!tableEl) return;
    let caption;
    let headers;
    let rows;
    if (tab === 'opex') {
      const s = DATA.opexCapex[seriesKey];
      caption = `${seriesKey.toUpperCase()} · ${s.unit}`;
      headers = ['Mes', 'Presupuesto', 'Real', 'Diferencia'];
      rows = MONTHS.map((month, i) => {
        const b = s.budget[i];
        const r = s.real[i];
        const diff = ((r - b) / b) * 100;
        return [
          month,
          fmt2(b),
          fmt2(r),
          (diff > 0 ? '+' : '') + fmt1(diff) + '%'
        ];
      });
    } else {
      const rowsOvertime = (DATA.overtime && DATA.overtime.rows) || [];
      caption = 'Registros por turno';
      headers = ['Turno', 'Solicitadas', 'Validadas', 'Diferencia'];
      rows = rowsOvertime.map((r) => [
        r.turno,
        fmtInt(r.solicitadas),
        fmtInt(r.validadas),
        '−' + fmtInt(r.solicitadas - r.validadas)
      ]);
    }
    const head = headers.map((h) => `<th scope="col">${h}</th>`).join('');
    const body = rows.map((row) =>
      `<tr>${row.map((cell, i) =>
        i === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`
      ).join('')}</tr>`
    ).join('');
    tableEl.innerHTML = `<summary>Ver datos del gráfico</summary>
      <div class="dp-table-scroll">
        <table>
          <caption>${caption}</caption>
          <thead><tr>${head}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </div>`;
  }

  function renderChartFor(tab) {
    hideTip();
    if (tab === 'opex') {
      chartHead.innerHTML = `<span class="dp-chart-title">${seriesKey.toUpperCase()} · ejecución mensual vs. presupuesto</span>
        <div class="dp-chart-controls">
          ${legend([{ cls: 'is-muted', label: 'Presupuesto' }, { cls: 'is-real', label: 'Real' }])}
          <div class="dp-toggle" role="group" aria-label="Serie del presupuesto">
            <button type="button" data-dp-series="opex" aria-pressed="${seriesKey === 'opex'}">OPEX</button>
            <button type="button" data-dp-series="capex" aria-pressed="${seriesKey === 'capex'}">CAPEX</button>
          </div>
        </div>`;
      chartEl.innerHTML = opexChart(seriesKey);
      chartHead.querySelectorAll('[data-dp-series]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-dp-series');
          if (next === seriesKey) return;
          seriesKey = next;
          renderChartFor(tab);
        });
      });
    } else {
      chartHead.innerHTML = `<span class="dp-chart-title">Horas solicitadas vs. validadas por turno</span>
        ${legend([{ cls: 'is-muted', label: 'Solicitadas' }, { cls: 'is-real', label: 'Validadas' }])}`;
      chartEl.innerHTML = overtimeChart();
    }
    renderDataTable(tab);
    bindTips();
  }

  function renderTab(tab, focusTab) {
    currentTab = tab;
    tabs.forEach((btn) => {
      const on = btn.getAttribute('data-panel-tab') === tab;
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
      if (on && focusTab) btn.focus({ preventScroll: true });
    });
    if (stage) stage.setAttribute('aria-labelledby', 'dp-tab-' + tab);
    renderKpis(tab);
    renderSide(tab);
    renderChartFor(tab);
  }

  /* ---------- Pestañas: clic y teclado ---------- */
  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => renderTab(btn.getAttribute('data-panel-tab'), false));
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      renderTab(tabs[next].getAttribute('data-panel-tab'), true);
    });
  });

  /* Render inicial (los gráficos son SVG ligeros; las animaciones CSS
     solo se reproducen cuando el panel entra en pantalla). */
  renderTab('opex', false);
})();
