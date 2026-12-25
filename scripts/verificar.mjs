/* Verificación sin dependencias del portafolio estático.
   Uso local: bun scripts/verificar.mjs  (o node scripts/verificar.mjs en CI).
   Comprueba archivos requeridos, enlaces/recursos locales, JSON-LD, sintaxis JS,
   diccionario inglés, páginas de caso, sitemap, robots y Open Graph. */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fabian1808.github.io/Portfolio';
const errors = [];
const checks = [];

const fail = (message) => { errors.push(message); console.error('✗ ' + message); };
const pass = (message) => { checks.push(message); };
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const mustExist = (rel) => {
  if (!existsSync(join(ROOT, rel))) fail(`Falta archivo requerido: ${rel}`);
};

const normalizeText = (value) => String(value).replace(/\s+/g, ' ').trim();

/* ---------- 1. Archivos básicos ---------- */
for (const rel of [
  'index.html', 'README.md', 'robots.txt', 'sitemap.xml',
  'CV_Fabian_Urteaga_Ramirez.pdf', 'assets/CV_Fabian_Urteaga_Ramirez.docx',
  'assets/css/styles.css', 'assets/js/data.js', 'assets/js/english.js',
  'assets/js/language.js', 'assets/js/panel.js', 'assets/js/interactions.js',
  'assets/js/features.js', 'assets/img/favicon.svg',
  'assets/img/og/og-portfolio.jpg'
]) mustExist(rel);
pass('Archivos base presentes');

/* ---------- Datos y casos ---------- */
let data = null;
try {
  const src = read('assets/js/data.js');
  data = new Function('window', src + '; return window.PORTFOLIO_DATA;')({});
  const keys = Object.keys(data.projects || {});
  if (keys.length !== 5) fail(`data.js: se esperaban 5 casos y hay ${keys.length}`);
  for (const key of keys) {
    const p = data.projects[key];
    if (!p.evidence || !p.evidence.status || !p.evidence.note) fail(`data.js: caso ${key} sin bloque de evidencia`);
    else if (!Array.isArray(p.evidence.links) || p.evidence.links.length < 2) fail(`data.js: caso ${key} con enlaces de evidencia insuficientes`);
  }
  pass(`data.js cargado (${keys.length} casos con evidencia)`);
} catch (error) {
  fail(`data.js no evalúa: ${error.message}`);
}

/* ---------- 2. HTML: recursos locales y anclas ---------- */
const htmlFiles = ['index.html'];
if (existsSync(join(ROOT, 'casos'))) {
  for (const name of readdirSync(join(ROOT, 'casos'))) {
    if (name.endsWith('.html')) htmlFiles.push('casos/' + name);
  }
}

const stripTags = (html) => html
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ');

const decodeEntities = (value) => value
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");

for (const rel of htmlFiles) {
  const html = read(rel);
  const dir = dirname(rel);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('#') || /^(https?:|mailto:|tel:|data:)/i.test(raw)) continue;
    const target = raw.split('#')[0].split('?')[0];
    if (!target) continue;
    if (target.startsWith('/')) { fail(`${rel}: ruta absoluta no portable: ${raw}`); continue; }
    const resolved = resolve(join(ROOT, dir), target);
    if (!existsSync(resolved)) fail(`${rel}: recurso local inexistente: ${raw}`);
    else if (existsSync(resolved) && statSync(resolved).isDirectory() === false && extname(resolved) === '') {
      fail(`${rel}: recurso sin extensión: ${raw}`);
    }
  }
  for (const match of html.matchAll(/href="#([^"]+)"/g)) {
    const anchor = match[1];
    if (anchor.startsWith('caso-')) {
      const key = anchor.slice(5);
      if (data && !(key in (data.projects || {}))) fail(`${rel}: ancla de caso desconocida #${anchor}`);
    } else if (!ids.has(anchor)) {
      fail(`${rel}: ancla sin destino #${anchor}`);
    }
  }
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(match[0])) fail(`${rel}: enlace target=_blank sin rel=noopener`);
  }
}
pass(`${htmlFiles.length} páginas HTML verificadas (enlaces, recursos y anclas)`);

/* ---------- 3. JSON-LD ---------- */
for (const rel of htmlFiles) {
  const html = read(rel);
  const blocks = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) fail(`${rel}: sin JSON-LD`);
  for (const block of blocks) {
    try {
      const parsed = JSON.parse(block[1]);
      if (!parsed['@context'] || !parsed['@type']) fail(`${rel}: JSON-LD incompleto`);
    } catch (error) {
      fail(`${rel}: JSON-LD inválido (${error.message})`);
    }
  }
}
pass('JSON-LD válido en index y páginas de caso');

/* ---------- 4. Sintaxis JS y diccionario inglés ---------- */
for (const name of readdirSync(join(ROOT, 'assets/js'))) {
  if (!name.endsWith('.js')) continue;
  try {
    new Function(read('assets/js/' + name));
  } catch (error) {
    fail(`assets/js/${name}: error de sintaxis (${error.message})`);
  }
}
pass('Sintaxis JS válida');

try {
  const raw = read('assets/js/english.js');
  const json = raw.slice(raw.indexOf('=') + 1).trim().replace(/;$/, '');
  const dictionary = JSON.parse(json);
  const entries = Object.entries(dictionary);
  if (entries.length < 700) fail(`english.js: diccionario inesperadamente pequeño (${entries.length})`);
  for (const [key, value] of entries) {
    if (!key.trim() || typeof value !== 'string' || !value.trim()) fail(`english.js: entrada vacía (${key.slice(0, 40)})`);
  }
  for (const key of ['Inicio', 'Proyectos', 'Contacto', 'Demo en vivo', 'Ver datos del gráfico', 'Evidencia']) {
    if (!dictionary[key]) fail(`english.js: falta traducción clave "${key}"`);
  }
  pass(`english.js válido (${entries.length} entradas)`);
} catch (error) {
  fail(`english.js no parsea: ${error.message}`);
}

/* ---------- 5. Casos, OG, sitemap y robots ---------- */
const keys = Object.keys(data?.projects || {});
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt no declara el sitemap');
if (!sitemap.includes(`<loc>${SITE}/</loc>`)) fail('sitemap.xml no incluye la portada');

for (const key of keys) {
  const rel = `casos/${key}.html`;
  if (!existsSync(join(ROOT, rel))) { fail(`Falta página de caso: ${rel}`); continue; }
  const html = read(rel);
  if (!html.includes(`<link rel="canonical" href="${SITE}/casos/${key}.html">`)) fail(`${rel}: canonical incorrecto`);
  if (!html.includes(`<meta property="og:image" content="${SITE}/assets/img/og/caso-${key}.jpg">`)) fail(`${rel}: og:image incorrecto`);
  if (!html.includes(`../#caso-${key}`)) fail(`${rel}: no enlaza al caso dentro del portafolio`);
  if (!html.includes('04 · Evidencia')) fail(`${rel}: falta bloque de evidencia`);
  if (!html.includes('CV_Fabian_Urteaga_Ramirez.pdf')) fail(`${rel}: la evidencia no enlaza al CV`);
  if (!sitemap.includes(`<loc>${SITE}/casos/${key}.html</loc>`)) fail(`sitemap.xml: falta ${rel}`);
  const og = `assets/img/og/caso-${key}.jpg`;
  if (!existsSync(join(ROOT, og))) fail(`Falta imagen OG: ${og}`);
  else if (statSync(join(ROOT, og)).size < 20000) fail(`Imagen OG demasiado pequeña: ${og}`);
}
const ogMain = join(ROOT, 'assets/img/og/og-portfolio.jpg');
if (existsSync(ogMain) && statSync(ogMain).size < 20000) fail('ogs-portfolio.jpg demasiado pequeña');
pass(`Casos y SEO verificados (${keys.length} páginas, sitemap y OG)`);

/* ---------- 6. Metadatos principales ---------- */
const index = read('index.html');
const mainJsonLd = [...index.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  .map((m) => JSON.parse(m[1]));
if (!mainJsonLd.some((item) => item['@type'] === 'Person')) fail('index.html: falta JSON-LD Person');
if (!mainJsonLd.some((item) => item['@type'] === 'ItemList')) fail('index.html: falta JSON-LD ItemList de proyectos');
if (!index.includes('og:image" content="' + SITE + '/assets/img/og/og-portfolio.jpg"')) fail('index.html: og:image no apunta a la tarjeta 1200×630');
if (!index.includes('og:image:width" content="1200"') || !index.includes('og:image:height" content="630"')) fail('index.html: faltan dimensiones OG');
if (!index.includes('id="panelTable"')) fail('index.html: falta contenedor de tabla accesible del panel');
if (!index.includes('id="panelTip" aria-hidden="true"')) fail('index.html: tooltip del panel sin aria-hidden inicial');
pass('Metadatos sociales, datos estructurados y panel accesible correctos');

/* ---------- Resultado ---------- */
if (errors.length) {
  console.error(`\n${errors.length} error(es) encontrados.`);
  process.exit(1);
}
for (const line of checks) console.log('✓ ' + line);
console.log(`\nVerificación OK: ${checks.length} grupos de comprobaciones.`);
