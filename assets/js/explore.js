(() => {
  'use strict';
  const data = window.PORTFOLIO_DATA || {};
  const cases = Object.entries(data.projects || {});
  const main = document.querySelector('main');
  if (!main || !cases.length) return;
  function el(tag, text, cls) {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function btn(text, fn) {
    const b = el('button', text, 'lab-button');
    b.type = 'button';
    b.onclick = fn;
    return b;
  }
  function openCase(key) {
    document.querySelector('.project__overlay[data-project="' + key + '"]')?.click();
  }
  const section = el('section', '', 'explore-section');
  section.id = 'explorar';
  section.append(el('p', 'EXPLORAR', 'explore-kicker'), el('h2', 'Conoce mi trabajo de cerca'));
  const nav = el('div', '', 'explore-nav');
  const panels = el('div', '', 'explore-panels');
  section.append(nav, panels);
  main.append(section);
  const tabs = [];
  function show(index) {
    tabs.forEach((b,i) => b.setAttribute('aria-pressed', String(i === index)));
    panels.replaceChildren();
    views[index]();
  }
  function card(title, text) {
    const n = el('article', '', 'explore-card');
    n.append(el('h3', title));
    if (text) n.append(el('p', text));
    return n;
  }
  function grid() {
    const g = el('div', '', 'explore-grid');
    panels.append(g);
    return g;
  }
  const views = [
    () => {
      panels.append(el('p', 'Resultados documentados en los casos de estudio. Selecciona un proyecto para conocer el contexto.'));
      const g = grid();
      cases.forEach(([key,p]) => {
        const c = card(p.title, p.impact);
        c.append(btn('Ver caso', () => openCase(key)));
        g.append(c);
      });
    },
    () => {
      panels.append(el('p', 'Selecciona una herramienta para ver dónde aparece en mi experiencia o proyectos.'));
      const choices = el('div', '', 'explore-nav');
      const output = el('div', '', 'explore-grid');
      const buttons = [];
      function select(tool) {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === tool)));
        output.replaceChildren();
        cases.filter(([,p]) => (p.tools || []).some(t => t.toLowerCase().includes(tool.toLowerCase()))).forEach(([key,p]) => {
          const c = card(p.title, (p.tools || []).join(' · '));
          c.append(btn('Ver caso', () => openCase(key)));
          output.append(c);
        });
        (data.experience || []).filter(x => x.tags.some(t => t.toLowerCase().includes(tool.toLowerCase()))).forEach(x => output.append(card(x.role + ' · ' + x.company, x.summary)));
        if (!output.children.length) output.append(el('p', 'Sin menciones explícitas para esta herramienta.'));
      }
      ['Power BI','SQL','Python','SAP','Power Query'].forEach(t => { const b = btn(t, () => select(t)); buttons.push(b); choices.append(b); });
      panels.append(choices, output);
      select('Power BI');
    },
    () => {
      panels.append(el('p', 'Elige una perspectiva para orientar tu recorrido.'));
      const g = grid();
      [
        ['Reclutamiento','Resumen profesional, trayectoria y disponibilidad.','Resumen 60 segundos', () => document.querySelector('[data-open-recruiter]')?.click()],
        ['Finanzas','Control de costos, presupuesto y desviaciones.','Explorar impacto', () => document.querySelector('#impacto')?.scrollIntoView()],
        ['Business Intelligence','Modelado, automatización y análisis de datos.','Explorar proyectos', () => document.querySelector('#proyectos')?.scrollIntoView()]
      ].forEach(([title,desc,label,go]) => {
        const c = card(title, desc);
        c.append(btn(label, go));
        g.append(c);
      });
    },
    () => {
      panels.append(el('p', 'Galería de casos. Las fichas resumen el trabajo realizado y enlazan al detalle.'));
      const g = grid();
      cases.forEach(([key,p], i) => {
        const c = card(p.title, (p.tools || []).join(' · '));
        const art = el('div', '', 'explore-visual');
        art.setAttribute('aria-hidden','true');
        for (let j=0;j<5;j++) {
          const bar = el('i');
          bar.style.height = (22 + ((i+2)*(j+3)*13)%65) + '%';
          art.append(bar);
        }
        c.prepend(art);
        c.append(btn('Abrir caso', () => openCase(key)));
        g.append(c);
      });
      panels.append(el('p', 'Gráficos decorativos ilustrativos. Las cifras reales figuran en cada caso.', 'explore-note'));
    },
    () => {
      const list = el('ol', '', 'explore-timeline');
      [...(data.experience || [])].reverse().forEach(x => {
        const item = el('li');
        item.append(el('p', x.period, 'explore-kicker'), el('h3', x.role + ' · ' + x.company), el('p', x.summary));
        list.append(item);
      });
      panels.append(list);
    },
    () => {
      panels.append(el('p', 'Explora una estimación ilustrativa de ahorro sobre el presupuesto.'));
      const form = el('div', '', 'explore-card');
      const values = [];
      [['Presupuesto (S/)',1000000,0,1000000000,1000],['Sobrecosto (%)',12,0,100,1],['Control aplicado (%)',60,0,100,1]].forEach(([label,value,min,max,step]) => {
        const l = el('label', label);
        const input = el('input');
        input.type = 'number'; input.value = value; input.min = min; input.max = max; input.step = step;
        l.append(input); form.append(l); values.push(input);
      });
      const output = el('p');
      output.setAttribute('role','status');
      function calc() {
        if (!values.every(n => n.checkValidity() && n.value !== '')) { output.textContent = 'Revisa los valores ingresados.'; return; }
        const [base,over,control] = values.map(n => Number(n.value));
        const saving = base * over / 100 * control / 100;
        const money = n => 'S/ ' + n.toLocaleString('es-PE', { maximumFractionDigits: 2 });
        output.textContent = 'Ahorro estimado ' + money(saving) + ' · Gasto con control ' + money(base + base*over/100 - saving);
      }
      values.forEach(n => n.addEventListener('input', calc));
      form.append(output, btn('Restaurar', () => { [1000000,12,60].forEach((v,i) => values[i].value = v); calc(); }));
      panels.append(form, el('p', 'Modelo ilustrativo sin valor de proyección financiera.', 'explore-note'));
      calc();
    },
    () => {
      panels.append(el('p', 'Preguntas sobre los casos publicados.'));
      const list = el('div', '', 'explore-grid');
      cases.forEach(([key,p]) => {
        const d = el('details', '', 'explore-card');
        d.append(el('summary', '¿Cómo abordaste ' + p.title + '?'), el('h4','Reto'),el('p',p.challenge),el('h4','Rol'),el('p',p.role),el('h4','Resultado'),el('p',p.impact),btn('Ver caso', () => openCase(key)));
        list.append(d);
      });
      panels.append(list);
    }
  ];
  ['Impacto','Habilidades','Recorridos','Galería','Trayectoria','Simulador','Entrevista'].forEach((t,i) => {
    const b = btn(t, () => show(i));
    tabs.push(b); nav.append(b);
  });
  show(0);
})();
