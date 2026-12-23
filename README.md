# Portafolio — Fabian Urteaga Ramírez

Portafolio profesional de **Fabian Urteaga Ramírez**, Analista de Datos especializado en control de costos, presupuestos y Business Intelligence (Lima, Perú). Sitio estático, responsive y sin dependencias de build: HTML, CSS y JavaScript vanilla.

**Sitio en vivo:** https://fabian1808.github.io/Portfolio/

## Secciones

- **Inicio**: presentación, cockpit de costos animado y resumen de disponibilidad.
- **Impacto**: resultados de proyectos reales en minería y costos + mini-demo interactiva de presupuesto vs. real.
- **Perfil**: foto, enfoque de trabajo y pipeline de análisis.
- **Proyectos**: cinco casos de estudio en detalle (modal con enlace directo) y bloque con seis repositorios de GitHub con búsqueda y filtros.
- **Experiencia**: trayectoria profesional en pestañas interactivas.
- **Stack & formación**: herramientas, formación académica y 17 certificaciones agrupadas por área, con búsqueda y filtros.
- **Contacto**: correo, WhatsApp, LinkedIn, GitHub y acciones rápidas para reclutadores (vista previa del CV, WhatsApp precargado, copiar resumen y descargar vCard).

## Interactividad

- **Tema y acento**: tema automático, claro u oscuro (respeta `prefers-color-scheme`) y acento lima, cielo, coral o ámbar; se guarda en `localStorage` y se aplica antes del primer pintado.
- **Mini-demo de presupuesto**: tres sliders (presupuesto base, horas extras y control de marcaciones) que recalculan el gasto real y el ahorro estimado en vivo.
- **Casos de estudio**: modal accesible con enlace directo (`#caso-<clave>`), navegación con `←` / `→` / `Esc`, paginador y botón para compartir el enlace.
- **Vista previa del CV**: modal con el CV completo en HTML y descarga del `.docx` desde el encabezado, el menú móvil y las acciones rápidas.
- **Tour guiado**: recorrido de 7 pasos que se inicia en la primera visita, con progreso, teclado (`←` / `→` / `Esc`), foco atrapado y opción de omitirlo (se recuerda en `localStorage`).
- **Acciones para reclutadores**: WhatsApp con mensaje precargado, resumen copiable al portapapeles y vCard `.vcf` descargable.
- **Accesibilidad**: roles y estados ARIA, foco visible, foco atrapado en modales, `inert` en el fondo y respeto a `prefers-reduced-motion`.

## Stack

- HTML5 semántico
- CSS3 (variables, grid, animaciones, media queries, `prefers-reduced-motion`)
- JavaScript vanilla (sin frameworks ni build tools)
- Fuentes autohospedadas en `assets/fonts/`

## Estructura

```text
.
├── index.html
└── assets
    ├── css/        # estilos base, secciones de trabajo, cierre y features
    ├── fonts/      # Space Grotesk, Manrope, JetBrains Mono, Instrument Serif
    ├── img/        # retrato y favicon
    ├── js/         # datos, interacciones, efectos y features
    └── CV_Fabian_Urteaga_Ramirez_Analista_de_Datos.docx
```

## Publicación

El sitio se publica con GitHub Pages desde la rama `main` y la carpeta `/ (root)` del repositorio.

## Enlaces

- Portafolio: [fabian1808.github.io/Portfolio](https://fabian1808.github.io/Portfolio/)
- GitHub: [github.com/Fabian1808](https://github.com/Fabian1808)
- LinkedIn: [fabian-urteaga-ramirez-454750252](https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252)
- Correo: [fabianurteaga1808@gmail.com](mailto:fabianurteaga1808@gmail.com)

## Nota

Los resultados de los casos de estudio corresponden a proyectos desarrollados en Nexa Resources; los datos sensibles fueron omitidos o generalizados. Los repositorios de GitHub son proyectos de portafolio con datos públicos o sintéticos.
