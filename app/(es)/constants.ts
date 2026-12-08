import type { Principle, ReadingPath } from '@/app/(es)/types'
import type { ChartSeries } from '@/lib/charts/types'

/** The hero chart follows this many dollars through the S&P 500. */
export const GROWTH_START = 100

export const GROWTH_SERIES: ChartSeries[] = [
  { key: 'value', label: 'Valor en dólares', color: 'signal', kind: 'area' },
]

export const READING_PATHS: ReadingPath[] = [
  {
    id: 'desde-cero',
    title: 'Nunca ha invertido',
    text: 'Empiece por las bases y siga en orden hasta el portafolio. Las lecciones de trading pueden esperar.',
    lessons: [
      'fundamentos',
      'costa-rica',
      'mercados-e-indices',
      'etfs',
      'bonos',
      'portafolio',
    ],
  },
  {
    id: 'local-o-extranjero',
    title: 'Quiere comparar lo local con lo extranjero',
    text: 'La lección 2 pone lado a lado costos, impuestos, regulación, acceso, mínimos y moneda. La 4 y la 5 entran al detalle de los ETF y los bonos.',
    lessons: ['costa-rica', 'etfs', 'bonos'],
  },
  {
    id: 'trading',
    title: 'Quiere hacer trading',
    text: 'Lea primero la gestión de riesgo. Siga con las velas, el análisis técnico y las estrategias, y practique en el simulador sin plata real.',
    lessons: [
      'gestion-de-riesgo',
      'velas',
      'analisis-tecnico',
      'estrategias',
      'simulador',
    ],
  },
  {
    id: 'bitcoin',
    title: 'Viene por Bitcoin',
    text: 'La lección 11 se puede leer sola. Si le falta base, la 1 explica el riesgo y la 10, cuánto poner en algo que puede caer a la mitad.',
    lessons: ['bitcoin-y-cripto', 'fundamentos', 'gestion-de-riesgo'],
  },
  {
    id: 'estrategias-avanzadas',
    title: 'Ya opera y quiere estrategias con evidencia',
    text: 'Las lecciones 13 y 14 repasan las estrategias que se han estudiado por décadas y lo que queda de cada una después de los costos. La 15 enseña a probar una regla sin engañarse.',
    lessons: ['tendencia-y-momentum', 'reversion-y-pares', 'backtesting'],
  },
  {
    id: 'automatizar',
    title: 'Quiere automatizar con un bot o con IA',
    text: 'Antes de programar, una regla escrita y un límite de pérdida. Después, cómo probarla, qué controles necesita un bot y qué puede hacer un agente de IA mientras usted aprueba cada orden.',
    lessons: [
      'estrategias',
      'gestion-de-riesgo',
      'backtesting',
      'bots-de-trading',
      'ia-y-agentes',
    ],
  },
]

export const PRINCIPLES: Principle[] = [
  {
    id: 'fuentes',
    title: 'Cada cifra tiene fuente y fecha',
    text: 'Los precios, las comisiones, los impuestos y las leyes llevan una referencia que usted puede abrir, con el día en que se consultó.',
  },
  {
    id: 'supuestos',
    title: 'Los simuladores muestran sus supuestos',
    text: 'Cuando un cálculo depende de un rendimiento supuesto, el supuesto está a la vista y se puede cambiar. Ninguna proyección es un pronóstico.',
  },
  {
    id: 'privacidad',
    title: 'Sin cuentas ni rastreo',
    text: 'El avance y las notas de las pruebas se guardan en su navegador. El curso no pide registro y no usa analítica.',
  },
  {
    id: 'educativo',
    title: 'No es asesoría',
    text: 'El curso explica cómo funciona cada instrumento, cuánto cuesta y cómo se pierde plata con él. No le dice qué comprar. Para su caso, consulte a un profesional autorizado.',
  },
]
