/* Genera las páginas estáticas compartibles de los 5 casos de estudio y el sitemap.
   Uso: bun scripts/generar_casos.mjs  (o node scripts/generar_casos.mjs)
   La fuente de contenido es assets/js/data.js; no hay que editar los HTML a mano. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fabian1808.github.io/Portfolio';
const dataSource = readFileSync(join(ROOT, 'assets/js/data.js'), 'utf8');
const data = new Function('window', dataSource + '; return window.PORTFOLIO_DATA;')({});
const projects = data.projects || {};
const keys = Object.keys(projects);

const esc = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const truncate = (value, max = 156) => {
  const clean = String(value).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).trimEnd() + '…';
};

const evidenceSection = (p) => {
  const ev = p.evidence;
  if (!ev) return '';
  const links = (ev.links || []).map((link) => {
    if (link.type === 'file') {
      return `<a href="../${esc(link.path)}">${esc(link.label)}</a>`;
    }
    return `<a href="${esc(link.path)}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`;
  }).join(' · ');
  return `<section>
          <h2>04 · Evidencia</h2>
          <p class="evidence-status">${esc(ev.status)}</p>
          <p>${esc(ev.note)}</p>
          <p class="evidence-links">${links}</p>
        </section>`;
};

const page = (key, p) => {
  const url = `${SITE}/casos/${key}.html`;
  const image = `${SITE}/assets/img/og/caso-${key}.jpg`;
  const description = truncate(p.lead);
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description,
    image: [image],
    inLanguage: 'es-PE',
    author: {
      '@type': 'Person',
      name: 'Fabian Urteaga Ramírez',
      url: `${SITE}/`
    },
    publisher: {
      '@type': 'Person',
      name: 'Fabian Urteaga Ramírez',
      url: `${SITE}/`
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    isPartOf: { '@type': 'WebSite', name: 'Portafolio de Fabian Urteaga Ramírez', url: `${SITE}/` }
  });

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(p.title)} — Caso ${esc(p.num)} · Fabian Urteaga</title>
  <meta name="description" content="${esc(description)}">
  <meta name="author" content="Fabian Urteaga Ramírez">
  <meta name="theme-color" content="#07090c">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="es_PE">
  <meta property="og:site_name" content="Fabian Urteaga · Portafolio">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(p.title)} — Caso ${esc(p.num)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(p.title)}: ${esc(p.metrics.map((m) => `${m.value} ${m.label}`).join(' · '))}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(p.title)} — Caso ${esc(p.num)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
  <link rel="preload" href="../assets/fonts/space-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/css/casos.css">
  <script type="application/ld+json">
  ${jsonld}
  </script>
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="site-head">
    <a class="brand" href="../">FU<span>.</span></a>
    <a class="back-link" href="../#proyectos">← Volver al portafolio</a>
  </header>

  <main class="case-shell" id="contenido">
    <p class="kicker">Caso ${esc(p.num)} · ${esc(p.company)} · ${esc(p.year)}</p>
    <h1>${esc(p.title)}</h1>
    <p class="lead">${esc(p.lead)}</p>
    <ul class="tags" aria-label="Herramientas y temas">
      ${p.tags.map((tag) => `<li>${esc(tag)}</li>`).join('\n      ')}
    </ul>
    <ul class="metrics" aria-label="Resultados del caso">
      ${p.metrics.map((m) => `<li><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></li>`).join('\n      ')}
    </ul>

    <div class="case-body">
      <div class="case-main">
        <section>
          <h2>01 · El reto</h2>
          <p>${esc(p.challenge)}</p>
        </section>
        <section>
          <h2>02 · Qué hice</h2>
          <ul>
            ${p.bullets.map((bullet) => `<li>${esc(bullet)}</li>`).join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>03 · Impacto</h2>
          <p>${esc(p.impact)}</p>
        </section>
        ${evidenceSection(p)}
      </div>

      <aside class="case-aside" aria-label="Contexto del caso">
        <dl>
          <dt>Rol</dt>
          <dd>${esc(p.role)}</dd>
          <dt>Contexto</dt>
          <dd>${esc(p.context)}</dd>
          <dt>Herramientas</dt>
          <dd>${esc(p.tools.join(' · '))}</dd>
        </dl>
        <blockquote>“${esc(p.quote)}”</blockquote>
      </aside>
    </div>

    <div class="actions">
      <a class="btn btn--lime" href="../#caso-${key}">Ver el caso completo en el portafolio</a>
      <a class="btn btn--ghost" href="../#contacto">Hablemos de tu reto</a>
    </div>
  </main>

  <footer class="foot">
    <span>© 2026 Fabian Urteaga Ramírez · Analista de Datos · Control de Costos · Business Intelligence</span>
    <span><a href="../">Portafolio</a> · <a href="mailto:fabianurteaga1808@gmail.com">Correo</a> · <a href="https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252" rel="noopener" target="_blank">LinkedIn</a></span>
  </footer>
</body>
</html>
`;
};

const outDir = join(ROOT, 'casos');
mkdirSync(outDir, { recursive: true });
for (const key of keys) {
  writeFileSync(join(outDir, `${key}.html`), page(key, projects[key]), 'utf8');
}

const lastmod = '2026-12-25';
const urls = [
  `${SITE}/`,
  ...keys.map((key) => `${SITE}/casos/${key}.html`)
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${url === `${SITE}/` ? 'monthly' : 'yearly'}</changefreq>
    <priority>${url === `${SITE}/` ? '1.0' : '0.7'}</priority>
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`, 'utf8');
console.log(`Generadas ${keys.length} páginas de caso + sitemap.xml + robots.txt`);
