import type {
  AverageFieldId,
  AverageKind,
  Breadth,
  LevelFieldId,
  MarketOption,
  RsiFieldId,
  SeriesRecipe,
  TrendChoice,
  TrendIndexPeriod,
  TrendRound,
  TrendState,
} from '@/app/analisis-tecnico/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { Tone } from '@/lib/market/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'analisis-tecnico'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'supuestos', title: 'Qué supone y qué no promete' },
  { id: 'tendencia', title: 'La tendencia está en los máximos y los mínimos' },
  { id: 'niveles', title: 'Niveles: donde el precio ya se detuvo' },
  { id: 'medias', title: 'Las medias móviles suavizan y llegan tarde' },
  { id: 'osciladores', title: 'Los osciladores miden velocidad' },
  { id: 'combinar', title: 'Más indicadores no dan más información' },
  { id: 'evidencia', title: 'Lo que queda al contar costos e intentos' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── what it assumes ── */

export const ASSUMPTION_COLUMNS: CompareColumn[] = [
  { id: 'supone', label: 'Lo que supone' },
  { id: 'no-afirma', label: 'Lo que no afirma' },
]

export const ASSUMPTION_ROWS: CompareRow[] = [
  {
    id: 'precio',
    label: 'El precio',
    cells: {
      supone:
        'Resume lo que hicieron todos los que compraron y vendieron, con la información y las expectativas que tenían en ese momento.',
      'no-afirma':
        'Que ese precio sea el correcto. Las noticias y los estados financieros lo siguen moviendo; el gráfico muestra el efecto.',
    },
  },
  {
    id: 'tendencia',
    label: 'La tendencia',
    cells: {
      supone:
        'Un movimiento en marcha tiende a durar algo más de lo que duraría por puro azar.',
      'no-afirma': 'Cuánto va a durar ni hasta qué precio va a llegar.',
    },
  },
  {
    id: 'repeticion',
    label: 'La repetición',
    cells: {
      supone:
        'Ante situaciones parecidas, la gente reacciona de manera parecida, y eso deja formas reconocibles en el gráfico.',
      'no-afirma':
        'Que una forma termine igual que la vez anterior. Por eso cada lectura lleva el precio que la dejaría sin validez.',
    },
  },
]

/* ── trend ── */

/** Swings closer than this to the previous one count as the same price. */
export const SWING_TOLERANCE = 0.6

export const TREND_CHOICES: TrendChoice[] = [
  {
    id: 'alcista',
    label: 'Alcista',
    rule: 'Los máximos marcados suben y los mínimos también.',
  },
  {
    id: 'bajista',
    label: 'Bajista',
    rule: 'Los máximos marcados bajan y los mínimos también.',
  },
  {
    id: 'lateral',
    label: 'Lateral',
    rule: 'Los máximos se repiten en la misma zona y los mínimos también. Ninguno avanza.',
  },
]

export const TREND_TONES: Record<TrendState, Tone> = {
  alcista: 'bull',
  bajista: 'bear',
  lateral: 'primary',
}

/** The rounds of the drill, in the order they are played. */
export const TREND_ROUNDS: TrendRound[] = [
  {
    id: 'alcista-clara',
    answer: 'alcista',
    start: 100,
    seed: 811,
    legs: [
      { to: 105, bars: 7 },
      { to: 102.5, bars: 4 },
      { to: 109, bars: 8 },
      { to: 106, bars: 4 },
      { to: 113, bars: 8 },
      { to: 110.2, bars: 4 },
      { to: 116, bars: 7 },
    ],
  },
  {
    id: 'lateral-amplio',
    answer: 'lateral',
    start: 100,
    seed: 812,
    legs: [
      { to: 103.2, bars: 6 },
      { to: 97, bars: 7 },
      { to: 103.5, bars: 8 },
      { to: 96.8, bars: 7 },
      { to: 103, bars: 7 },
      { to: 97.2, bars: 7 },
      { to: 102, bars: 5 },
    ],
  },
  {
    id: 'bajista-clara',
    answer: 'bajista',
    start: 100,
    seed: 813,
    legs: [
      { to: 95, bars: 7 },
      { to: 97.5, bars: 4 },
      { to: 91, bars: 8 },
      { to: 94, bars: 4 },
      { to: 87, bars: 8 },
      { to: 89.8, bars: 4 },
      { to: 84, bars: 7 },
    ],
  },
  {
    id: 'lateral-termina-arriba',
    answer: 'lateral',
    start: 100,
    seed: 814,
    legs: [
      { to: 96.5, bars: 6 },
      { to: 103, bars: 8 },
      { to: 97, bars: 7 },
      { to: 103.4, bars: 8 },
      { to: 96.6, bars: 7 },
      { to: 103.2, bars: 8 },
    ],
    note: 'El gráfico termina más arriba de donde empezó, pero solo porque acaba en la parte alta del rango.',
  },
  {
    id: 'alcista-con-retroceso',
    answer: 'alcista',
    start: 100,
    seed: 815,
    legs: [
      { to: 108, bars: 9 },
      { to: 103, bars: 6 },
      { to: 112, bars: 9 },
      { to: 106.5, bars: 6 },
      { to: 116, bars: 9 },
      { to: 110.5, bars: 6 },
    ],
    note: 'Las últimas velas bajan, pero el mínimo que dejan sigue por encima del anterior.',
  },
  {
    id: 'bajista-con-rebotes',
    answer: 'bajista',
    start: 100,
    seed: 816,
    legs: [
      { to: 93, bars: 8 },
      { to: 97.5, bars: 5 },
      { to: 89, bars: 8 },
      { to: 94, bars: 5 },
      { to: 85.5, bars: 8 },
      { to: 90.5, bars: 5 },
    ],
    note: 'Los rebotes son fuertes y el último sigue en marcha, pero ninguno superó el máximo anterior.',
  },
  {
    id: 'lateral-estrecho',
    answer: 'lateral',
    start: 100,
    seed: 817,
    legs: [
      { to: 101.6, bars: 5 },
      { to: 98.6, bars: 6 },
      { to: 101.8, bars: 6 },
      { to: 98.4, bars: 6 },
      { to: 101.5, bars: 6 },
      { to: 98.7, bars: 6 },
      { to: 101.2, bars: 5 },
    ],
  },
  {
    id: 'alcista-lenta',
    answer: 'alcista',
    start: 100,
    seed: 818,
    legs: [
      { to: 102.8, bars: 8 },
      { to: 100.9, bars: 5 },
      { to: 105, bars: 8 },
      { to: 103, bars: 5 },
      { to: 107.4, bars: 8 },
      { to: 105.3, bars: 5 },
      { to: 109.6, bars: 7 },
    ],
    note: 'La pendiente es suave y abundan las velas rojas, pero cada máximo y cada mínimo quedó más arriba que el anterior.',
  },
  {
    id: 'bajista-lenta',
    answer: 'bajista',
    start: 100,
    seed: 819,
    legs: [
      { to: 97.6, bars: 7 },
      { to: 99.1, bars: 4 },
      { to: 95.2, bars: 7 },
      { to: 96.9, bars: 4 },
      { to: 92.8, bars: 7 },
      { to: 94.4, bars: 4 },
      { to: 90.5, bars: 7 },
    ],
  },
]

export const TREND_DRILL_CAPTION =
  'Datos de ejemplo. Nueve gráficos en un orden fijo; después de la última ronda, la serie vuelve a empezar.'

export const TREND_ANATOMY_CAPTION =
  'Datos de ejemplo. Las flechas verdes marcan máximos y mínimos cada vez más altos, y la línea punteada une los mínimos. Primero un cierre cae debajo de la línea, después aparece un máximo más bajo y por último un mínimo más bajo. Con ese mínimo, la secuencia alcista quedó rota.'

/** An uptrend that ends: the last high is lower and the last low breaks the line. */
export const TREND_ANATOMY: SeriesRecipe = {
  start: 100,
  seed: 61,
  legs: [
    { to: 104.5, bars: 6 },
    { to: 101.8, bars: 4 },
    { to: 108.5, bars: 7 },
    { to: 105.3, bars: 4 },
    { to: 112, bars: 7 },
    { to: 108.8, bars: 4 },
    { to: 115.5, bars: 7 },
    { to: 112.3, bars: 4 },
    { to: 118, bars: 6 },
    { to: 114.2, bars: 5 },
    { to: 116.4, bars: 5 },
    { to: 109.5, bars: 7 },
  ],
}

/* ── levels ── */

export const LEVEL_SEED = 73
/** Half the height of the zone around a level, in price units. */
export const LEVEL_TOLERANCE = 0.3
/** A swing is the most extreme bar among this many neighbours on each side. */
export const LEVEL_SWING_SPAN = 2
export const LEVEL_RESISTANCE = 104
export const LEVEL_SUPPORT = 98

export const LEVEL_FIELDS: SliderDefinition<LevelFieldId>[] = [
  {
    id: 'level',
    label: 'Precio de la línea',
    min: 96,
    max: 110,
    step: 0.25,
    initial: 104,
    format: 'price',
  },
]

export const BREAKOUT_SEEDS = { confirmada: 91, fallida: 97 }
/** Sessions averaged to judge whether a breakout came with unusual volume. */
export const BREAKOUT_LOOKBACK = 10

/* ── moving averages and oscillators share two example markets ── */

export const MARKETS: MarketOption[] = [
  {
    value: 'tendencia',
    label: 'Con tendencia',
    averageNote:
      'Esta serie pasa unas 60 sesiones sin dirección, sube durante unas 90 y cae durante 60 más. El cruce entra tarde y sale tarde, pero se queda con el centro de la subida y se aparta de buena parte de la caída.',
    rsiNote:
      'Mientras la subida dura, el RSI vuelve una y otra vez a la zona alta y el precio sigue avanzando. La lectura alta describe la fuerza del movimiento.',
  },
  {
    value: 'lateral',
    label: 'Lateral',
    averageNote:
      'Sin tendencia, la media rápida cruza a la lenta en cada vaivén. La regla compra cuando el precio ya subió y vende cuando ya bajó, y cada vuelta paga costos.',
    rsiNote:
      'En un rango, las lecturas altas suelen coincidir con el borde superior, y desde ahí el precio se devuelve. El indicador calcula lo mismo que en la serie con tendencia; lo que cambió es el mercado, y eso solo se sabe después.',
  },
]

export const MARKET_RECIPES: Record<MarketOption['value'], SeriesRecipe> = {
  // A drifting base, a long climb and the fall that follows it.
  tendencia: {
    start: 100,
    seed: 23,
    legs: [
      { to: 97, bars: 9 },
      { to: 99.4, bars: 6 },
      { to: 96.2, bars: 9 },
      { to: 98.6, bars: 6 },
      { to: 95.6, bars: 9 },
      { to: 98, bars: 6 },
      { to: 95.2, bars: 9 },
      { to: 97.4, bars: 8 },
      { to: 104, bars: 12 },
      { to: 101.5, bars: 5 },
      { to: 111, bars: 14 },
      { to: 107.5, bars: 6 },
      { to: 119, bars: 15 },
      { to: 115, bars: 7 },
      { to: 127, bars: 15 },
      { to: 123, bars: 6 },
      { to: 132, bars: 11 },
      { to: 125, bars: 9 },
      { to: 128, bars: 5 },
      { to: 118, bars: 12 },
      { to: 121, bars: 5 },
      { to: 110, bars: 14 },
      { to: 113, bars: 5 },
      { to: 104, bars: 11 },
    ],
  },
  // Swings of uneven size and length between two zones.
  lateral: {
    start: 100,
    seed: 29,
    legs: [
      { to: 103, bars: 9 },
      { to: 97.5, bars: 12 },
      { to: 102.4, bars: 7 },
      { to: 98.2, bars: 6 },
      { to: 103.2, bars: 13 },
      { to: 97, bars: 11 },
      { to: 101.8, bars: 6 },
      { to: 98.5, bars: 7 },
      { to: 102.8, bars: 12 },
      { to: 97.4, bars: 10 },
      { to: 102, bars: 8 },
      { to: 98, bars: 9 },
      { to: 103, bars: 12 },
      { to: 97.8, bars: 11 },
      { to: 101.5, bars: 8 },
      { to: 99.5, bars: 6 },
      { to: 102.6, bars: 9 },
      { to: 98.4, bars: 10 },
      { to: 101, bars: 7 },
    ],
  },
}

export const AVERAGE_KINDS: ChoiceOption<AverageKind>[] = [
  { value: 'sma', label: 'Simple (SMA)' },
  { value: 'ema', label: 'Exponencial (EMA)' },
]

export const AVERAGE_KIND_NAMES: Record<AverageKind, string> = {
  sma: 'SMA',
  ema: 'EMA',
}

export const AVERAGE_FIELDS: SliderDefinition<AverageFieldId>[] = [
  {
    id: 'fast',
    label: 'Media rápida (sesiones)',
    min: 3,
    max: 15,
    step: 1,
    initial: 10,
    format: 'number',
  },
  {
    id: 'slow',
    label: 'Media lenta (sesiones)',
    min: 20,
    max: 60,
    step: 5,
    initial: 30,
    format: 'number',
  },
  {
    id: 'cost',
    label: 'Costo supuesto por operación',
    min: 0,
    max: 0.005,
    step: 0.0005,
    initial: 0.001,
    format: 'percent-fine',
  },
]

export const AVERAGE_CAPTION =
  'Datos de ejemplo. Las dos series se construyeron a propósito: una con una subida y una caída largas, la otra sin dirección. La regla compra y vende al cierre de la sesión del cruce y, si termina comprada, la posición se valora al último cierre. Flechas verdes: cruces hacia arriba. Flechas rojas: cruces hacia abajo.'

export const RSI_OVERBOUGHT = 70
export const RSI_OVERSOLD = 30
/** Sessions to wait before checking where the price went after a reading. */
export const RSI_HORIZON = 10
/** Below this, a later rise rounds to nothing and is described as none. */
export const RSI_PEAK_FLOOR = 0.0005

export const RSI_CAPTION =
  'Datos de ejemplo: las mismas dos series del laboratorio de medias. Las flechas rojas marcan cada entrada del RSI en sobrecompra y las verdes, cada entrada en sobreventa.'

export const RSI_FIELDS: SliderDefinition<RsiFieldId>[] = [
  {
    id: 'period',
    label: 'Periodo del RSI (sesiones)',
    min: 5,
    max: 30,
    step: 1,
    initial: 14,
    format: 'number',
  },
]

export const DIVERGENCE_SEEDS = { giro: 47, continua: 53 }
export const DIVERGENCE_PERIOD = 14

/** Default settings of the three oscillators, as most platforms ship them. */
export const STOCHASTIC_PERIOD = 14
export const STOCHASTIC_OVERBOUGHT = 80
export const STOCHASTIC_OVERSOLD = 20

/* ── overfitting ── */

/** Sessions shown in the demo, split in two halves. */
export const OVERFIT_BARS = 300
/** Last session of the half used to choose the rule. */
export const OVERFIT_SPLIT = 149
/** Hidden sessions before the first one, so every average starts with a value. */
export const OVERFIT_WARMUP = 50
export const OVERFIT_START = 100
/** Typical size of one session's move, as a fraction of the price. */
export const OVERFIT_STEP = 0.015
export const OVERFIT_SEED = 4306
export const OVERFIT_COST = 0.001
/** How many extra series the "many at once" button adds. */
export const OVERFIT_BATCH = 50
export const OVERFIT_MAX_RUNS = 500

export const BREADTHS: Breadth[] = [
  {
    value: 'pocas',
    label: '6 combinaciones',
    kinds: ['sma'],
    fasts: [5, 10],
    slows: [20, 30, 40],
  },
  {
    value: 'medianas',
    label: '30 combinaciones',
    kinds: ['sma'],
    fasts: [3, 5, 8, 10, 12, 15],
    slows: [20, 25, 30, 40, 50],
  },
  {
    value: 'muchas',
    label: '120 combinaciones',
    kinds: ['sma', 'ema'],
    fasts: [3, 4, 5, 6, 7, 8, 10, 12, 14, 16],
    slows: [20, 25, 30, 35, 40, 50],
  },
]

/* ── evidence ── */

/**
 * SG Trend Index by period. Each figure comes from the press report cited in
 * the figure caption; the index provider's own page could not be opened.
 */
export const TREND_INDEX: TrendIndexPeriod[] = [
  {
    id: '2022',
    label: '2022',
    value: 0.273,
    digits: 1,
    isApproximate: false,
    note: 'El mejor año del índice desde que empezó a calcularse, en 2000.',
  },
  {
    id: '2023',
    label: '2023',
    value: -0.03,
    digits: 0,
    isApproximate: true,
    note: 'Pérdida cercana a 3%; otro reporte da 3,3%. La cifra no se pudo confirmar en la página del índice.',
  },
  {
    id: '2024',
    label: '2024',
    value: 0.026,
    digits: 1,
    isApproximate: false,
    note: 'Año completo, según el reporte de julio de 2025.',
  },
  {
    id: '2025-s1',
    label: '2025, al 26 de junio',
    value: -0.1048,
    digits: 2,
    isApproximate: false,
    note: 'Resultado parcial del primer semestre.',
  },
  {
    id: '2025',
    label: '2025, año completo',
    value: 0.024,
    digits: 1,
    isApproximate: false,
    note: 'El segundo semestre recuperó la caída del primero.',
  },
  {
    id: '2026',
    label: '2026, al 27 de noviembre',
    value: 0.1115,
    digits: 2,
    isApproximate: false,
    note: 'Estimación provisional, después de perder cerca de 2,85% en noviembre. Falta diciembre.',
  },
]

export const TREND_INDEX_COLUMNS: CompareColumn[] = [
  { id: 'resultado', label: 'Resultado' },
  { id: 'detalle', label: 'Detalle' },
]

export const TOOL_COLUMNS: CompareColumn[] = [
  { id: 'pregunta', label: 'Pregunta que responde' },
  { id: 'herramientas', label: 'Herramientas' },
  { id: 'falla', label: 'Cuándo falla' },
]

export const TOOL_ROWS: CompareRow[] = [
  {
    id: 'direccion',
    label: 'Dirección',
    cells: {
      pregunta: '¿Hacia dónde se mueve el precio?',
      herramientas:
        'Secuencia de máximos y mínimos, líneas de tendencia, medias móviles.',
      falla:
        'En un rango: las medias se cruzan en cada vaivén y la secuencia no avanza.',
    },
  },
  {
    id: 'lugar',
    label: 'Lugar',
    cells: {
      pregunta: '¿Dónde se detuvo antes?',
      herramientas: 'Soportes y resistencias.',
      falla:
        'Cuando la línea se traza con un solo toque, o después de ver hasta dónde llegó el precio.',
    },
  },
  {
    id: 'velocidad',
    label: 'Velocidad',
    cells: {
      pregunta: '¿Con cuánta fuerza se mueve?',
      herramientas: 'RSI, estocástico, MACD. Con uno alcanza.',
      falla:
        'En una tendencia fuerte: marcan sobrecompra durante semanas mientras el precio sigue subiendo.',
    },
  },
  {
    id: 'respaldo',
    label: 'Respaldo',
    cells: {
      pregunta: '¿Cuánta negociación acompañó el movimiento?',
      herramientas: 'Volumen.',
      falla:
        'En mercados sin una bolsa central, donde la plataforma solo ve su propio volumen.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'El análisis técnico describe lo que el precio y el volumen ya hicieron. Sirve para plantear escenarios, cada uno con el precio que lo dejaría sin validez.',
  'Una tendencia alcista deja máximos y mínimos cada vez más altos, y una bajista, cada vez más bajos. Termina cuando esa secuencia se rompe.',
  'Un nivel útil reúne varios toques en la misma zona y pocos cierres al otro lado. Si el precio lo rompe con volumen, la vieja resistencia puede pasar a servir de soporte, y al revés.',
  'Las medias móviles acompañan las tendencias y dan señales falsas en los rangos. Los osciladores salen del mismo precio, y en una tendencia fuerte la sobrecompra describe fuerza sin ser, por sí sola, una señal de venta.',
  'Una regla afinada con datos pasados suele rendir menos con datos nuevos. En las pruebas más estrictas, la ventaja de las reglas técnicas simples desapareció al descontar costos y el número de reglas probadas.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'secuencia',
    prompt:
      'Un gráfico deja máximos en 104, 107 y 110 y mínimos en 101, 103 y 106. Según la definición de tendencia, eso es…',
    options: [
      {
        id: 'a',
        text: 'Un rango lateral, porque sube y baja todo el tiempo.',
      },
      {
        id: 'b',
        text: 'Una tendencia bajista, porque después de cada máximo el precio cae.',
      },
      {
        id: 'c',
        text: 'Una tendencia alcista, porque cada máximo y cada mínimo quedan por encima del anterior.',
      },
      {
        id: 'd',
        text: 'Imposible de clasificar sin una media móvil.',
      },
    ],
    answer: 'c',
    explanation:
      'La tendencia se define con la secuencia de giros. Máximos y mínimos crecientes son una tendencia alcista aunque haya retrocesos en el camino. Deja de serlo cuando aparece un máximo más bajo seguido de un mínimo más bajo.',
  },
  {
    id: 'cambio-de-papel',
    prompt:
      'El precio rompe con mucho volumen una resistencia en 50 y días después regresa a 50. Lo que plantea el cambio de papel es que ese nivel…',
    options: [
      {
        id: 'a',
        text: 'Puede actuar ahora como soporte, y un cierre claro por debajo descartaría la ruptura.',
      },
      { id: 'b', text: 'Ya no significa nada, porque fue roto.' },
      { id: 'c', text: 'Sigue siendo una resistencia igual que antes.' },
      { id: 'd', text: 'Garantiza que el precio rebote.' },
    ],
    answer: 'a',
    explanation:
      'Quienes vendieron cerca de 50 quedaron del lado equivocado y quienes no compraron esperan otra oportunidad a ese precio. Esa es la explicación habitual de por qué la zona puede sostener al precio cuando regresa. Si el precio cierra con claridad por debajo, la ruptura falló.',
  },
  {
    id: 'periodo',
    prompt:
      'Usted cambia una media móvil de 50 sesiones por una de 10 en el mismo gráfico. La media nueva…',
    options: [
      { id: 'a', text: 'Elimina las señales falsas.' },
      {
        id: 'b',
        text: 'Reacciona más tarde y da menos señales.',
      },
      { id: 'c', text: 'Predice mejor el precio de mañana.' },
      {
        id: 'd',
        text: 'Sigue al precio más de cerca y da más señales, muchas de ellas falsas.',
      },
    ],
    answer: 'd',
    explanation:
      'Una media corta promedia menos cierres: tiene menos retraso y más ruido. Una larga tiene menos ruido y más retraso. Ningún periodo elimina las dos cosas a la vez.',
  },
  {
    id: 'sobrecompra',
    prompt:
      'En una tendencia alcista fuerte, el RSI lleva diez sesiones por encima de 70. Esa lectura dice que…',
    options: [
      { id: 'a', text: 'El precio va a caer en los próximos días.' },
      {
        id: 'b',
        text: 'Las subidas recientes fueron mucho mayores que las caídas. Por sí sola no es una señal de venta.',
      },
      { id: 'c', text: 'El activo está caro frente a sus ganancias.' },
      { id: 'd', text: 'El volumen está disminuyendo.' },
    ],
    answer: 'b',
    explanation:
      'El RSI compara el tamaño de las subidas y de las caídas recientes. En una tendencia fuerte se queda arriba durante semanas mientras el precio avanza. La palabra sobrecompra describe velocidad, y el indicador no sabe nada del valor del activo.',
  },
  {
    id: 'sobreajuste',
    prompt:
      'Usted prueba 120 combinaciones de medias sobre los últimos dos años de un gráfico y la mejor habría ganado 40%. Lo más razonable es esperar que, con datos nuevos, esa combinación…',
    options: [
      { id: 'a', text: 'Repita el 40%, porque ya quedó demostrada.' },
      {
        id: 'b',
        text: 'Mejore, porque ahora está optimizada.',
      },
      {
        id: 'c',
        text: 'Rinda bastante menos: parte de ese 40% es la suerte de haber buscado entre 120.',
      },
      {
        id: 'd',
        text: 'Funcione mejor en gráficos de cinco minutos, porque tendrá más señales.',
      },
    ],
    answer: 'c',
    explanation:
      'Entre 120 reglas probadas sobre los mismos datos, casi siempre aparece alguna que calza con el pasado por casualidad. Bajgrowicz y Scaillet corrigieron por el número de reglas probadas en más de un siglo de datos del Dow Jones, y la ventaja desapareció al descontar costos. La prueba honesta se hace con datos que no participaron en la búsqueda.',
  },
]

export const SOURCES = {
  BROCK_1992: {
    id: 'brock-lakonishok-lebaron-1992',
    short: 'Brock et al.',
    title:
      'Simple technical trading rules and the stochastic properties of stock returns',
    publisher: 'The Journal of Finance, 47(5), 1731–1764',
    url: 'https://ideas.repec.org/a/bla/jfinan/v47y1992i5p1731-64.html',
    published: '1992',
    accessed: '2026-12-06',
    note: 'Dow Jones Industrial Average, datos diarios de 1897 a 1986. No descuenta costos de transacción.',
  },
  PARK_IRWIN_2007: {
    id: 'park-irwin-2007',
    short: 'Park e Irwin',
    title: 'What do we know about the profitability of technical analysis?',
    publisher: 'Journal of Economic Surveys, 21(4), 786–826',
    url: 'https://ideas.repec.org/a/bla/jecsur/v21y2007i4p786-826.html',
    published: '2007',
    accessed: '2026-12-06',
    note: 'Revisión de 95 estudios modernos sobre reglas técnicas.',
  },
  BAJGROWICZ_2012: {
    id: 'bajgrowicz-scaillet-2012',
    short: 'Bajgrowicz y Scaillet',
    title:
      'Technical trading revisited: False discoveries, persistence tests, and transaction costs',
    publisher: 'Journal of Financial Economics, 106(3), 473–491',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:106:y:2012:i:3:p:473-491',
    published: '2012',
    accessed: '2026-12-06',
    note: 'Dow Jones Industrial Average, datos diarios de 1897 a 2011.',
  },
  OSLER_2000: {
    id: 'osler-2000',
    short: 'Osler',
    title:
      'Support for resistance: Technical analysis and intraday exchange rates',
    publisher: 'Federal Reserve Bank of New York, Economic Policy Review',
    url: 'https://www.newyorkfed.org/research/epr/00v06n2/0007osle.html',
    published: '2000',
    accessed: '2026-12-06',
    note: 'Niveles publicados por seis firmas, comparados con cotizaciones de divisas minuto a minuto. Mide pausas del precio, no ganancias.',
  },
  OSLER_2003: {
    id: 'osler-2003',
    short: 'Osler',
    title:
      'Currency orders and exchange rate dynamics: An explanation for the predictive success of technical analysis',
    publisher: 'The Journal of Finance, 58(5), 1791–1819',
    url: 'https://ideas.repec.org/a/bla/jfinan/v58y2003i5p1791-1819.html',
    published: '2003',
    accessed: '2026-12-06',
    note: 'Libro de órdenes de un banco grande en el mercado de divisas. La autora no afirma haber probado causalidad.',
  },
  MOSKOWITZ_2012: {
    id: 'moskowitz-ooi-pedersen-2012',
    short: 'Moskowitz et al.',
    title: 'Time series momentum',
    publisher: 'Journal of Financial Economics, 104(2), 228–250',
    url: 'https://papers.ssrn.com/abstract=2089463',
    published: '2012',
    accessed: '2026-12-06',
    note: '58 contratos de futuros y a plazo, de 1985 a 2009. Resultados antes de comisiones.',
  },
  HURST_2017: {
    id: 'hurst-ooi-pedersen-2017',
    short: 'Hurst et al.',
    title: 'A century of evidence on trend-following investing',
    publisher: 'The Journal of Portfolio Management, 44(1)',
    url: 'https://www.aqr.com/Insights/Research/Journal-Article/A-Century-of-Evidence-on-Trend-Following-Investing',
    published: '2017',
    accessed: '2026-12-06',
    note: 'Simulación sobre 67 mercados, de 1880 a 2016, hecha por una gestora que vende la estrategia.',
  },
  MCLEAN_PONTIFF_2016: {
    id: 'mclean-pontiff-2016',
    short: 'McLean y Pontiff',
    title: 'Does academic research destroy stock return predictability?',
    publisher: 'The Journal of Finance, 71(1)',
    url: 'https://ivey.uwo.ca/media/3775549/pontiff.pdf',
    published: '2016',
    accessed: '2026-12-06',
    note: '97 predictores publicados para acciones de Estados Unidos. Carteras teóricas, antes de costos.',
  },
  SG_TREND_DESCRIPTION: {
    id: 'transtrend-sg-trend-index',
    short: 'Transtrend',
    title: 'Descripción del SG Trend Index',
    publisher: 'Transtrend',
    url: 'https://transtrend.com/en/strategies/dtp/description-indices/',
    published: '2026-12',
    accessed: '2026-12-06',
    note: 'Página sin fecha; se indica el mes de consulta. El título es una descripción. Explica cómo se compone el índice.',
  },
  SG_TREND_2022: {
    id: 'hedgeweek-sg-trend-2022',
    short: 'Hedgeweek',
    title: 'Resultados de los fondos de tendencia en 2022',
    publisher: 'Hedgeweek',
    url: 'https://hedgeweek.com/news/trend-followers-turn-leaders-ctas-deliver-record-returns-2022',
    published: '2023-01-27',
    accessed: '2026-12-06',
    note: 'Prensa especializada; el título es una descripción. Resultado del SG Trend Index en 2022.',
  },
  SG_TREND_2023: {
    id: 'stonex-sg-trend-2023',
    short: 'StoneX',
    title: 'Fondos de tendencia: balance de 2023 y de enero de 2024',
    publisher: 'StoneX',
    url: 'https://www.stonex.com/en/insights/ctas-on-course-for-positive-january-returns/',
    published: '2024-02',
    accessed: '2026-12-06',
    note: 'El título es una descripción. Resultado aproximado del SG Trend Index en 2023; otro reporte da una pérdida algo mayor.',
  },
  SG_TREND_2025_H1: {
    id: 'alternatives-watch-sg-trend-2025-s1',
    short: 'Alternatives Watch',
    title:
      'Pérdida del índice de fondos de tendencia de Société Générale en el primer semestre de 2025',
    publisher: 'Alternatives Watch',
    url: 'https://www.alternativeswatch.com/2025/07/01/trend-following-hedge-funds-loss-h1-societe-generale-index/',
    published: '2025-07-01',
    accessed: '2026-12-06',
    note: 'Prensa especializada; el título es una descripción. Resultado del índice en 2024 y en el primer semestre de 2025.',
  },
  SG_TREND_2025: {
    id: 'fulcrum-sg-trend-2025',
    short: 'Fulcrum',
    title: 'Balance de 2025 de una estrategia de tendencia en varios mercados',
    publisher: 'Fulcrum Asset Management',
    url: 'https://fulcrumasset.com/insights/investment-insights/fulcrum-multi-asset-trend-mat-2025/',
    published: '2025',
    accessed: '2026-12-06',
    note: 'El título es una descripción. Lo escribe una gestora de fondos de tendencia; la fecha indica el año al que se refiere el dato.',
  },
  SG_TREND_2026: {
    id: 'top-traders-unplugged-sg-trend-2026-11',
    short: 'Top Traders Unplugged',
    title:
      'Resumen semanal de los fondos de tendencia al 27 de noviembre de 2026',
    publisher: 'Top Traders Unplugged',
    url: 'https://www.toptradersunplugged.com/trend-following-week-in-review-november-27-2026/',
    published: '2026-11-27',
    accessed: '2026-12-06',
    note: 'El título es una descripción. Estimación provisional de Société Générale para el año en curso.',
  },
  CFTC_4_41: {
    id: 'cftc-regla-4-41',
    short: 'CFTC',
    title: '17 CFR 4.41, resultados simulados o hipotéticos',
    publisher:
      'Commodity Futures Trading Commission, en el Legal Information Institute',
    url: 'https://www.law.cornell.edu/cfr/text/17/4.41',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Texto vigente el día de la consulta.',
  },
  CHAGUE_2020: {
    id: 'chague-de-losso-giovannetti-2020',
    short: 'Chague et al.',
    title: 'Day trading for a living?',
    publisher: 'FGV EESP, documento de trabajo 525',
    url: 'https://ideas.repec.org/p/fgv/eesptd/525.html',
    published: '2020',
    accessed: '2026-12-06',
    note: 'Personas que empezaron a hacer day trading con futuros del índice brasileño entre 2013 y 2015 y siguieron al menos 300 sesiones. Documento de trabajo; las versiones difieren un poco en las cifras.',
  },
  BARBER_2014: {
    id: 'barber-lee-liu-odean-2014',
    short: 'Barber et al.',
    title: 'The cross-section of speculator skill: Evidence from day trading',
    publisher: 'Journal of Financial Markets, 18, 1–24',
    url: 'https://econpapers.repec.org/RePEc:eee:finmar:v:18:y:2014:i:c:p:1-24',
    published: '2014',
    accessed: '2026-12-06',
    note: 'Todos los day traders de la bolsa de Taiwán, de 1992 a 2006.',
  },
  SUGEVAL_FOREX_2018: {
    id: 'sugeval-advertencia-forex-2018',
    short: 'SUGEVAL',
    title: 'Advertencia al público sobre las inversiones en FOREX',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/content/dam/sugeval/informacion-para-inversionistas/documentos-alertas/comunicado-forex.pdf',
    published: '2018-11-22',
    accessed: '2026-12-06',
  },
  SUGEVAL_EDUCACION_2021: {
    id: 'sugeval-plataformas-educacion-2021',
    short: 'SUGEVAL',
    title:
      'Advertencia sobre plataformas de educación que podrían apelar al ahorro del público',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/content/dam/sugeval/informacion-para-inversionistas/documentos-alertas/advertencias-sobre-plataformas-de-educacion.pdf',
    published: '2021-07-06',
    accessed: '2026-12-06',
  },
} satisfies Record<string, Source>

export const TERMS = {
  ANALISIS_TECNICO: {
    id: 'analisis-tecnico',
    term: 'Análisis técnico',
    definition:
      'Estudio del precio y el volumen ya negociados para describir el comportamiento de un mercado y plantear escenarios.',
  },
  TENDENCIA: {
    id: 'tendencia',
    term: 'Tendencia',
    definition:
      'Dirección sostenida del precio. Es alcista cuando máximos y mínimos van subiendo y bajista cuando van bajando.',
  },
  RANGO: {
    id: 'rango',
    term: 'Rango',
    definition:
      'Tramo en que el precio sube y baja entre dos zonas sin avanzar. También se le dice mercado lateral.',
  },
  LINEA_DE_TENDENCIA: {
    id: 'linea-de-tendencia',
    term: 'Línea de tendencia',
    definition:
      'Recta que une los mínimos de una tendencia alcista o los máximos de una bajista.',
  },
  RUPTURA: {
    id: 'ruptura',
    term: 'Ruptura',
    definition:
      'Cierre del precio al otro lado de un soporte, una resistencia o una línea de tendencia. En inglés, breakout.',
  },
  CAMBIO_DE_PAPEL: {
    id: 'cambio-de-papel',
    term: 'Cambio de papel',
    definition:
      'Una resistencia que el precio rompe y que después lo sostiene como soporte, o un soporte roto que después lo frena como resistencia. En inglés, role reversal.',
  },
  VOLUMEN: {
    id: 'volumen',
    term: 'Volumen',
    definition:
      'Cantidad de acciones, contratos o monedas que cambiaron de manos en un periodo.',
  },
  MEDIA_MOVIL: {
    id: 'media-movil',
    term: 'Media móvil',
    definition:
      'Promedio de los últimos cierres, recalculado en cada sesión. La simple pesa todos los cierres por igual y en las plataformas aparece como SMA, por simple moving average.',
  },
  MEDIA_EXPONENCIAL: {
    id: 'media-movil-exponencial',
    term: 'Media móvil exponencial',
    definition:
      'Media móvil que da más peso a los cierres recientes, por lo que reacciona antes que la simple. Se abrevia EMA, por exponential moving average.',
  },
  CRUCE_DE_MEDIAS: {
    id: 'cruce-de-medias',
    term: 'Cruce de medias',
    definition:
      'Momento en que una media móvil corta pasa por encima o por debajo de una más larga. Muchas reglas lo usan como señal de compra o de venta.',
  },
  SENAL_FALSA: {
    id: 'senal-falsa',
    term: 'Señal falsa',
    definition:
      'Señal que el precio desmiente poco después, de modo que la operación se cierra con pérdida. En inglés, whipsaw.',
  },
  OSCILADOR: {
    id: 'oscilador',
    term: 'Oscilador',
    definition:
      'Indicador que se dibuja en un panel aparte y sube y baja alrededor de una línea central o entre dos límites.',
  },
  RSI: {
    id: 'rsi',
    term: 'RSI',
    definition:
      'Índice de fuerza relativa (Relative Strength Index). Compara el tamaño de las subidas y de las caídas recientes en una escala de 0 a 100.',
  },
  ESTOCASTICO: {
    id: 'estocastico',
    term: 'Estocástico',
    definition:
      'Oscilador que indica en qué parte del recorrido entre el máximo y el mínimo recientes quedó el cierre, de 0 a 100. En las plataformas aparece como Stochastic.',
  },
  MACD: {
    id: 'macd',
    term: 'MACD',
    definition:
      'Diferencia entre una media exponencial corta y una larga (Moving Average Convergence Divergence), acompañada de una media de esa diferencia que sirve de línea de señal.',
  },
  SOBRECOMPRA: {
    id: 'sobrecompra',
    term: 'Sobrecompra',
    definition:
      'Lectura alta de un oscilador, por ejemplo un RSI mayor que 70. Indica que las subidas recientes fueron fuertes. La lectura baja equivalente se llama sobreventa. En inglés, overbought y oversold.',
  },
  DIVERGENCIA: {
    id: 'divergencia',
    term: 'Divergencia',
    definition:
      'Desacuerdo entre el precio y un oscilador: el precio marca un máximo más alto y el oscilador uno más bajo, o al revés en los mínimos.',
  },
  SOBREAJUSTE: {
    id: 'sobreajuste',
    term: 'Sobreajuste',
    definition:
      'Afinar una regla hasta que calza con los datos pasados, incluido su ruido, de modo que rinde peor con datos nuevos. En inglés, overfitting.',
  },
  COMPRAR_Y_MANTENER: {
    id: 'comprar-y-mantener',
    term: 'Comprar y mantener',
    definition:
      'Comprar una vez y no vender durante todo el periodo. Es la referencia contra la que se compara cualquier regla de trading. En inglés, buy and hold.',
  },
} satisfies Record<string, GlossaryTerm>
