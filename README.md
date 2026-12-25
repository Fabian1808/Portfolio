# Portafolio — Fabian Urteaga Ramírez

Portafolio profesional de **Fabian Urteaga Ramírez**, Analista de Datos especializado en control de costos, presupuestos y Business Intelligence (Lima, Perú). Sitio estático, responsive y sin dependencias de build: HTML, CSS y JavaScript vanilla.

**Sitio en vivo:** https://fabian1808.github.io/Portfolio/

## Secciones

- **Inicio**: presentación, cockpit de costos animado y resumen de disponibilidad.
- **Impacto**: resultados de proyectos reales en minería y costos, panel de operación con dos vistas (OPEX/CAPEX mensual y sobretiempos por turno) y mini-demo interactiva de presupuesto vs. real. Las series del panel son ilustrativas y están etiquetadas como tales.
- **Perfil**: foto, enfoque de trabajo y pipeline de análisis.
- **Proyectos**: cinco casos de estudio en detalle (modal con enlace directo), bloque con cuatro repositorios de GitHub verificados (capturas, resultados y filtros) y una nota aparte con dos prototipos en evolución fuera de la selección principal.
- **Experiencia**: trayectoria profesional en pestañas interactivas.
- **Stack & formación**: herramientas, formación académica y 17 certificaciones agrupadas por área, con búsqueda y filtros.
- **Contacto**: correo, WhatsApp, LinkedIn, GitHub y acciones rápidas para reclutadores (vista previa del CV, WhatsApp precargado, copiar resumen y descargar vCard).

## Interactividad

- **Tema y acento**: tema automático, claro u oscuro (respeta `prefers-color-scheme`) y acento lima, cielo, coral o ámbar; se guarda en `localStorage` y se aplica antes del primer pintado.
- **Mini-demo de presupuesto**: tres sliders (presupuesto base, horas extras y control de marcaciones) que recalculan el gasto real y el ahorro estimado en vivo.
- **Casos de estudio**: modal accesible con enlace directo (`#caso-<clave>`), navegación con `←` / `→` / `Esc`, paginador y botón para compartir el enlace.
- **Panel de operación**: pestañas OPEX/CAPEX (barras mensuales presupuesto vs. real con alternador OPEX/CAPEX) y Sobretiempos (solicitadas vs. validadas por turno), con KPIs, navegación por teclado y tooltips accesibles por puntero y foco. Cada gráfico ofrece una tabla alternativa desplegable («Ver datos del gráfico») con los mismos valores. Las series son ilustrativas y así se indica en pantalla.
- **Vista previa del CV**: modal con el CV completo en HTML y descarga en PDF y `.docx` desde el encabezado, el menú móvil y las acciones rápidas.
- **Tour guiado**: recorrido de 7 pasos que se inicia desde el botón «Tour guiado» del pie de página (ya no se abre automáticamente), con progreso, teclado (`←` / `→` / `Esc`), foco atrapado y opción de omitirlo.
- **Acciones para reclutadores**: WhatsApp con mensaje precargado, resumen copiable al portapapeles y vCard `.vcf` descargable.
- **Accesibilidad**: roles y estados ARIA, foco visible, `inert` en el fondo de modales, tooltips del panel por foco y tabla alternativa de datos, y respeto a `prefers-reduced-motion`.
- **Rendimiento**: sin `backdrop-filter` en elementos fijos o animados, canvas del hero con trazado por lotes a 30 fps, cursor y tilt con `transform` en `requestAnimationFrame` y animaciones de reveal por `IntersectionObserver`.

## Páginas compartibles y SEO

- Cada caso de estudio tiene una página estática propia en `casos/<caso>.html`, con canónica, Open Graph por caso (imagen 1200×630) y datos estructurados `Article`. Enlaza de vuelta al portafolio y abre el caso completo en `/#caso-<caso>`.
- La portada usa una imagen OG propia de 1200×630, `robots.txt`, `sitemap.xml` y JSON-LD de `Person` + `ItemList` de casos y repositorios.
- `scripts/generar_casos.mjs` regenera las páginas de caso y el sitemap desde `assets/js/data.js` (fuente de contenido de los casos); no requiere dependencias.
- `scripts/verificar.mjs` valida enlaces y recursos locales, anclas, sintaxis JS, diccionario inglés, JSON-LD, OG, sitemap, robots, bloque de evidencia por caso y contenedor de tabla accesible del panel. Se ejecuta en CI (`.github/workflows/ci.yml`) en cada push.
- **Evidencia por caso**: cada caso de estudio (en la página estática y en el modal) incluye un bloque «Evidencia» con fuentes disponibles. Al ser casos laborales con datos internos, se declara explícitamente que no existe repositorio público ni dataset abierto y se enlazan el CV y LinkedIn; no se atribuyen repositorios de portafolio no relacionados.

## Stack

- HTML5 semántico
- CSS3 (variables, grid, animaciones, media queries, `prefers-reduced-motion`)
- JavaScript vanilla (sin frameworks ni build tools)
- Gráficos SVG generados con JS vanilla a partir de `assets/js/data.js`
- Fuentes autohospedadas en `assets/fonts/`

## Estructura

```text
.
├── index.html
├── robots.txt
├── sitemap.xml
├── CV_Fabian_Urteaga_Ramirez.pdf
├── casos/            # 5 páginas estáticas compartibles con OG y JSON-LD propios
├── scripts/          # generar_casos.mjs (opcional) y verificar.mjs (CI)
└── assets
    ├── css/        # estilos base, secciones de trabajo, panel, cierre, features y casos
    ├── fonts/      # Space Grotesk, Manrope, JetBrains Mono, Instrument Serif
    ├── img/        # retrato, favicon, capturas de repositorios y tarjetas OG 1200×630
    ├── js/         # datos, panel, interacciones, efectos y features
    └── CV_Fabian_Urteaga_Ramirez.docx
```

## Repositorios y evidencia

| Repositorio | Qué demuestra | Verificación |
|---|---|---|
| [mining-cost-control](https://github.com/Fabian1808/mining-cost-control) | Simulación end-to-end de costos mineros con datos sintéticos: OPEX/CAPEX, costos unitarios, contratistas y forecast con backtesting en Streamlit (10 páginas). | [Demo en vivo en Streamlit](https://mining-cost-control-cpvrkxwkx7hgxtdbi5eir2.streamlit.app/), 43 tests, CI y capturas reales del dashboard. |
| [Maintenance-planning-control-tower](https://github.com/Fabian1808/Maintenance-planning-control-tower) | Torre de control de mantenimiento inspirada en SAP PM: KPIs de confiabilidad, backlog, parada mayor y tablero Power BI de 6 páginas y 69 visuales. | 6 tests, 42 controles SQL, CI y datos sintéticos reproducibles. |
| [Analisis_Financiero_Integral_SEC](https://github.com/Fabian1808/Analisis_Financiero_Integral_SEC) | 46.484 presentaciones, 7.713 empresas y 25,8 millones de hechos XBRL de la SEC en DuckDB para analizar crecimiento, rentabilidad y riesgo. | Notebook ejecutado (65 celdas, 0 errores), tests de integridad y CI. |
| [SLA_anomalias_y_forecast](https://github.com/Fabian1808/SLA_anomalias_y_forecast) | Diagnóstico de SLA sobre 2.330 tickets: 33,6 % de incumplimiento, anomalías con Isolation Forest y proyección a 8 semanas con backtesting. | Notebook ejecutado (21 celdas de código, 0 errores), figuras verificadas y CI. |

Fuera de la selección principal se enlazan dos prototipos en evolución: **IA-BA-Assistant** (asistente ETL determinista con FastAPI, Streamlit y Polars, sin LLM ni RAG) y **LiveMap** (prototipo GIS con FastAPI, WebSocket y JWT; variante PostGIS y app móvil sin validar en producción).

## Publicación

El sitio se publica con GitHub Pages desde la rama `main` y la carpeta `/ (root)` del repositorio.

## Enlaces

- Portafolio: [fabian1808.github.io/Portfolio](https://fabian1808.github.io/Portfolio/)
- Demo mining-cost-control: [Streamlit](https://mining-cost-control-cpvrkxwkx7hgxtdbi5eir2.streamlit.app/)
- GitHub: [github.com/Fabian1808](https://github.com/Fabian1808)
- LinkedIn: [fabian-urteaga-ramirez-454750252](https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252)
- Correo: [fabianurteaga1808@gmail.com](mailto:fabianurteaga1808@gmail.com)

## Nota

Los resultados de los casos de estudio corresponden a proyectos desarrollados en Nexa Resources (y OCA Global en el caso low-code); los datos sensibles fueron omitidos o generalizados y no existe repositorio público de esos proyectos laborales. Los repositorios de GitHub son proyectos de portafolio con datos públicos o sintéticos. Las capturas de los repositorios corresponden a la versión documentada en este repositorio.
