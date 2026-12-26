/* DATOS DEL PORTAFOLIO. Las cifras de proyectos laborales son ficticias e ilustrativas. */
window.PORTFOLIO_DATA = {

  pipeline: [
    {
      step: '01', title: 'Integrar', viz: 'integrate',
      text: 'Reúno y depuro datos que viven en distintos sistemas: SAP, Access, Excel, cubos y bases SQL. Si el dato no es confiable, ninguna decisión aguas abajo lo será.',
      chips: ['Power Query', 'SQL', 'Python', 'SAP', 'Access']
    },
    {
      step: '02', title: 'Modelar', viz: 'model',
      text: 'Diseño modelos claros, trazables y pensados para el negocio: presupuesto, centros de costo, contratistas, marcaciones y headcount. La métrica correcta empieza por el modelo correcto.',
      chips: ['Power BI', 'DAX', 'Power Pivot', 'Dataverse', 'Modelado dimensional']
    },
    {
      step: '03', title: 'Analizar', viz: 'analyze',
      text: 'Cruzo el dato con la operación para encontrar desviaciones, inductores de costo, horas improductivas y oportunidades. No me quedo en el “qué pasó”: busco el “por qué” y el “cuánto vale”.',
      chips: ['Python', 'pandas', 'Excel avanzado', 'Evaluación económica', 'Power BI']
    },
    {
      step: '04', title: 'Decidir', viz: 'decide',
      text: 'Traduzco el hallazgo en una recomendación con impacto en costos, estado de resultados y flujo de caja. Lo presento a jefaturas, Finanzas y comités, y mido si funcionó.',
      chips: ['Power Apps', 'Power Automate', 'Presentaciones', 'Comités', 'Flujo de caja']
    }
  ],

  experience: [
    {
      company: 'Nexa Resources',
      role: 'Practicante de Business Intelligence',
      area: 'Costos y Presupuesto',
      period: 'Jun 2026 — Actualidad · Perú',
      current: true,
      summary: 'Administro dashboards de uso diario, controlo el gasto frente al presupuesto y convierto hallazgos en decisiones de ahorro para la unidad minera.',
      bullets: [
        'Administro y mantengo 3 dashboards en Power BI y Power Pivot (presupuesto y costos, horas extras y marcaciones diarias de contratistas) que los analistas usan todos los días; sobre ellos se armó el plan de reducción de costos.',
        'Reconcilié +100,000 marcaciones de molinetes de 3 turnos con las horas solicitadas por el contratista de mayor volumen (Power Query, Power BI y Python), con validación con el contratista: S/ 100,000 evitados (cifra ilustrativa).',
        'Controlo el gasto diario contra el presupuesto (base ficticia de S/ 5 M y US$ 2 M): tendencias, desviaciones, inductores de costo y oportunidades de ahorro, con comunicación a jefaturas y Finanzas.',
        'Reduje los reportes de control de costos de 4 horas a 30 minutos con Power Query, Power Apps y Power Automate, y capacito a los usuarios en SAP y herramientas BI.',
        'Diseñé e implementé el control automatizado de salidas de almacén, que antes no existía: +S/ 50,000 evitados (cifra ilustrativa) al validar costos y valorizaciones.',
        'Formulo el presupuesto anual OPEX y CAPEX y el forecast mensual; analizo estado de resultados y flujo de caja y preparo presentaciones para comités de costos y planeamiento.'
      ],
      tags: ['Power BI', 'Power Pivot', 'DAX', 'SAP FICO / FM / PS', 'Python', 'Power Query', 'Power Apps', 'Power Automate']
    },
    {
      company: 'OCA Global',
      role: 'Analista de Control de Gestión',
      area: '',
      period: 'Ene 2026 — Jun 2026 · Perú',
      current: false,
      summary: 'Presupuesto, cierre de mes y evaluación económica para sustentar mejores decisiones de abastecimiento y gestión.',
      bullets: [
        'Evalué económicamente el costo del tiempo improductivo de cuadrillas detenidas por demoras del almacén y, con esa evidencia, sustenté mejoras de abastecimiento.',
        'Formulé el presupuesto anual consolidando la información de las áreas y analicé gasto vs. presupuesto y flujo de caja.',
        'Ejecuté el cierre de mes (imputaciones, distribución y subreparto) con materiales, consumos e inventarios de SAP, y elaboré dashboards y reportes de gestión trazables.'
      ],
      tags: ['SAP', 'Cierre de mes', 'Presupuesto', 'Flujo de caja', 'Evaluación económica', 'Dashboards']
    },
    {
      company: 'Dominion',
      role: 'Analista de Operaciones y Control de Costos',
      area: '',
      period: 'Oct 2025 — Ene 2026 · Perú',
      current: false,
      summary: 'Seguimiento de costos por centro de costo, indicadores de productividad y soporte al cierre de mes en operaciones.',
      bullets: [
        'Realicé el seguimiento de costos y consumos por centro de costo (real vs. presupuesto) e identifiqué desviaciones.',
        'Elaboré indicadores de productividad y costo unitario (headcount, horas hombre) y analicé estado de resultados y flujo de caja operativo.',
        'Apoyé el cierre de mes con reportes trazables y consolidé planes y controles de contratistas.'
      ],
      tags: ['Centros de costo', 'Productividad', 'Costo unitario', 'Headcount', 'Estado de resultados', 'Flujo de caja']
    },
    {
      company: 'OCA Global',
      role: 'Asistente de Análisis de Datos HSE',
      area: '',
      period: 'May 2025 — Oct 2025 · Perú',
      current: false,
      summary: 'Análisis de indicadores HSE y valorización económica de materiales reciclados para reportes de sostenibilidad.',
      bullets: [
        'Consolidé y analicé bases de indicadores de desempeño HSE en Excel.',
        'Elaboré reportes de seguimiento de los indicadores para el área.',
        'Calculé el valor económico de EPP, cartón y materiales reciclados para reportes de sostenibilidad.'
      ],
      tags: ['Excel', 'KPIs HSE', 'Sostenibilidad', 'Reportes', 'Economía circular']
    },
    {
      company: 'OCA Global',
      role: 'Practicante de Control de Gestión',
      area: '',
      period: 'Jun 2024 — May 2025 · Perú',
      current: false,
      summary: 'Reportes de gestión, análisis de costos y seguimiento en campo como primera base en control de gestión.',
      bullets: [
        'Elaboré reportes de gestión con Excel avanzado y Power Query.',
        'Analicé costos, recursos y procesos para detectar oportunidades de mejora.',
        'Di seguimiento a inspecciones operativas en campo.'
      ],
      tags: ['Excel avanzado', 'Power Query', 'Análisis de costos', 'Mejora de procesos', 'Inspecciones']
    },
    {
      company: 'OCA Global',
      role: 'Operador de Logística',
      area: '',
      period: 'Dic 2022 — Mar 2023 · Perú',
      current: false,
      summary: 'Control de inventarios y coordinación de despachos con registros trazables.',
      bullets: [
        'Controlé inventarios: verifiqué ingresos, salidas y stock disponible, con registros trazables.',
        'Coordiné el almacenamiento, la preparación de pedidos y el despacho de mercancías.',
        'Gestioné y verifiqué la documentación de transporte, despacho y almacenamiento.'
      ],
      tags: ['Inventarios', 'Almacén', 'Trazabilidad', 'Despacho', 'Logística']
    }
  ],

  projects: {
    sobretiempos: {
      num: '01', company: 'Nexa Resources', year: '2026 · Minería', title: 'Control de sobretiempos de contratistas',
      lead: '¿Se están pagando horas extras que no corresponden? Convertí esa pregunta de negocio en un análisis reproducible que cruza marcaciones reales con horas solicitadas.',
      tags: ['Power Query', 'Power BI', 'Python', 'Control de sobretiempos'],
      metrics: [
        { value: 'S/ 100,000', label: 'evitados (ilustrativo)' },
        { value: '+100,000', label: 'marcaciones reconciliadas' },
        { value: 'Horas → minutos', label: 'tiempo de revisión' }
      ],
      challenge: 'El contratista de mayor volumen solicitaba horas extras que no se podían contrastar con la realidad de campo. La revisión manual de marcaciones de molinetes —tres turnos, más de 100,000 registros— no permitía detectar a tiempo las diferencias ni sustentar una conversación con evidencia.',
      bullets: [
        'Reconcilié más de 100,000 marcaciones de molinetes de 3 turnos con las horas solicitadas por el contratista de mayor volumen, usando Power Query, Power BI y Python.',
        'Integré, limpié y modelé fuentes con distintos formatos para construir una vista reproducible de horas reales vs. horas solicitadas.',
        'Validé los resultados junto con el contratista, lo que permitió convertir el hallazgo en una decisión con respaldo operativo.',
        'Diseñé la salida en Power BI para que la revisión pasara de horas a minutos y fuera sostenible en el tiempo.'
      ],
      impact: 'En este ejemplo ilustrativo se evitan S/ 100,000 en horas extras y la revisión dejó de depender de cruces manuales. El análisis se integró a la rutina de control de costos de la unidad.',
      role: 'Practicante de Business Intelligence · Costos y Presupuesto',
      context: 'Unidad minera · Nexa Resources',
      tools: ['Power Query', 'Power BI', 'Python', 'Control de sobretiempos'],
      quote: 'Pregunta de negocio → dato reconciliado → decisión con evidencia.',
      evidence: {
        status: 'Caso laboral · cifras ficticias por confidencialidad',
        note: 'No hay repositorio público ni dataset abierto de este proyecto. La evidencia disponible es el CV y la descripción metodológica del caso; las marcaciones originales son datos operativos internos.',
        links: [
          { label: 'CV (PDF) — experiencia y logros', type: 'file', path: 'CV_Fabian_Urteaga_Ramirez.pdf' },
          { label: 'LinkedIn — trayectoria profesional', type: 'url', path: 'https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252' }
        ]
      }
    },
    costos: {
      num: '02', company: 'Nexa Resources', year: '2026 · Minería', title: 'Plan de reducción de costos con 3 dashboards',
      lead: 'Tres tableros en Power BI y Power Pivot que los analistas usan todos los días para controlar presupuesto, costos, horas extras y marcaciones. Sobre esa base se armó el plan de reducción de costos.',
      tags: ['Power BI', 'Power Pivot', 'DAX', 'SAP', 'OPEX / CAPEX'],
      metrics: [
        { value: '−12%', label: 'reducción (ilustrativa)' },
        { value: 'S/ 1.5–2 M', label: 'ahorro (ilustrativo)' },
        { value: '3', label: 'dashboards de uso diario' }
      ],
      challenge: 'El control de costos necesitaba una sola capa de verdad: presupuesto, gasto real, horas extras y marcaciones convivían en fuentes y reportes separados. Sin una vista confiable y diaria, detectar desviaciones y sustentar ahorros frente a Finanzas tomaba demasiado tiempo.',
      bullets: [
        'Administré y mantuve 3 dashboards en Power BI y Power Pivot para presupuesto y costos, horas extras y marcaciones diarias de contratistas.',
        'Controlé el gasto contra el presupuesto (base ficticia de S/ 5 millones y US$ 2 millones), analizando tendencias, desviaciones, inductores de costo y oportunidades de ahorro.',
        'Comuniqué hallazgos a jefaturas y Finanzas, y preparé presentaciones para comités de costos y planeamiento.',
        'Formulé el presupuesto anual OPEX y CAPEX y el forecast mensual, y analicé estado de resultados y flujo de caja para medir el ahorro.'
      ],
      impact: 'Ejemplo ilustrativo: 12 % de reducción de costos y un ahorro estimado de S/ 1.5 a 2 millones. Los dashboards se convirtieron en la base operativa del plan de reducción.',
      role: 'Practicante de Business Intelligence · Costos y Presupuesto',
      context: 'Unidad minera · Nexa Resources',
      tools: ['Power BI', 'Power Pivot', 'DAX', 'SAP FICO / FM / PS', 'Power Query'],
      quote: 'Una sola capa de verdad para decidir todos los días.',
      evidence: {
        status: 'Caso laboral · cifras ficticias por confidencialidad',
        note: 'No hay repositorio público ni dataset abierto de este proyecto. La evidencia disponible es el CV y la descripción del caso; presupuestos, costos y dashboards internos no se publican.',
        links: [
          { label: 'CV (PDF) — experiencia y logros', type: 'file', path: 'CV_Fabian_Urteaga_Ramirez.pdf' },
          { label: 'LinkedIn — trayectoria profesional', type: 'url', path: 'https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252' }
        ]
      }
    },
    almacen: {
      num: '03', company: 'Nexa Resources', year: '2026 · Minería', title: 'Control automatizado de salidas de almacén',
      lead: 'Diseñé e implementé un control que antes no existía: cada salida de almacén pasó a validarse contra costos y valorizaciones.',
      tags: ['Automatización low-code', 'Control de costos', 'Valorización', 'SAP'],
      metrics: [
        { value: '+S/ 50,000', label: 'evitados (ilustrativo)' },
        { value: '0 → 1', label: 'control de salidas' },
        { value: 'Automatizado', label: 'proceso recurrente' }
      ],
      challenge: 'Las salidas de almacén no tenían un control sistematizado. Sin validación oportuna de costos y valorizaciones, las diferencias podían pasar desapercibidas y afectar el gasto real frente al presupuesto.',
      bullets: [
        'Diseñé e implementé el control automatizado de salidas de almacén, cerrando un vacío de control que existía en la operación.',
        'Validé costos y valorizaciones para asegurar que cada salida estuviera correctamente registrada y sustentada.',
        'Integré el control a la rutina de costos, generando alertas tempranas sobre desviaciones.'
      ],
      impact: 'Más de S/ 50,000 evitados (cifra ilustrativa) al validar costos y valorizaciones, con un control que antes no existía y que ahora forma parte de la rutina operativa.',
      role: 'Practicante de Business Intelligence · Costos y Presupuesto',
      context: 'Unidad minera · Nexa Resources',
      tools: ['Automatización low-code', 'Control de costos', 'Valorización', 'SAP'],
      quote: 'Un buen control no solo detecta: evita que el error llegue al resultado.',
      evidence: {
        status: 'Caso laboral · cifras ficticias por confidencialidad',
        note: 'No hay repositorio público ni dataset abierto de este proyecto. La evidencia disponible es el CV y la descripción del caso; las salidas de almacén y valorizaciones originales son información interna.',
        links: [
          { label: 'CV (PDF) — experiencia y logros', type: 'file', path: 'CV_Fabian_Urteaga_Ramirez.pdf' },
          { label: 'LinkedIn — trayectoria profesional', type: 'url', path: 'https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252' }
        ]
      }
    },
    etl: {
      num: '04', company: 'Proyecto de datos', year: 'ETL + BI · Suministros', title: 'ETL en Python y Power BI para suministros',
      lead: 'Unifiqué dos bases de Access con más de 1 millón de filas y las convertí en un modelo de Power BI para monitorear suministros en línea.',
      tags: ['Python', 'Power Query', 'Power BI', 'Access'],
      metrics: [
        { value: '+1,000,000', label: 'filas procesadas' },
        { value: '2 → 1', label: 'bases unificadas' },
        { value: 'En línea', label: 'seguimiento en Power BI' }
      ],
      challenge: 'La información de suministros de Lima estaba repartida en dos bases de Access con más de un millón de filas. Consolidarla y depurarla manualmente hacía inviable un seguimiento actualizado.',
      bullets: [
        'Unifiqué y depuré 2 bases de Access con más de 1 millón de filas de suministros de Lima usando Python y Power Query.',
        'Diseñé el modelo de datos en Power BI para monitorear los suministros en línea.',
        'Estandaricé la limpieza y documenté el flujo para que el proceso fuera repetible.'
      ],
      impact: 'El seguimiento de suministros pasó a un modelo en línea y reproducible, con una base confiable de más de 1 millón de registros.',
      role: 'Analista de datos · ETL y modelado',
      context: 'Datos de suministros · Lima, Perú',
      tools: ['Python', 'pandas', 'Power Query', 'Power BI', 'Access'],
      quote: 'Primero datos confiables. Después, decisiones.',
      evidence: {
        status: 'Caso laboral · cifras ficticias por confidencialidad',
        note: 'No hay repositorio público ni dataset abierto de este proyecto. La evidencia disponible es el CV y la descripción del caso; las bases Access originales de suministros no son públicas.',
        links: [
          { label: 'CV (PDF) — experiencia y logros', type: 'file', path: 'CV_Fabian_Urteaga_Ramirez.pdf' },
          { label: 'LinkedIn — trayectoria profesional', type: 'url', path: 'https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252' }
        ]
      }
    },
    lowcode: {
      num: '05', company: 'Nexa Resources · OCA Global', year: 'Low-code · Tiempo real', title: 'Aplicaciones low-code con monitoreo en tiempo real',
      lead: 'Arquitectura de datos y modelo de tablas para Sistema Central de Contratos (Nexa) y OperationSmart (OCA Global), dos apps low-code con monitoreo en tiempo real.',
      tags: ['Power Apps', 'AppSheet', 'Dataverse', 'Modelado de datos'],
      metrics: [
        { value: '2', label: 'aplicaciones' },
        { value: '2', label: 'organizaciones' },
        { value: 'Tiempo real', label: 'monitoreo' }
      ],
      challenge: 'Dos operaciones necesitaban digitalizar procesos y monitorear su ejecución en tiempo real sin desarrollar software a medida desde cero.',
      bullets: [
        'Diseñé la arquitectura de tablas y el modelo de datos de Sistema Central de Contratos en Power Apps para Nexa Resources.',
        'Hice lo propio en OperationSmart, una aplicación low-code en AppSheet para OCA Global.',
        'Estructuré las entidades y relaciones para habilitar el monitoreo en tiempo real de la operación.'
      ],
      impact: 'Dos aplicaciones low-code con una base de datos pensada para operar y monitorear en tiempo real en dos organizaciones distintas.',
      role: 'Diseño de arquitectura de datos · Low-code',
      context: 'Sistema Central de Contratos (Nexa) · OperationSmart (OCA Global)',
      tools: ['Power Apps', 'AppSheet', 'Dataverse', 'Modelado de datos'],
      quote: 'La mejor app empieza por un buen modelo de datos.',
      evidence: {
        status: 'Casos laborales · aplicaciones internas no públicas',
        note: 'No hay repositorio público ni demo abierta de estas aplicaciones. La evidencia disponible es el CV y la descripción del caso; las apps low-code y sus datos pertenecen a organizaciones privadas.',
        links: [
          { label: 'CV (PDF) — experiencia y logros', type: 'file', path: 'CV_Fabian_Urteaga_Ramirez.pdf' },
          { label: 'LinkedIn — trayectoria profesional', type: 'url', path: 'https://www.linkedin.com/in/fabian-urteaga-ramirez-454750252' }
        ]
      }
    }
  },

  /* Panel de operación: dos vistas con series ilustrativas etiquetadas en pantalla.
     Todas las cifras son ficticias. */
  panel: {
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    opexCapex: {
      opex: {
        unit: 'S/ M',
        budget: [0.41, 0.40, 0.42, 0.41, 0.42, 0.42, 0.41, 0.42, 0.41, 0.42, 0.41, 0.42],
        real: [0.41, 0.39, 0.41, 0.39, 0.38, 0.37, 0.35, 0.35, 0.34, 0.34, 0.33, 0.33]
      },
      capex: {
        unit: 'US$ M',
        budget: [0.17, 0.16, 0.18, 0.17, 0.17, 0.16, 0.16, 0.17, 0.17, 0.18, 0.17, 0.16],
        real: [0.17, 0.15, 0.17, 0.16, 0.16, 0.15, 0.15, 0.15, 0.16, 0.16, 0.15, 0.14]
      }
    },
    overtime: {
      rows: [
        { turno: 'Turno 1', solicitadas: 33200, validadas: 31800 },
        { turno: 'Turno 2', solicitadas: 34000, validadas: 32700 },
        { turno: 'Turno 3', solicitadas: 32800, validadas: 31400 }
      ]
    }
  }
};
