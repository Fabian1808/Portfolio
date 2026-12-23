(() => {
  'use strict';
  const projects = window.PORTFOLIO_DATA?.projects || {};
  const section = document.querySelector('#proyectos');
  if (!section) return;
  let saved = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem('portfolio-saved') || '[]');
    if (Array.isArray(raw)) saved = new Set(raw.filter(k => Object.hasOwn(projects,k)));
  } catch {}
  const box = document.createElement('aside');
  box.className = 'saved-cases';
  const title = document.createElement('h3');
  title.textContent = 'Casos guardados';
  const list = document.createElement('div');
  list.setAttribute('aria-live','polite');
  box.append(title,list);
  section.prepend(box);
  function button(label, action) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lab-button'; b.textContent = label;
    b.onclick = action;
    return b;
  }
  function render() {
    list.replaceChildren();
    if (!saved.size) {
      const p = document.createElement('p'); p.textContent = 'No hay casos guardados.'; list.append(p);
    }
    saved.forEach(k => list.append(button(projects[k].title, () => {
      document.querySelector('.project__overlay[data-project="' + k + '"]')?.click();
    })));
    if (saved.size) list.append(button('Limpiar guardados', () => { saved.clear(); update(); }));
  }
  function update() {
    try { localStorage.setItem('portfolio-saved',JSON.stringify([...saved])); } catch {}
    render();
  }
  const modal = document.querySelector('#projectModal');
  if (modal) {
    const observer = new MutationObserver(() => {
      const match = location.hash.match(/^#caso-([a-z0-9-]+)$/i);
      const content = document.querySelector('#modalContent');
      if (!match || !projects[match[1]] || !content || content.querySelector('.save-case')) return;
      const key = match[1];
      const b = button(saved.has(key) ? 'Quitar de guardados' : 'Guardar caso', () => {
        if (saved.has(key)) saved.delete(key); else saved.add(key);
        update();
        b.textContent = saved.has(key) ? 'Quitar de guardados' : 'Guardar caso';
        b.setAttribute('aria-pressed',String(saved.has(key)));
      });
      b.classList.add('save-case');
      b.setAttribute('aria-pressed',String(saved.has(key)));
      content.append(b);
    });
    observer.observe(modal,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  }
  render();
})();
