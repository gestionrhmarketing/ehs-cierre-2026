/**
 * Datos aprobados para proyección — EHS Integral | Cierre anual 2026
 * 12 capítulos: Portada + 10 secciones ejecutivas + Cierre.
 * Fuente: EHS PRESENTACIÓN (8 diapositivas adjuntas).
 * Versión 100% independiente de EHS Integral.
 */

export const PRESENTATION_DATA = Object.freeze({
  brand: {
    id: 'ehs-integral',
    name: 'EHS Integral',
    documentTitle: 'EHS Integral | Cierre anual 2026',
    logoWhite: './assets/img/ehs-logo-blanco.png',
    director: 'ATTE. CECILIA VALDESPINO LUVIANO',
    signature: 'GERENCIA EHS',
  },

  meta: {
    year: 2026,
    comparisonYear: 2025,
    currency: 'MXN',
    financialPeriod: 'Enero–diciembre 2025 vs. enero–diciembre 2026',
  },

  chapters: [
    // 01. Portada
    {
      id: 'portada',
      index: 1,
      label: 'Portada',
      kicker: 'Presentación ejecutiva',
      title: 'Cierre anual',
      titleItalic: '2026',
      subtitle: 'Consultoría EHS · Seguridad e Higiene · Capacitación',
      periodNote: 'Resultados de consultoría · Comparativo 2025 vs. 2026',
    },

    // 02. Facturación 2025 y 2026
    {
      id: 'facturacion',
      index: 2,
      label: 'Facturación 25–26',
      kicker: '01 · Facturación 2025 y 2026',
      title: 'Facturación 2025 y 2026',
      periodLabel: 'Desglose anual y mensual en MXN',
      revenue: {
        previous: 6018911.20,
        current: 8683747.15,
        growthLabel: '+18% reportado',
        unit: 'MXN',
      },
      kpis: [
        { eyebrow: 'Volumen de consultoría', val: '175 servicios otorgados' },
        { eyebrow: 'Cartera atendida', val: '63 clientes atendidos' },
        { eyebrow: 'Adquisición comercial', val: '32 clientes nuevos' },
      ],
    },

    // 03. Ingresos / Facturación 2025 vs 2026 (Mes por mes)
    {
      id: 'ingresos-mensual',
      index: 3,
      label: 'Mes por mes',
      kicker: '02 · Desglose mes por mes (2025 vs. 2026)',
      title: 'Evolución mensual 2025 vs. 2026',
      periodLabel: 'Enero–diciembre · Misma escala en MXN',
      summary: 'Cuatro meses de 2026 superaron $1,000,000 MXN (Mayo, Octubre, Noviembre y Diciembre)',
      scaleMax: 1300000,
      unit: 'MXN',
      months: [
        { short: 'Ene', name: 'Enero', y2025: 238140.00, y2026: 238140.00, highlight: false },
        { short: 'Feb', name: 'Febrero', y2025: 573320.00, y2026: 231535.00, highlight: false },
        { short: 'Mar', name: 'Marzo', y2025: 410545.00, y2026: 661426.00, highlight: false },
        { short: 'Abr', name: 'Abril', y2025: 765134.00, y2026: 556295.00, highlight: false },
        { short: 'May', name: 'Mayo', y2025: 353163.00, y2026: 1022923.00, highlight: true },
        { short: 'Jun', name: 'Junio', y2025: 649519.00, y2026: 636465.00, highlight: false },
        { short: 'Jul', name: 'Julio', y2025: 778454.00, y2026: 791648.38, highlight: false },
        { short: 'Ago', name: 'Agosto', y2025: 769439.00, y2026: 512123.00, highlight: false },
        { short: 'Sep', name: 'Septiembre', y2025: 421970.20, y2026: 859938.77, highlight: false },
        { short: 'Oct', name: 'Octubre', y2025: 372369.00, y2026: 1151249.00, highlight: true },
        { short: 'Nov', name: 'Noviembre', y2025: 686858.00, y2026: 1010924.00, highlight: false },
        { short: 'Dic', name: 'Diciembre', y2025: 1215499.00, y2026: 1011080.00, highlight: false },
      ],
      highlights: [
        { month: 'Octubre', amount: 1151249.00 },
        { month: 'Mayo', amount: 1022923.00 },
      ],
      ingresosNote: 'Ingresos mes por mes (flujo cobrado): espacio reservado, pendiente de captura en el reporte.',
    },

    // 04. Número de Servicios
    {
      id: 'servicios',
      index: 4,
      label: 'Número de servicios',
      kicker: '03 · Número de servicios',
      title: 'Servicios y cursos comparados con 2025',
      periodLabel: 'Cursos impartidos, servicios, normas entregadas y clientes de RH',
      courses: {
        previous: 262,
        current: 273,
        delta: 11,
        growthPct: 4.2,
      },
      services: {
        previous: 133,
        current: 195,
        delta: 62,
        growthPct: 46.6,
      },
      norms: {
        label: 'Pendiente de captura',
      },
      clientsRH: {
        label: 'Pendiente de captura',
      },
    },

    // 05. Metas 2026
    {
      id: 'metas-2026',
      index: 5,
      label: 'Metas 2026',
      kicker: '04 · Metas 2026',
      title: 'Qué nos propusimos y qué logramos',
      periodLabel: 'Resultados alcanzados en consultoría · 2026',
      goals: [
        'Crecimiento con nuevos clientes de prestigio.',
        'Desarrollo de clientes cautivos y potenciales.',
        'Disminución de los tiempos de entrega de los estudios.',
        'Se mejoró la calidad de los entregables (más ejecutivo).',
        'Mayor diversificación de los servicios de consultoría.',
      ],
      note: 'Cinco ejes alcanzados durante 2026, superando la base anual de facturación 2025 ($6,018,911.20 MXN) hasta $8,683,747.15 MXN.',
    },

    // 06. Volumen y Cartera atendida en el 2026
    {
      id: 'cartera',
      index: 6,
      label: 'Volumen y cartera',
      kicker: '05 · Volumen y cartera atendida en 2026',
      title: 'Alcance comercial y volumen operativo',
      periodLabel: 'Indicadores independientes reportados · EHS Integral',
      servicesGranted: 175,
      clientsTotal: 63,
      clientsNew: 32,
      volumeBars: [
        { name: 'Cursos impartidos 2026', count: 273, note: 'vs. 262 en 2025 (+11)', sharePct: 100 },
        { name: 'Servicios ejecutados 2026', count: 195, note: 'vs. 133 en 2025 (+62)', sharePct: 71.4 },
        { name: 'Servicios otorgados (cartera)', count: 175, note: 'Cierre de consultoría', sharePct: 64.1 },
      ],
      note: 'Cada cifra corresponde a un indicador independiente reportado en el cierre anual de consultoría.',
    },

    // 07. Quiénes éramos y quiénes somos
    {
      id: 'identidad',
      index: 7,
      label: 'Quiénes somos',
      kicker: '06 · Quiénes éramos y quiénes somos',
      title: 'Del Top 10 al Top 5 en el Estado de México',
      periodLabel: 'Posicionamiento competitivo 2025 → 2026',
      before: {
        year: '2025 · Quiénes éramos',
        summary: 'En 2025 competíamos entre los primeros 10 lugares en el Estado de México, operando con un equipo de 6 colaboradores enfocado en consolidar nuestra presencia.',
      },
      now: {
        year: '2026 · Quiénes somos',
        summary: 'Al día de hoy nos encontramos entre los primeros 5 lugares de los proveedores de servicios de seguridad e higiene en el Estado de México, con un equipo fortalecido de 10 colaboradores.',
      },
      quote: 'Pasamos de competir entre los primeros 10 lugares a posicionarnos hoy dentro de los primeros 5 proveedores de seguridad e higiene en el Estado de México.',
    },

    // 08. Cuántas personas éramos en 2025 y cuántas somos en 2026
    {
      id: 'personas',
      index: 8,
      label: 'Equipo 25 vs 26',
      kicker: '07 · Equipo de trabajo',
      title: 'Cuántas personas éramos y cuántas somos',
      periodLabel: 'Plantilla de colaboradores · 2025 vs. 2026',
      y2025: {
        count: 6,
        display: '6',
        label: '6 colaboradores en 2025',
        note: 'Equipo base con el que arrancamos el crecimiento operativo.',
      },
      y2026: {
        count: 10,
        display: '10',
        label: '10 colaboradores en 2026',
        note: 'Cuatro integrantes adicionales para ampliar capacidad y respuesta técnica.',
      },
    },

    // 09. Qué aprendimos en el 2026
    {
      id: 'aprendizaje',
      index: 9,
      label: 'Qué aprendimos',
      kicker: '08 · Qué aprendimos en el 2026',
      title: 'Protagonistas de nuestro crecimiento',
      periodLabel: 'Aprendizajes clave del equipo · 2026',
      coreLearning: 'Hoy nuestros colaboradores no solo forman parte de la empresa, se sienten protagonistas de su crecimiento; han reconocido que cada aportación cuenta, que sus conocimientos, habilidades y experiencias tienen un valor único y que cada persona contribuye a construir una empresa más sólida, competitiva y exitosa.',
      pillars: [
        { name: 'Talento y habilidades', desc: 'Descubrir parte de las habilidades profesionales y talentos de cada integrante.' },
        { name: 'Criterio consultivo', desc: 'Reconocerse como asesores y consultores capaces de resolver y tomar decisiones.' },
        { name: 'Reconocimiento mutuo', desc: 'Tener la capacidad de reconocer los logros personales y los del equipo.' },
        { name: 'Desarrollo de clientes', desc: 'Acompañar a cada cliente con soluciones técnicas de mayor alcance y valor.' },
      ],
    },

    // 10. Porcentaje de Crecimiento vs. el año anterior
    {
      id: 'crecimiento',
      index: 10,
      label: 'Crecimiento vs 2025',
      kicker: '09 · Porcentaje de crecimiento vs. el año anterior',
      title: 'Crecimiento 2026 frente a 2025',
      periodLabel: 'Indicadores reportados · Sin utilidad ni margen',
      headlinePct: '+18%',
      headlineLabel: 'Crecimiento del 18% en facturación',
      metrics: [
        { label: 'Plantilla de colaboradores (6 → 10)', value: '+66.7%', pctBar: 100 },
        { label: 'Servicios ejecutados (133 → 195)', value: '+46.6%', pctBar: 74 },
        { label: 'Crecimiento en facturación (reportado)', value: '+18.0%', pctBar: 44 },
        { label: 'Cursos impartidos (262 → 273)', value: '+4.2%', pctBar: 22 },
      ],
    },

    // 11. Metas para el 2027
    {
      id: 'metas-2027',
      index: 11,
      label: 'Metas 2027',
      kicker: '10 · Metas para el 2027',
      title: 'Metas y prioridades para 2027',
      periodLabel: 'Plan de crecimiento sostenible · EHS Integral',
      areaPriorities: [
        { area: 'Facturación (+25%)', goal: 'Incrementar 25% la facturación respecto a 2026 en los siguientes 10 meses.' },
        { area: 'Servicios (+25%)', goal: 'Incrementar 25% el número de servicios de consultoría en 10 meses.' },
        { area: 'Plantilla (+25%)', goal: 'Ampliar 25% la plantilla de consultoría para sostener la operación.' },
        { area: 'Entregas (−25%)', goal: 'Disminuir 25% los tiempos de entrega respecto a 2026.' },
        { area: 'Calidad y servicio', goal: 'Mantener calidad ejecutiva y atención al cliente sin descuidos.' },
        { area: 'Equipo autónomo', goal: 'Consolidar un equipo autónomo, comprometido y orientado a resultados.' },
      ],
      suggestedTargets: [
        'Incrementar en un 25% la facturación, el número de servicios y la plantilla de consultoría respecto a 2026 en los siguientes 10 meses.',
        'Disminuir los tiempos de entrega en un 25% respecto a 2026 en el siguiente año sin descuidar la calidad y la atención al cliente.',
        'Prioridad 2027: consolidar un equipo autónomo, comprometido y orientado a resultados para impulsar el crecimiento sostenible de la empresa.',
      ],
    },

    // 12. Cierre
    {
      id: 'cierre',
      index: 12,
      label: 'Cierre',
      kicker: 'EHS Integral · Rumbo a 2027',
      titleItalic: 'Cada aportación cuenta',
      closingCopy: 'Gracias a todo el equipo por construir una empresa más sólida, competitiva y exitosa. Consolidemos juntos un equipo autónomo, comprometido y orientado a resultados.',
      priorities: [
        'ATTE. CECILIA VALDESPINO LUVIANO',
        'GERENCIA EHS · EHS INTEGRAL',
      ],
      areas: ['Organización', 'Autonomía', 'Resultados'],
    },
  ],
});
