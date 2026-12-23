(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const data = window.PORTFOLIO_DATA || {};
  const projects = data.projects || {};
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const button = (label, fn) => {
    const b = el('button', label, 'lab-button');
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  };
  const toast = msg => {
    const t = $('#toast');
    if (t) {
      t.textContent = msg;
      t.classList.add('is-visible');
      clearTimeout(toast.timer);
      toast.timer = setTimeout(() => t.classList.remove('is-visible'), 2500);
    }
  };
  async function copy(s) {
    try { await navigator.clipboard.writeText(s); toast('Enlace copiado'); }
    catch { window.prompt('Copia este enlace', s); }
  }
  function dialog(title) {
    const d = el('dialog', '', 'lab-dialog');
    const head = el('div', '', 'lab-head');
    head.append(el('h2', title), button('Cerrar', () => d.close()));
    d.append(head);
    document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    return d;
  }
  function open(d) { if (!d.open) d.showModal(); }
  const palette = dialog('Buscar en el portafolio');
  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Secciones, casos, certificaciones o repositorios';
  search.setAttribute('aria-label', 'Buscar');
  const results = el('div', '', 'lab-results');
  palette.append(search, results);
  const entries = [];
  document.querySelectorAll('main section[id]').forEach(n => {
    const h = n.querySelector('h1,h2');
    if (h) entries.push({ label: h.textContent.trim().replace(/\s+/g, ' '), type: 'Sección', go: () => n.scrollIntoView() });
  });
  Object.entries(projects).forEach(([key, p]) => entries.push({
    label: p.title, type: 'Caso', go: () => {
      const b = document.querySelector('.project__overlay[data-project="' + key + '"]');
      if (b) b.click();
    }
  }));
  document.querySelectorAll('.cert-item, .repo').forEach(n => {
    const cert = n.classList.contains('cert-item');
    entries.push({ label: cert ? n.textContent.trim() : n.querySelector('.repo__name').textContent, type: cert ? 'Certificación' : 'Repositorio', go: () => {
      if (n.hidden || n.closest('[hidden]')) {
        const clear = document.querySelector('[data-filter="' + (cert ? 'certs' : 'repos') + '"] [data-filter-clear]');
        clear?.click();
      }
      n.scrollIntoView({ block: 'center' });
    } });
  });
  function renderSearch() {
    results.replaceChildren();
    const matches = entries.filter(x => norm(x.label + ' ' + x.type).includes(norm(search.value))).slice(0, 30);
    if (!matches.length) results.append(el('p', 'Sin resultados.'));
    matches.forEach(x => results.append(button(x.type + ' · ' + x.label, () => { palette.close(); x.go(); })));
  }
  function showPalette() { search.value = ''; renderSearch(); open(palette); search.focus(); }
  document.querySelectorAll('[data-open-palette]').forEach(b => b.addEventListener('click', showPalette));
  search.addEventListener('input', renderSearch);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); showPalette(); }
    if (e.target === search && e.key === 'Enter') results.querySelector('button')?.click();
  });
  const recruiter = dialog('Resumen en 60 segundos');
  recruiter.append(el('p', 'Fabián Urteaga Ramírez · Analista de Datos y Business Intelligence'));
  recruiter.append(el('h3', 'Impacto'), el('p', 'S/ 250,000 evitados en horas extras y más de S/ 150,000 en control de almacén. Reportes reducidos de 4 horas a 20 minutos.'));
  recruiter.append(el('h3', 'Herramientas'), el('p', 'Power BI · SQL · Python · SAP · Power Query · Power Apps · Power Automate'));
  recruiter.append(el('h3', 'Disponibilidad'), el('p', 'Lima, Perú · Contacto: fabianurteaga1808@gmail.com'));
  recruiter.append(button('Imprimir / guardar PDF', () => {
    const page = recruiter.cloneNode(true);
    page.className = 'lab-print';
    page.removeAttribute('open');
    page.querySelectorAll('button').forEach(b => b.remove());
    const print = el('section', '', 'lab-print-page');
    print.append(...page.childNodes);
    document.body.append(print);
    const clean = () => { print.remove(); window.removeEventListener('afterprint', clean); };
    window.addEventListener('afterprint', clean);
    window.print();
  }));
  document.querySelectorAll('[data-open-recruiter]').forEach(b => b.addEventListener('click', () => open(recruiter)));
  const recruiterLink = button('Resumen 60 segundos', () => open(recruiter));
  const actions = $('.header-actions');
  if (actions) actions.append(recruiterLink);
  const exp = $('#experiencia');
  if (exp) {
    const box = el('div', '', 'lab-controls');
    box.append(el('span', 'Destacar experiencia por herramienta'));
    const detail = el('div', '', 'lab-experience');
    const tools = ['Todas', 'Power BI', 'SQL', 'Python', 'SAP'];
    const buttons = [];
    function select(tool) {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === tool)));
      detail.replaceChildren();
      (data.experience || []).forEach(x => {
        const bullets = x.bullets.filter(t => tool === 'Todas' || norm(t).includes(norm(tool)));
        const tags = x.tags.filter(t => tool === 'Todas' || norm(t).includes(norm(tool)));
        if (!bullets.length && !tags.length) return;
        const card = el('article', '', 'lab-item');
        card.append(el('h3', x.role + ' · ' + x.company), el('p', tags.join(' · ')));
        bullets.forEach(t => card.append(el('p', t)));
        detail.append(card);
      });
      if (!detail.children.length) detail.append(el('p', 'No hay menciones explícitas de esta herramienta en la experiencia.'));
    }
    tools.forEach(t => { const b = button(t, () => select(t)); buttons.push(b); box.append(b); });
    exp.append(box, detail);
    select('Todas');
  }
  const demoInputs = ['#demoBudget', '#demoOvertime', '#demoControlRate'].map($);
  if (demoInputs.every(Boolean)) {
    const presets = { base: [10,12,60], optimista: [10,8,85], crisis: [12,23,25] };
    const chips = [...document.querySelectorAll('[data-demo-scenario]')];
    const state = $('#demoScenarioState');
    function sync() {
      const key = Object.keys(presets).find(k => presets[k].every((v,i) => v === +demoInputs[i].value));
      chips.forEach(b => { b.classList.toggle('is-active', b.dataset.demoScenario === key); b.setAttribute('aria-pressed', String(b.dataset.demoScenario === key)); });
      if (state) state.textContent = key ? 'Escenario ' + key : 'Supuestos personalizados';
    }
    function set(values) {
      values.forEach((v,i) => { demoInputs[i].value = v; demoInputs[i].dispatchEvent(new Event('input', { bubbles: true })); });
      sync();
    }
    chips.forEach(b => b.addEventListener('click', () => set(presets[b.dataset.demoScenario])));
    demoInputs.forEach(n => n.addEventListener('input', sync));
    $('#demoReset')?.addEventListener('click', () => set(presets.base));
    $('#demoCopyLink')?.addEventListener('click', () => {
      const u = new URL(location.href);
      u.searchParams.set('demo', demoInputs.map(n => n.value).join(','));
      u.hash = 'demo';
      copy(u.href);
    });
    const raw = new URL(location.href).searchParams.get('demo');
    if (raw && /^\d+(\.\d+)?,\d+,\d+$/.test(raw)) {
      const values = raw.split(',').map(Number);
      if (values.every((v,i) => v >= +demoInputs[i].min && v <= +demoInputs[i].max)) set(values);
    }
    sync();
  }
  const compare = dialog('Comparar proyectos');
  const selectors = el('div', '', 'lab-controls');
  const selects = [el('select'), el('select')];
  const comparison = el('div', '', 'lab-compare');
  selects.forEach((s,i) => {
    s.setAttribute('aria-label', 'Proyecto ' + (i+1));
    Object.entries(projects).forEach(([k,p]) => { const o = el('option', p.title); o.value = k; s.append(o); });
    s.selectedIndex = i;
    s.addEventListener('change', renderCompare);
    selectors.append(s);
  });
  function renderCompare() {
    comparison.replaceChildren();
    if (selects[0].value === selects[1].value) { comparison.append(el('p', 'Selecciona dos proyectos distintos.')); return; }
    selects.forEach(s => {
      const p = projects[s.value];
      if (!p) return;
      const card = el('article', '', 'lab-item');
      card.append(el('h3', p.title));
      [['Reto',p.challenge],['Rol',p.role],['Herramientas',(p.tools || []).join(' · ')],['Impacto',p.impact]].forEach(([h,t]) => card.append(el('h4',h),el('p',t)));
      comparison.append(card);
    });
  }
  compare.append(selectors, comparison);
  renderCompare();
  const projectsSection = $('#proyectos');
  if (projectsSection) projectsSection.prepend(button('Comparar dos proyectos', () => open(compare)));
  const modal = $('#projectModal');
  if (modal) {
    const observer = new MutationObserver(() => {
      const content = $('#modalContent');
      const match = location.hash.match(/^#caso-([a-z0-9-]+)$/i);
      if (!content || !match || !projects[match[1]] || content.querySelector('.lab-share')) return;
      const p = projects[match[1]];
      const url = location.origin + location.pathname + location.hash;
      const text = p.title + ' · Fabian Urteaga — ' + url;
      const row = el('div', '', 'lab-share lab-controls');
      row.append(button('Copiar enlace', () => copy(url)));
      [['WhatsApp','https://wa.me/?text=' + encodeURIComponent(text)],['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url)]].forEach(([label,href]) => {
        const a = el('a', label, 'lab-button'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; row.append(a);
      });
      const note = el('input'); note.value = text; note.readOnly = true; note.setAttribute('aria-label','Texto para compartir en LinkedIn');
      row.append(button('Copiar texto para LinkedIn', () => copy(text)), note);
      content.append(row);
    });
    observer.observe(modal, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('popstate', () => observer.takeRecords());
  }
})();
