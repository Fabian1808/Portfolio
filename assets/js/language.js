(() => {
  'use strict';
  const dictionary = {
    'Guardar caso':'Save case','Quitar de guardados':'Remove from saved',
    'Casos guardados':'Saved cases','No hay casos guardados.':'No saved cases.',
    'Abrir caso guardado':'Open saved case','Limpiar guardados':'Clear saved cases',
    'Guarda casos para consultarlos durante tu visita.':'Save cases to revisit during your visit.',
    'Inicio':'Home','Impacto':'Impact','Perfil':'Profile','Proyectos':'Projects','Experiencia':'Experience',
    'Contacto':'Contact','Disponible':'Available','Buscar':'Search','Cerrar':'Close','Todas':'All','Todos':'All',
    'Buscar en el portafolio':'Search the portfolio','Resumen 60 segundos':'60-second summary',
    'Resumen en 60 segundos':'60-second summary','Modo reclutador':'Recruiter mode',
    'Imprimir / guardar PDF':'Print / save PDF','Herramientas':'Tools','Disponibilidad':'Availability',
    'Ver caso':'View case','Abrir caso':'Open case','Cerrar caso':'Close case','Comparar dos proyectos':'Compare two projects',
    'Comparar proyectos':'Compare projects','Reto':'Challenge','Rol':'Role','Copiar enlace':'Copy link',
    'Copiar texto para LinkedIn':'Copy text for LinkedIn','Enlace copiado':'Link copied',
    'Escenario':'Scenario','Base':'Base','Optimista':'Optimistic','Crisis':'Crisis',
    'Copiar enlace del escenario':'Copy scenario link','Restaurar supuestos':'Reset assumptions',
    'Escenario base':'Base scenario','Supuestos personalizados':'Custom assumptions',
    'Presupuesto base':'Base budget','Sobrecostos por horas extras':'Overtime costs',
    'Control de marcaciones':'Attendance control','Ahorro estimado':'Estimated savings',
    'Destacar experiencia por herramienta':'Highlight experience by tool',
    'Conoce mi trabajo de cerca':'Explore my work','EXPLORAR':'EXPLORE',
    'Impacto':'Impact','Habilidades':'Skills','Recorridos':'Guided tours','Galería':'Gallery',
    'Trayectoria':'Career timeline','Simulador':'Simulator','Entrevista':'Interview',
    'Restaurar':'Reset','Ver caso':'View case','Abrir caso':'Open case',
    'Selecciona una herramienta para ver dónde aparece en mi experiencia o proyectos.':'Select a tool to see where I used it in my experience or projects.',
    'Sin menciones explícitas para esta herramienta.':'No explicit mentions of this tool.',
    'Resultados documentados en los casos de estudio. Selecciona un proyecto para conocer el contexto.':'Documented results from the case studies. Select a project for context.',
    'Elige una perspectiva para orientar tu recorrido.':'Choose a perspective to guide your visit.',
    'Reclutamiento':'Recruitment','Finanzas':'Finance','Resumen profesional, trayectoria y disponibilidad.':'Professional summary, career history and availability.',
    'Control de costos, presupuesto y desviaciones.':'Cost control, budgeting and variances.',
    'Modelado, automatización y análisis de datos.':'Data modeling, automation and analysis.',
    'Explorar impacto':'Explore impact','Explorar proyectos':'Explore projects',
    'Galería de casos. Las fichas resumen el trabajo realizado y enlazan al detalle.':'Case gallery. Each card summarizes the work and links to the details.',
    'Gráficos decorativos con cifras ficticias.':'Decorative graphics with fictitious figures.',
    'Explora una estimación ilustrativa de ahorro sobre el presupuesto.':'Explore an illustrative estimate of budget savings.',
    'Presupuesto (S/)':'Budget (PEN)','Sobrecosto (%)':'Overrun (%)','Control aplicado (%)':'Control applied (%)',
    'Modelo ilustrativo sin valor de proyección financiera.':'Illustrative model for demonstration purposes.',
    'Revisa los valores ingresados.':'Check the values entered.',
    'Preguntas sobre los casos publicados.':'Questions about the published cases.',
    'Control de sobretiempos de contratistas':'Contractor overtime control',
    'Plan de reducción de costos con 3 dashboards':'Cost reduction plan with 3 dashboards',
    'Control automatizado de salidas de almacén':'Automated warehouse dispatch control',
    'ETL en Python y Power BI para suministros':'Python and Power BI ETL for supplies',
    'Aplicaciones low-code con monitoreo en tiempo real':'Low-code applications with real-time monitoring',
    'Practicante de Business Intelligence':'Business Intelligence Intern',
    'Analista de Control de Gestión':'Management Control Analyst',
    'Analista de Operaciones y Control de Costos':'Operations and Cost Control Analyst',
    'Asistente de Análisis de Datos HSE':'HSE Data Analysis Assistant',
    'Practicante de Control de Gestión':'Management Control Intern',
    'Operador de Logística':'Logistics Operator',
    'Costos y Presupuesto':'Costs and Budgeting','Control de costos':'Cost control',
    'Analista de datos':'Data Analyst','Modelado de datos':'Data modeling',
    'Datos que mueven decisiones.':'Data that drives decisions.',
    'Analista de Datos & Business Intelligence':'Data & Business Intelligence Analyst',
    'Vista previa del CV':'CV preview','Descargar CV':'Download CV','Certificaciones':'Certifications',
    'Formación académica':'Education','Ver repositorio':'View repository',
    'Disponible para oportunidades':'Available for opportunities','Lima, Perú':'Lima, Peru',
    'Integrar':'Integrate','Modelar':'Model','Analizar':'Analyze','Decidir':'Decide',
    'Presupuesto':'Budget','Horas → minutos':'Hours → minutes','Automatizado':'Automated',
    'Tiempo real':'Real time','Minería':'Mining','Herramientas y formación':'Tools and education',
    'Panel de operación':'Operations panel','Operación minera':'Mining operations',
    'Los números, en contexto.':'Numbers in context.','Sobretiempos':'Overtime',
    'Vistas del panel de operación':'Operations panel views',
    'Dos vistas para leer la operación: ejecución OPEX/CAPEX y control de sobretiempos. Series ilustrativas; los repositorios usan datos públicos o sintéticos.':'Two views to read the operation: OPEX/CAPEX execution and overtime control. Labeled illustrative series; the repositories use public or synthetic data.',
    'Diplomado en Analítica de Datos':'Diploma in Data Analytics','Asistentes de IA':'AI assistants',
    'Ing. Industrial · Diplomado en Analítica de Datos':'Industrial Engineer · Diploma in Data Analytics',
    'OPEX / CAPEX':'OPEX / CAPEX','Demo en vivo':'Live demo',
    'Por confidencialidad, las cifras de este portafolio sobre proyectos laborales son ficticias e ilustrativas: no son datos ni resultados de ninguna empresa.':'For confidentiality, the work project figures in this portfolio are fictitious and illustrative: they are not data or results from any company.',
    'Ilustrativo':'Illustrative','Abrir demo en vivo de mining-cost-control':'Open the mining-cost-control live demo'
  };
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lab-button language-toggle';
  const host = document.querySelector('.header-actions');
  if (!host) return;
  host.append(button);
  let lang = 'es';
  try { lang = localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'es'; } catch {}
  const originals = new WeakMap();
  const attrs = ['aria-label','title','placeholder','alt'];
  const attrOriginals = new WeakMap();
  const phrases = Object.keys(dictionary).filter(k => k.length > 8).sort((a,b) => b.length-a.length);
  let generatedPattern;
  let englishPromise;
  function loadEnglish() {
    if (window.PORTFOLIO_EN) return Promise.resolve();
    if (!englishPromise) {
      englishPromise = new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = 'assets/js/english.js';
        script.onload = () => {
          const generated = window.PORTFOLIO_EN || {};
          Object.assign(dictionary, generated);
          const keys = Object.keys(generated).filter(k => k.length > 15 && generated[k] !== k).sort((a,b) => b.length-a.length);
          if (keys.length) generatedPattern = new RegExp(keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),'g');
          resolve();
        };
        script.onerror = () => { englishPromise = null; script.remove(); reject(); };
        document.head.append(script);
      });
    }
    return englishPromise;
  }
  function translate(text) {
    const trimmed = text.trim();
    if (!trimmed) return text;
    let value = dictionary[trimmed.replace(/\s+/g, ' ')];
    if (!value) {
      value = trimmed;
      if (generatedPattern) value = value.replace(generatedPattern, k => dictionary[k]);
      if (value === trimmed) for (const k of phrases) value = value.split(k).join(dictionary[k]);
    }
    return text.replace(trimmed, value);
  }
  function apply(root) {
    if (!root || root === button) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    if (root.nodeType === 3) nodes.push(root);
    else while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (n.parentElement?.closest('script,style,svg,code,pre,.language-toggle')) continue;
      if (!originals.has(n)) originals.set(n,n.data);
      n.data = lang === 'en' ? translate(originals.get(n)) : originals.get(n);
    }
    const elements = root.nodeType === 1 ? [root,...root.querySelectorAll('*')] : [];
    elements.forEach(n => {
      if (n === button) return;
      let saved = attrOriginals.get(n);
      if (!saved) { saved = {}; attrOriginals.set(n,saved); }
      attrs.forEach(a => {
        if (!n.hasAttribute(a)) return;
        if (!(a in saved)) saved[a] = n.getAttribute(a);
        n.setAttribute(a, lang === 'en' ? translate(saved[a]) : saved[a]);
      });
    });
  }
  const observer = new MutationObserver(records => {
    observer.disconnect();
    records.forEach(r => {
      if (r.type === 'characterData') { originals.set(r.target,r.target.data); apply(r.target); }
      else r.addedNodes.forEach(n => { if (n.nodeType === 1 || n.nodeType === 3) apply(n); });
    });
    watch();
  });
  function watch() { observer.observe(document.body,{childList:true,subtree:true,characterData:true}); }
  function render() {
    observer.disconnect();
    document.documentElement.lang = lang;
    button.textContent = lang === 'es' ? 'EN' : 'ES';
    button.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a español');
    button.title = button.getAttribute('aria-label');
    apply(document.body);
    watch();
  }
  button.addEventListener('click', async () => {
    if (lang === 'es') {
      button.disabled = true;
      try { await loadEnglish(); } catch { button.title = 'No se pudo cargar la traducción'; return; }
      finally { button.disabled = false; }
    }
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('portfolio-language',lang); } catch {}
    render();
  });
  if (lang === 'en') {
    loadEnglish().then(render).catch(() => { lang = 'es'; render(); });
  } else render();
})();
