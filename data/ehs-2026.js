/**
 * Datos aprobados para proyección — EHS Integral | Cierre anual 2026
 * Versión independiente: sin datos, logotipos ni estilos de otras marcas.
 */

export const PRESENTATION_DATA = Object.freeze({
  brand: {
    id: 'ehs-integral',
    name: 'EHS Integral',
    documentTitle: 'EHS Integral | Cierre anual 2026',
    logoWhite: './assets/img/ehs-logo-blanco.png',
    favicon: './assets/img/ehs-isotipo.png',
    signature: 'Gerencia EHS',
  },

  meta: {
    year: 2026,
    nextYear: 2027,
  },

  chapters: [
    {
      id: 'portada',
      index: 1,
      label: 'Portada',
      kicker: 'EHS Integral · Presentación anual',
      title: 'Cierre anual',
      year: '2026',
      subtitle: 'Resultados de consultoría',
      hint: 'Desplaza hacia abajo o usa las flechas del teclado para avanzar',
    },
    {
      id: 'metas',
      index: 2,
      label: 'Metas',
      kicker: '01 · Lo que nos propusimos',
      title: 'Tres metas al inicio de 2026',
      periodLabel: 'Objetivos definidos para el año · Consultoría EHS',
      intro: 'Al arrancar el año nos trazamos tres frentes claros para fortalecer nuestra operación y respuesta al cliente.',
      goals: [
        {
          code: '01',
          eyebrow: 'Objetivo 01',
          text: 'Incrementar el número de servicios respecto a 2025',
        },
        {
          code: '02',
          eyebrow: 'Objetivo 02',
          text: 'Ampliar la plantilla de consultoría',
        },
        {
          code: '03',
          eyebrow: 'Objetivo 03',
          text: 'Reducir los tiempos de entrega',
        },
      ],
    },
    {
      id: 'alcance',
      index: 3,
      label: 'Alcance',
      kicker: '02 · Nuestro alcance',
      title: 'Volumen y cartera atendida en 2026',
      periodLabel: 'Indicadores reportados de forma independiente',
      metrics: [
        {
          id: 'servicios',
          value: '175',
          label: 'servicios prestados',
          eyebrow: 'Operación 2026',
          featured: true,
        },
        {
          id: 'atendidos',
          value: '63',
          label: 'clientes atendidos',
          eyebrow: 'Cartera activa',
          featured: false,
        },
        {
          id: 'nuevos',
          value: '32',
          label: 'clientes nuevos',
          eyebrow: 'Incorporación',
          featured: false,
        },
      ],
      note: 'Cada cifra corresponde a un indicador independiente reportado en el cierre anual.',
    },
    {
      id: 'mejoras',
      index: 4,
      label: 'Lo que mejoró',
      kicker: '03 · Lo que mejoró',
      title: 'Avance en cumplimiento y calidad',
      periodLabel: 'Cumplimiento general de marca · 2026',
      compliance: {
        value: '70%',
        numeric: 70,
        label: 'de cumplimiento de los objetivos de la marca',
        caption: 'Indicador global de marca, acompañado de tres avances operativos reportados.',
      },
      improvements: [
        {
          code: '01',
          title: 'Entregas de estudios más rápidas',
          detail: 'Mayor agilidad en respuesta y entrega frente al ritmo previo.',
        },
        {
          code: '02',
          title: 'Entregables más ejecutivos',
          detail: 'Mejor calidad de presentación y claridad para la toma de decisiones.',
        },
        {
          code: '03',
          title: 'Mayor variedad de servicios de consultoría',
          detail: 'Portafolio más diverso para acompañar distintas necesidades técnicas.',
        },
      ],
    },
    {
      id: 'crecimiento',
      index: 5,
      label: 'Crecimiento y equipo',
      kicker: '04 · Crecimiento y equipo',
      title: 'Crecer con orden y criterio propio',
      periodLabel: 'Dato anual reportado · Consultoría EHS',
      growth: {
        value: '+27%',
        label: 'de crecimiento en facturación',
      },
      story: 'Detrás del resultado estuvo la evolución del equipo: aprendimos a organizar y priorizar nuestras actividades, y los consultores ganaron autonomía para resolver y tomar decisiones.',
      pillars: [
        {
          eyebrow: 'Organización y enfoque',
          title: 'Priorizar para cumplir',
          body: 'El equipo aprendió a ordenar sus actividades y enfocarse en lo más importante para sostener el ritmo del año.',
        },
        {
          eyebrow: 'Autonomía consultiva',
          title: 'Resolver y decidir con criterio',
          body: 'Los consultores se consolidaron como asesores capaces de resolver retos en campo y tomar decisiones con confianza.',
        },
      ],
    },
    {
      id: 'cierre',
      index: 6,
      label: 'Cierre',
      kicker: 'EHS Integral · Rumbo a 2027',
      title: 'Cada aportación cuenta',
      gratitude: 'Gracias a todo el equipo de EHS Integral por su compromiso, su criterio técnico y cada esfuerzo que hizo posible este año.',
      priorityHeading: 'Prioridad 2027',
      priorityText: 'Consolidar un equipo autónomo, comprometido y orientado a resultados para impulsar el crecimiento sostenible de EHS.',
      signature: 'Gerencia EHS',
      pillars: ['Organización', 'Autonomía', 'Resultados'],
    },
  ],
});
