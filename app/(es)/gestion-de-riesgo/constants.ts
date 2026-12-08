import type {
  Currency,
  GapExample,
  IndexDrawdown,
  JournalTone,
  JournalTrade,
  KellyFieldId,
  LegendEntry,
  LeverageFieldId,
  LossFigure,
  ProtectionId,
  RecoveryFieldId,
  SizerFieldDefinition,
  StreakFieldId,
  StreakView,
} from '@/app/(es)/gestion-de-riesgo/types'
import type { ChartColor, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type { CompareColumn, LessonSectionLink } from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'gestion-de-riesgo'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'riesgo', title: 'El riesgo se fija antes de entrar' },
  { id: 'stop', title: 'El stop va donde la idea deja de ser cierta' },
  { id: 'perdidas', title: 'Perder la mitad obliga a duplicar lo que queda' },
  {
    id: 'rachas',
    title: 'Las malas rachas llegan aunque el método sea bueno',
  },
  { id: 'apalancamiento', title: 'El apalancamiento acerca la liquidación' },
  { id: 'kelly', title: 'Kelly marca el techo de lo que se puede arriesgar' },
  { id: 'disciplina', title: 'Las reglas se escriben antes de la mala racha' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── chart legends ── */

export const LEGEND_SWATCHES: Record<ChartColor, string> = {
  signal: 'h-0.5 w-4 rounded-full bg-signal',
  bull: 'h-0.5 w-4 rounded-full bg-bull',
  bear: 'h-0.5 w-4 rounded-full bg-bear',
  alt: 'h-0.5 w-4 rounded-full bg-signal-alt',
  btc: 'h-0.5 w-4 rounded-full bg-btc',
  muted: 'h-0.5 w-4 rounded-full bg-muted-foreground',
  fg: 'h-0.5 w-4 rounded-full bg-foreground',
}

export const LEGEND_DASHES: Record<ChartColor, string> = {
  signal: 'w-4 border-t-2 border-dashed border-signal',
  bull: 'w-4 border-t-2 border-dashed border-bull',
  bear: 'w-4 border-t-2 border-dashed border-bear',
  alt: 'w-4 border-t-2 border-dashed border-signal-alt',
  btc: 'w-4 border-t-2 border-dashed border-btc',
  muted: 'w-4 border-t-2 border-dashed border-muted-foreground',
  fg: 'w-4 border-t-2 border-dashed border-foreground',
}

/* ── position size ── */

export const SIZER_RISK: SliderDefinition<'risk'>[] = [
  {
    id: 'risk',
    label: 'Riesgo por operación',
    min: 0.0025,
    max: 0.05,
    step: 0.0025,
    initial: 0.01,
    format: 'percent-fine',
  },
]

export const SIZER_FIELDS: SizerFieldDefinition[] = [
  { id: 'account', label: 'Plata en la cuenta' },
  { id: 'entry', label: 'Precio de entrada' },
  { id: 'stop', label: 'Precio del stop' },
  { id: 'commission', label: 'Comisiones de entrada y salida (opcional)' },
]

export const CURRENCIES: Currency[] = [
  {
    value: 'dollars',
    label: 'Dólares',
    format: 'dollars-cents',
    symbol: '$',
    steps: { account: 100, entry: 0.25, stop: 0.25, commission: 0.5 },
    defaults: { account: '5000', entry: '50', stop: '47.5', commission: '0' },
  },
  {
    value: 'colones',
    label: 'Colones',
    format: 'colones',
    symbol: '₡',
    steps: { account: 50000, entry: 250, stop: 250, commission: 100 },
    defaults: {
      account: '2500000',
      entry: '25000',
      stop: '23750',
      commission: '0',
    },
  },
]

/* ── stops ── */

/** Made-up prices for the gap example: bought at 50, stop at 47, opens at 44. */
export const GAP_EXAMPLE: GapExample = { entry: 50, stop: 47, open: 44 }

export const GAP_CHART_LABEL =
  'Velas de ejemplo: compra en 50 con el stop en 47. Días después el precio abre en 44, por debajo del stop, sin negociar en los precios intermedios.'

/* ── loss and recovery ── */

export const RECOVERY_FIELDS: SliderDefinition<RecoveryFieldId>[] = [
  {
    id: 'loss',
    label: 'Pérdida',
    min: 0.05,
    max: 0.9,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
  {
    id: 'rate',
    label: 'Rendimiento anual supuesto',
    min: 0.02,
    max: 0.15,
    step: 0.005,
    initial: 0.07,
    format: 'percent',
  },
]

/** Losses always drawn in the bar chart; the reader's pick is added to them. */
export const RECOVERY_LEVELS = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6]

/** The recovery path stops here even if the account has not come back. */
export const RECOVERY_MAX_YEARS = 40

export const RECOVERY_BAR_SERIES: ChartSeries[] = [
  { key: 'gain', label: 'Ganancia necesaria', color: 'muted' },
]

export const RECOVERY_PATH_SERIES: ChartSeries[] = [
  { key: 'value', label: 'Valor de la cuenta', color: 'signal', kind: 'area' },
]

export const RECOVERY_BARS_LABEL =
  'Ganancia necesaria para volver al punto de partida después de perder entre 10% y 60% de la cuenta, con la pérdida elegida resaltada.'

export const RECOVERY_PATH_LABEL =
  'Valor de la cuenta año a año, desde lo que queda después de la pérdida hasta volver al valor inicial, con el rendimiento supuesto.'

export const RECOVERY_LEGEND: LegendEntry[] = [
  { id: 'elegida', label: 'La pérdida elegida', color: 'bear' },
  { id: 'otras', label: 'Otras pérdidas, para comparar', color: 'muted' },
  { id: 'camino', label: 'Camino de vuelta al valor inicial', color: 'signal' },
]

/**
 * Month-end total-return drawdowns of index ETFs, in US dollars, as read on
 * the pages cited next to the table (data to 30 November 2026).
 */
export const INDEX_DRAWDOWNS: IndexDrawdown[] = [
  {
    id: 'nasdaq-2000',
    label: 'Nasdaq-100 (QQQ)',
    period: 'Abril de 2000 a setiembre de 2002',
    loss: 0.8108,
    recovery: 'Octubre de 2014, 175 meses después del máximo',
  },
  {
    id: 'sp500-2007',
    label: 'S&P 500 (SPY)',
    period: 'Noviembre de 2007 a febrero de 2009',
    loss: 0.508,
    recovery: 'Marzo de 2012, 53 meses después del máximo',
  },
  {
    id: 'sp500-2022',
    label: 'S&P 500 (SPY)',
    period: 'Enero a setiembre de 2022',
    loss: 0.2393,
    recovery: 'Diciembre de 2023, 24 meses después del máximo',
  },
  {
    id: 'bonos-2020',
    label: 'Bonos de EE. UU. (BND)',
    period: 'Agosto de 2020 a octubre de 2022',
    loss: 0.1728,
    recovery: 'Sin recuperar al 30 de noviembre de 2026',
  },
]

export const DRAWDOWN_COLUMNS: CompareColumn[] = [
  { id: 'periodo', label: 'Del máximo al mínimo' },
  { id: 'caida', label: 'Caída' },
  { id: 'ganancia', label: 'Ganancia para volver' },
  { id: 'recuperacion', label: 'Cuándo recuperó el máximo' },
]

/* ── losing streaks and risk of ruin ── */

export const STREAK_FIELDS: SliderDefinition<StreakFieldId>[] = [
  {
    id: 'winRate',
    label: 'Tasa de aciertos',
    min: 0.25,
    max: 0.6,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'payoff',
    label: 'Relación ganancia/pérdida',
    min: 0.5,
    max: 3,
    step: 0.1,
    initial: 2,
    format: 'multiple',
  },
  {
    id: 'risk',
    label: 'Riesgo por operación',
    min: 0.0025,
    max: 0.1,
    step: 0.0025,
    initial: 0.02,
    format: 'percent-fine',
  },
  {
    id: 'trades',
    label: 'Número de operaciones',
    min: 50,
    max: 300,
    step: 10,
    initial: 200,
    format: 'number',
  },
  {
    id: 'streak',
    label: 'Pérdidas seguidas que quiere medir',
    min: 3,
    max: 15,
    step: 1,
    initial: 8,
    format: 'number',
  },
  {
    id: 'drawdown',
    label: 'Caída que contaría como ruina',
    min: 0.1,
    max: 0.8,
    step: 0.05,
    initial: 0.3,
    format: 'percent',
  },
]

export const STREAK_VIEWS: ChoiceOption<StreakView>[] = [
  { value: 'abanico', label: 'Abanico de trayectorias' },
  { value: 'comparacion', label: '1% contra 5%' },
]

/** Independent runs of the method behind every statistic of the simulator. */
export const STREAK_RUNS = 300
export const STREAK_SEED = 20261206
/** Runs drawn one by one in the fan; the rest only feed the percentiles. */
export const STREAK_SAMPLE_PATHS = 5
/** The chart keeps about this many points however long the run is. */
export const STREAK_CHART_POINTS = 100
/** Every simulated account starts here, so results read as an index. */
export const STREAK_START = 100

/** The two sizes compared on one sequence of outcomes. */
export const DUEL_LOW_RISK = 0.01
export const DUEL_HIGH_RISK = 0.05

export const FAN_SERIES: ChartSeries[] = [
  { key: 'path1', label: 'Trayectoria 1', color: 'muted' },
  { key: 'path2', label: 'Trayectoria 2', color: 'muted' },
  { key: 'path3', label: 'Trayectoria 3', color: 'muted' },
  { key: 'path4', label: 'Trayectoria 4', color: 'muted' },
  { key: 'path5', label: 'Trayectoria 5', color: 'muted' },
  { key: 'p90', label: 'Percentil 90', color: 'bull', dashed: true },
  { key: 'p10', label: 'Percentil 10', color: 'bear', dashed: true },
  { key: 'median', label: 'Mediana', color: 'signal' },
]

export const FAN_LEGEND: LegendEntry[] = [
  { id: 'mediana', label: 'Mediana de las 300', color: 'signal' },
  {
    id: 'p90',
    label: 'Una de cada diez queda por encima',
    color: 'bull',
    dashed: true,
  },
  {
    id: 'p10',
    label: 'Una de cada diez queda por debajo',
    color: 'bear',
    dashed: true,
  },
  { id: 'muestra', label: 'Cinco trayectorias sueltas', color: 'muted' },
]

export const FAN_CHART_LABEL =
  'Trescientas cuentas simuladas que empiezan en 100 y siguen el mismo método: cinco trayectorias sueltas, la mediana y los percentiles 10 y 90, operación por operación.'

export const DUEL_SERIES: ChartSeries[] = [
  { key: 'low', label: 'Con 1% por operación', color: 'signal' },
  { key: 'high', label: 'Con 5% por operación', color: 'bear' },
]

export const DUEL_LEGEND: LegendEntry[] = [
  { id: 'low', label: 'Con 1% por operación', color: 'signal' },
  { id: 'high', label: 'Con 5% por operación', color: 'bear' },
]

export const DUEL_CHART_LABEL =
  'Una misma secuencia de aciertos y fallos aplicada a dos cuentas que empiezan en 100, una con 1% de riesgo por operación y otra con 5%.'

/** Risk sizes of the table of consecutive losses. */
export const STREAK_TABLE_RISKS = [0.01, 0.02, 0.05, 0.1]

export const STREAK_TABLE_COLUMNS: CompareColumn[] = [
  { id: 'diez', label: 'Diez pérdidas seguidas' },
  { id: 'veinte', label: 'Veinte pérdidas seguidas' },
  { id: 'volver', label: 'Ganancia para volver tras las veinte' },
]

/* ── leverage and liquidation ── */

export const LEVERAGE_FIELDS: SliderDefinition<LeverageFieldId>[] = [
  {
    id: 'leverage',
    label: 'Apalancamiento',
    min: 1,
    max: 50,
    step: 1,
    initial: 10,
    format: 'multiple',
  },
  {
    id: 'maintenance',
    label: 'Margen mínimo, como parte del inicial',
    min: 0.25,
    max: 0.9,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

export const PROTECTION_OPTIONS: ChoiceOption<ProtectionId>[] = [
  { value: 'sin', label: 'Sin protección de saldo negativo' },
  { value: 'con', label: 'Con protección' },
]

export const PROTECTION_INITIAL: ProtectionId = 'sin'

/**
 * Example closing prices, one per session, with the entry at 100. Made up for
 * the lesson: a slow slide, an overnight gap before session 14 and a recovery.
 */
export const LEVERAGE_PATH = [
  100, 100.8, 101.6, 101.1, 102, 101.4, 100.6, 100.9, 99.8, 99.2, 99.6, 98.7,
  98.1, 97.6, 91.2, 89.9, 88.6, 89.8, 91.5, 91, 92.7, 93.9, 93.4, 94.8, 95.9,
  95.4, 96.6, 97.3, 96.9, 97.8, 98.4,
]

/** A one-session fall at least this large counts as a gap in the example. */
export const GAP_THRESHOLD = 0.04

export const LEVERAGE_SERIES: ChartSeries[] = [
  { key: 'unlevered', label: 'Sin apalancamiento', color: 'muted' },
  { key: 'floor', label: 'Mínimo exigido', color: 'bear', dashed: true },
  { key: 'levered', label: 'Con apalancamiento', color: 'signal' },
]

export const LEVERAGE_LEGEND: LegendEntry[] = [
  { id: 'levered', label: 'Cuenta apalancada', color: 'signal' },
  { id: 'unlevered', label: 'La misma compra sin préstamo', color: 'muted' },
  {
    id: 'floor',
    label: 'Mínimo que exige la plataforma',
    color: 'bear',
    dashed: true,
  },
]

export const LEVERAGE_CHART_LABEL =
  'Recorrido de ejemplo, sesión por sesión, de una cuenta apalancada, de la misma compra sin préstamo y del mínimo que exige la plataforma, como parte del depósito.'

/**
 * Share of retail CFD and forex clients that lost money, as published by each
 * regulator or provider. Each row has its source in SOURCES.
 */
export const CFD_LOSS_FIGURES: LossFigure[] = [
  {
    id: 'esma',
    who: 'Unión Europea',
    what: 'Cuentas minoristas de CFD, según los reguladores nacionales',
    period: 'Análisis resumidos por ESMA en 2018',
    low: 0.74,
    high: 0.89,
  },
  {
    id: 'amf',
    who: 'Francia',
    what: '14 799 clientes activos de CFD y forex',
    period: 'De 2009 a 2012, los cuatro años sumados',
    low: 0.89,
    isFloor: true,
  },
  {
    id: 'fca',
    who: 'Reino Unido',
    what: 'Muestra representativa de cuentas de CFD',
    period: 'Publicado en diciembre de 2016, sin periodo indicado',
    low: 0.82,
  },
  {
    id: 'cnmv',
    who: 'España',
    what: 'Clientes de CFD',
    period: 'Enero de 2015 a setiembre de 2016',
    low: 0.82,
  },
  {
    id: 'avisos',
    who: 'Cuatro proveedores',
    what: 'Avisos de riesgo de Saxo, CMC Markets, IG y XTB',
    period: 'Leídos el 6 de diciembre de 2026',
    low: 0.61,
    high: 0.78,
  },
]

export const CFD_LOSS_COLUMNS: CompareColumn[] = [
  { id: 'que', label: 'Qué se midió' },
  { id: 'periodo', label: 'Periodo' },
  { id: 'pierden', label: 'Perdieron plata' },
]

/* ── Kelly ── */

export const KELLY_FIELDS: SliderDefinition<KellyFieldId>[] = [
  {
    id: 'winRate',
    label: 'Tasa de aciertos',
    min: 0.2,
    max: 0.7,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'payoff',
    label: 'Relación ganancia/pérdida',
    min: 0.5,
    max: 4,
    step: 0.1,
    initial: 2,
    format: 'multiple',
  },
]

/** Points drawn between zero and full Kelly. */
export const KELLY_STEPS = 20
/** How far past Kelly the curve runs, in multiples of Kelly. */
export const KELLY_SPAN = 2.6
/** Largest fraction drawn; the growth rate is undefined at 100%. */
export const KELLY_MAX_FRACTION = 0.98
/** Width of the curve when the method has no edge and Kelly is zero. */
export const KELLY_FLAT_SPAN = 0.3
/** Points taken off the win rate to show how sensitive Kelly is. */
export const KELLY_SHIFT = 0.05

export const KELLY_SERIES: ChartSeries[] = [
  { key: 'safe', label: 'Hasta medio Kelly', color: 'bull', kind: 'area' },
  { key: 'over', label: 'Más allá de Kelly', color: 'bear', kind: 'area' },
  { key: 'growth', label: 'Crecimiento por operación', color: 'signal' },
]

export const KELLY_LEGEND: LegendEntry[] = [
  {
    id: 'growth',
    label: 'Crecimiento esperado por operación',
    color: 'signal',
  },
  { id: 'safe', label: 'De cero a medio Kelly', color: 'bull' },
  { id: 'over', label: 'Más riesgo que Kelly', color: 'bear' },
]

export const KELLY_CHART_LABEL =
  'Crecimiento esperado por operación según la parte de la cuenta que se arriesga: sube hasta Kelly, baja después y cae bajo cero cerca del doble de Kelly.'

/* ── journal ── */

export const JOURNAL_STORAGE_KEY = 'plata-con-cabeza:gestion-de-riesgo:bitacora'

/** What the journal shows until the reader replaces it. */
export const JOURNAL_SAMPLE: JournalTrade[] = [
  { id: 1, r: -1 },
  { id: 2, r: 2.1 },
  { id: 3, r: -1 },
  { id: 4, r: -1 },
  { id: 5, r: 1.4 },
  { id: 6, r: -1.2 },
  { id: 7, r: 3 },
  { id: 8, r: -1 },
  { id: 9, r: -0.4 },
  { id: 10, r: 2 },
]

/** One-tap results, in R. */
export const JOURNAL_QUICK = [-1, 1, 2, 3]

export const JOURNAL_MAX_TRADES = 200
/** Largest result accepted, in R, to keep typos out of the averages. */
export const JOURNAL_MAX_R = 50
/** Below this many trades the averages still hang on one or two results. */
export const JOURNAL_SMALL_SAMPLE = 30

export const JOURNAL_FIELD_LABEL = 'Tamaño del resultado, en R'
export const JOURNAL_STEP = 0.1

/** Text colour of each recorded trade, by the sign of its result. */
export const JOURNAL_CHIP_TONES: Record<JournalTone, string> = {
  win: 'text-bull',
  loss: 'text-bear',
  flat: 'text-muted-foreground',
}

export const JOURNAL_SERIES: ChartSeries[] = [
  { key: 'total', label: 'R acumulado', color: 'signal', kind: 'area' },
]

export const JOURNAL_CHART_LABEL =
  'Resultado acumulado de la bitácora en múltiplos de R, operación por operación.'

/* ── review ── */

export const KEY_POINTS = [
  'El riesgo de una operación se decide antes de entrar: una parte pequeña y fija de la cuenta, que se convierte en unidades al dividirla entre la distancia al stop.',
  'El stop va en el precio que desmiente la idea. Limita la pérdida prevista, pero un hueco o el deslizamiento pueden ejecutarlo a un precio peor.',
  'Perder 50% obliga a ganar 100%. Las rachas de pérdidas aparecen aunque el método tenga ventaja, y el riesgo por operación decide cuánto hunden la cuenta.',
  'El apalancamiento acerca la llamada de margen y la liquidación forzosa: el depósito se agota con un movimiento en contra de 1 ÷ apalancamiento.',
  'Kelly es un techo calculado con datos inciertos. Las posiciones que se mueven juntas suman su riesgo, y los límites para detenerse se escriben antes de la mala racha.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'tamano',
    prompt:
      'Una cuenta de $4 000 arriesga 1% por operación. La entrada es a $20 y el stop va en $19. ¿Cuántas unidades caben?',
    options: [
      { id: 'a', text: '20 unidades.' },
      { id: 'b', text: '40 unidades.' },
      { id: 'c', text: '200 unidades.' },
      { id: 'd', text: '2 000 unidades.' },
    ],
    answer: 'b',
    explanation:
      'El 1% de $4 000 son $40. Cada unidad arriesga $1, la distancia entre la entrada y el stop, y $40 entre $1 da 40 unidades. La posición vale $800 y lo que está en riesgo son $40. Con 200 unidades, la pérdida en el stop sería de $200, el 5% de la cuenta.',
  },
  {
    id: 'recuperacion',
    prompt:
      'Una cuenta cae 20%. ¿Cuánto tiene que ganar lo que queda para volver al punto de partida?',
    options: [
      { id: 'a', text: '20%.' },
      { id: 'b', text: '22%.' },
      { id: 'c', text: '25%.' },
      { id: 'd', text: '40%.' },
    ],
    answer: 'c',
    explanation:
      'De cada 100 quedan 80, y para volver a 100 esos 80 tienen que ganar 20, que es el 25% de 80. La ganancia necesaria es pérdida ÷ (1 − pérdida): crece más rápido que la pérdida y llega a 100% cuando la caída es de 50%.',
  },
  {
    id: 'hueco',
    prompt:
      'Usted compró a $50 con una orden stop en $47. Al día siguiente el precio abre en $44. ¿Qué pasa con la orden?',
    options: [
      {
        id: 'a',
        text: 'Se ejecuta cerca de $44 y la pérdida es mayor que 1R.',
      },
      { id: 'b', text: 'Se ejecuta en $47, el precio que usted fijó.' },
      { id: 'c', text: 'Se cancela, porque el precio pasó de largo.' },
      { id: 'd', text: 'El bróker cubre la diferencia entre $47 y $44.' },
    ],
    answer: 'a',
    explanation:
      'Una orden stop se activa en su nivel y se ejecuta como orden a mercado, al precio que haya. Después de un hueco, ese precio es el de la apertura: la pérdida es de $6 por unidad en lugar de $3, o sea −2R. Solo un stop garantizado, que cobra una prima, respeta el nivel.',
  },
  {
    id: 'cero',
    prompt:
      'Con un apalancamiento de 20 a 1, ¿qué movimiento en contra deja la cuenta en cero?',
    options: [
      { id: 'a', text: '20%.' },
      { id: 'b', text: '10%.' },
      { id: 'c', text: '2%.' },
      { id: 'd', text: '5%.' },
    ],
    answer: 'd',
    explanation:
      'El depósito se agota cuando el precio se mueve 1 ÷ apalancamiento en contra: 1 ÷ 20 es 5%. La llamada de margen y la liquidación forzosa llegan antes de ese punto, salvo que un hueco se las salte.',
  },
  {
    id: 'kelly',
    prompt:
      'El cálculo de Kelly para un método da 10% de la cuenta por operación. ¿Qué describe mejor cómo se usa esa cifra?',
    options: [
      {
        id: 'a',
        text: 'Arriesgar 10% siempre, porque maximiza el crecimiento.',
      },
      {
        id: 'b',
        text: 'Tomarla como techo y arriesgar una fracción, porque la ventaja real se conoce con error.',
      },
      { id: 'c', text: 'Arriesgar 20%, para crecer el doble de rápido.' },
      {
        id: 'd',
        text: 'Descartarla, porque solo sirve para juegos de casino.',
      },
    ],
    answer: 'b',
    explanation:
      'Kelly maximiza el crecimiento solo si la tasa de aciertos y la relación ganancia/pérdida son exactas, y en trading se estiman con error. Arriesgar más que Kelly reduce el crecimiento, y cerca del doble lo lleva a cero. Medio Kelly conserva cerca de tres cuartas partes del crecimiento con caídas mucho menores.',
  },
]

/* ── sources and glossary ── */

export const SOURCES = {
  FINRA_4210: {
    id: 'finra-rule-4210',
    short: 'FINRA',
    title: 'Rule 4210. Margin Requirements',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210',
    published: '2026-06-04',
    accessed: '2026-12-06',
    note: 'Texto vigente desde el 4 de junio de 2026. Mantenimiento de 25% del valor de mercado en posiciones largas y patrimonio mínimo de 2 000 dólares para comprar con margen.',
  },
  ESMA_2018: {
    id: 'esma-cfd-2018',
    short: 'ESMA',
    title:
      'Medidas de intervención sobre CFD y opciones binarias para clientes minoristas (comunicado de prensa)',
    publisher: 'European Securities and Markets Authority',
    url: 'https://www.esma.europa.eu/node/84933',
    published: '2018-03-27',
    accessed: '2026-12-06',
    note: 'Topes de apalancamiento de 30:1 a 2:1, cierre de posiciones al 50% del margen exigido y protección de saldo negativo. Los reguladores nacionales adoptaron después las medidas de forma permanente.',
  },
  AMF_2014: {
    id: 'amf-cfd-forex-2014',
    short: 'AMF',
    title: "La lettre de l'Observatoire de l'épargne de l'AMF, n.º 10",
    publisher: 'Autorité des marchés financiers (Francia)',
    url: 'https://www.amf-france.org/sites/institutionnel/files/contenu_simple/lettre_ou_cahier/lettre_observatoire/La%20lettre%20de%20l%27Observatoire%20de%20l%27epargne%20de%20l%27AMF%20-%20ndeg%2010%20-%20Octobre%202014.pdf',
    published: '2014-10',
    accessed: '2026-12-06',
    note: 'Clientes de proveedores regulados entre 2009 y 2012, con apalancamientos anteriores a los topes europeos.',
  },
  FCA_2016: {
    id: 'fca-cfd-2016',
    short: 'FCA',
    title: 'FCA proposes stricter rules for contract for difference products',
    publisher: 'Financial Conduct Authority (Reino Unido)',
    url: 'https://www.fca.org.uk/news/press-releases/fca-proposes-stricter-rules-contract-difference-products',
    published: '2016-12-06',
    accessed: '2026-12-06',
    note: 'El comunicado no indica el periodo que cubre la muestra.',
  },
  CNMV_2017: {
    id: 'cnmv-cfd-2017',
    short: 'CNMV',
    title: 'Comunicación de la CNMV sobre los contratos por diferencias (CFD)',
    publisher: 'Comisión Nacional del Mercado de Valores (España)',
    url: 'https://www.merca2.es/wp-content/uploads/2017/09/ComunicacionCFD_ES.pdf',
    published: '2017',
    accessed: '2026-12-06',
    note: 'Leída en una copia del comunicado alojada por un medio de prensa. Datos del 1 de enero de 2015 al 30 de setiembre de 2016.',
  },
  ASIC_2022: {
    id: 'asic-cfd-2022',
    short: 'ASIC',
    title:
      '22-082MR ASIC’s CFD product intervention order extended for five years',
    publisher: 'Australian Securities and Investments Commission',
    url: 'https://asic.gov.au/about-asic/news-centre/find-a-media-release/2022-releases/22-082mr-asic-s-cfd-product-intervention-order-extended-for-five-years/',
    published: '2022-04',
    accessed: '2026-12-06',
    note: 'Compara los seis meses posteriores a la orden con el periodo anterior, que incluye los trimestres más volátiles del inicio de la pandemia.',
  },
  HEIMER_SIMSEK_2019: {
    id: 'heimer-simsek-2019',
    short: 'Heimer y Simsek',
    title: 'Should Retail Investors’ Leverage Be Limited?',
    publisher: 'Journal of Financial Economics, 132(3), 1–21',
    url: 'https://www.nber.org/papers/w24176',
    published: '2019',
    accessed: '2026-12-06',
    note: 'El enlace lleva a la versión de documento de trabajo del NBER. Estudia un solo cambio de reglas y una sola base de datos.',
  },
  IG_CHARGES: {
    id: 'ig-cargos-reino-unido',
    short: 'IG',
    title: 'Cargos y comisiones de IG en su sitio del Reino Unido',
    publisher: 'IG Group',
    url: 'https://www.ig.com/uk/charges',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 70% de las cuentas minoristas pierde con spread bets y CFD de este proveedor. La misma página describe la prima del stop garantizado.',
  },
  CMC_WARNING: {
    id: 'cmc-markets-aviso-reino-unido',
    short: 'CMC Markets',
    title: 'Aviso de riesgo en el sitio de CMC Markets para el Reino Unido',
    publisher: 'CMC Markets',
    url: 'https://www.cmcmarkets.com/en-gb/',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 69% de las cuentas minoristas pierde.',
  },
  SAXO_WARNING: {
    id: 'saxo-aviso-reino-unido',
    short: 'Saxo',
    title: 'Aviso de riesgo en el sitio de Saxo para el Reino Unido',
    publisher: 'Saxo',
    url: 'https://www.home.saxo/en-gb',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo leído ese día: 61% de las cuentas minoristas pierde.',
  },
  XTB_WARNING: {
    id: 'xtb-aviso',
    short: 'XTB',
    title: 'Aviso de riesgo en el sitio de XTB para el Reino Unido',
    publisher: 'XTB',
    url: 'https://www.xtb.com/en',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Aviso de riesgo de XTB Limited, la filial del Reino Unido, leído ese día: 78% de las cuentas minoristas pierde con CFD de este proveedor.',
  },
  FINRA_APALANCADOS: {
    id: 'finra-etf-apalancados',
    short: 'FINRA',
    title:
      'Leveraged and Inverse ETFs: Specialized Products with Extra Risks for Buy-and-Hold Investors',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/investors/alerts/leveraged-and-inverse-etfs-specialized-products-extra-risks-buy-and-hold-investors',
    published: '2022-07-28',
    accessed: '2026-12-06',
  },
  SIPC: {
    id: 'sipc-que-protege',
    short: 'SIPC',
    title: 'What SIPC Protects',
    publisher: 'Securities Investor Protection Corporation',
    url: 'https://www.sipc.org/for-investors/what-sipc-protects',
    published: '2026',
    accessed: '2026-12-06',
    note: 'Hasta 500 000 dólares por cliente, de los cuales 250 000 pueden ser efectivo. No exige que el cliente resida en Estados Unidos.',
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
  KAMINSKI_LO_2014: {
    id: 'kaminski-lo-2014',
    short: 'Kaminski y Lo',
    title: 'When Do Stop-Loss Rules Stop Losses?',
    publisher: 'Journal of Financial Markets, 18, 234–254',
    url: 'https://econpapers.repec.org/RePEc:eee:finmar:v:18:y:2014:i:c:p:234-254',
    published: '2014',
    accessed: '2026-12-06',
    note: 'La parte empírica cambia de acciones a bonos una vez al mes; no estudia stops de operaciones de corto plazo.',
  },
  MACLEAN_2010: {
    id: 'maclean-thorp-ziemba-2010',
    short: 'MacLean et al.',
    title: 'Good and bad properties of the Kelly criterion',
    publisher:
      'L. C. MacLean, E. O. Thorp y W. T. Ziemba; copia alojada por la Universidad de California en Berkeley',
    url: 'https://www.stat.berkeley.edu/~aldous/157/Papers/Good_Bad_Kelly.pdf',
    published: '2010',
    accessed: '2026-12-06',
  },
  GEBOERS_DEPAIRE_2023: {
    id: 'geboers-depaire-2023',
    short: 'Geboers y Depaire',
    title:
      'Artículo sobre el criterio de Kelly y la caída máxima de la cuenta, con simulaciones',
    publisher: 'Entropy, 25(2), 202; leído en PubMed Central',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9955835',
    published: '2023',
    accessed: '2026-12-06',
    note: 'El título es una descripción. Las probabilidades de caída vienen de una aproximación en tiempo continuo que los autores atribuyen a Thorp.',
  },
  BARBER_ODEAN_2000: {
    id: 'barber-odean-2000',
    short: 'Barber y Odean',
    title:
      'Trading Is Hazardous to Your Wealth: The Common Stock Investment Performance of Individual Investors',
    publisher: 'Journal of Finance, 55(2), 773–806',
    url: 'https://econpapers.repec.org/RePEc:bla:jfinan:v:55:y:2000:i:2:p:773-806',
    published: '2000',
    accessed: '2026-12-06',
    note: 'Cifras del resumen publicado. Un solo bróker, con las comisiones de los años noventa.',
  },
  LAZYPORTFOLIO_QQQ: {
    id: 'lazyportfolio-qqq',
    short: 'Lazy Portfolio (QQQ)',
    title: 'Invesco QQQ Trust (QQQ): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/invesco-qqq-trust-qqq/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
  LAZYPORTFOLIO_SPY: {
    id: 'lazyportfolio-spy',
    short: 'Lazy Portfolio (SPY)',
    title: 'SPDR S&P 500 ETF Trust (SPY): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/spdr-sp-500-spy/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
  LAZYPORTFOLIO_BND: {
    id: 'lazyportfolio-bnd',
    short: 'Lazy Portfolio (BND)',
    title:
      'Vanguard Total Bond Market ETF (BND): rendimientos y caídas históricas',
    publisher: 'Lazy Portfolio ETF',
    url: 'https://www.lazyportfolioetf.com/etf/vanguard-total-bond-market-bnd/',
    published: '2026-11-30',
    accessed: '2026-12-06',
    note: 'Agregador de datos. Rendimiento total a fin de mes, en dólares.',
  },
  SUGEVAL_FRAUDES: {
    id: 'sugeval-prevencion-de-fraudes',
    short: 'SUGEVAL',
    title: 'Prevención de fraudes',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/prevencion-de-fraudes.html',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'La página no tiene fecha; la fecha es la de la consulta.',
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
  SUGEVAL_ALERTAS: {
    id: 'sugeval-alertas-al-inversionista',
    short: 'SUGEVAL',
    title: 'Alertas al inversionista',
    publisher: 'Superintendencia General de Valores',
    url: 'https://www.sugeval.fi.cr/cr/es/informacion-inversionistas/alertas-al-inversionista.html',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Lista de entidades no inscritas en el Registro Nacional de Valores e Intermediarios. La página no fecha cada entrada; la fecha es la de la consulta.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  RIESGO_POR_OPERACION: {
    id: 'riesgo-por-operacion',
    term: 'Riesgo por operación',
    definition:
      'Parte de la cuenta que se acepta perder en una sola operación si el precio llega al stop. Se fija antes de entrar.',
  },
  TAMANO_DE_POSICION: {
    id: 'tamano-de-posicion',
    term: 'Tamaño de la posición',
    definition:
      'Cantidad de unidades que se compran o se venden en una operación. Sale de dividir la plata en riesgo entre la distancia al stop. En inglés, position size.',
  },
  ORDEN_STOP: {
    id: 'orden-stop',
    term: 'Orden stop',
    definition:
      'Orden que espera a que el precio toque un nivel y entonces se convierte en orden a mercado. Como salida con pérdida limitada se llama stop loss.',
  },
  HUECO: {
    id: 'hueco-de-precio',
    term: 'Hueco',
    definition:
      'Salto entre el cierre de una vela y la apertura de la siguiente, sin negociación en los precios intermedios. En inglés, gap.',
  },
  DESLIZAMIENTO: {
    id: 'deslizamiento',
    term: 'Deslizamiento',
    definition:
      'Diferencia entre el precio que se esperaba y el precio al que la orden se ejecuta. En inglés, slippage.',
  },
  MULTIPLO_R: {
    id: 'multiplo-r',
    term: 'Múltiplo R',
    definition:
      'Resultado de una operación dividido entre la plata que se arriesgó en ella. Tocar el stop es −1R; ganar el doble de lo arriesgado es +2R.',
  },
  ESPERANZA: {
    id: 'esperanza-matematica',
    term: 'Esperanza matemática',
    definition:
      'Resultado promedio de una operación: aciertos por ganancia promedio, menos fallos por pérdida promedio, menos costos. En inglés, expectancy.',
  },
  CAIDA_MAXIMA: {
    id: 'caida-maxima',
    term: 'Caída máxima',
    definition:
      'Mayor pérdida desde un punto alto hasta el punto más bajo que le siguió. En inglés, maximum drawdown.',
  },
  RIESGO_DE_RUINA: {
    id: 'riesgo-de-ruina',
    term: 'Riesgo de ruina',
    definition:
      'Probabilidad de perder tanto que ya no se puede seguir operando. En inglés, risk of ruin.',
  },
  APALANCAMIENTO: {
    id: 'apalancamiento',
    term: 'Apalancamiento',
    definition:
      'Uso de plata prestada por la plataforma para controlar una posición mayor que el capital propio. Con 10 a 1, las ganancias y las pérdidas se multiplican por diez.',
  },
  MARGEN: {
    id: 'margen',
    term: 'Margen',
    definition:
      'Plata propia que respalda una posición abierta con préstamo. El margen de mantenimiento es el mínimo que la plataforma exige conservar mientras la posición siga abierta.',
  },
  LLAMADA_DE_MARGEN: {
    id: 'llamada-de-margen',
    term: 'Llamada de margen',
    definition:
      'Aviso de la plataforma cuando la plata propia de la cuenta baja del margen de mantenimiento: hay que depositar más o reducir la posición. En inglés, margin call.',
  },
  LIQUIDACION_FORZOSA: {
    id: 'liquidacion-forzosa',
    term: 'Liquidación forzosa',
    definition:
      'Cierre de una posición apalancada que hace la plataforma, sin esperar una orden del cliente, cuando el margen ya no alcanza.',
  },
  CFD: {
    id: 'cfd',
    term: 'CFD (contrato por diferencias)',
    definition:
      'Contrato con un proveedor que paga o cobra la variación de precio de un activo sin que el cliente lo compre. Se opera con apalancamiento.',
  },
  KELLY: {
    id: 'criterio-de-kelly',
    term: 'Criterio de Kelly',
    definition:
      'Fórmula que da la fracción de la cuenta que maximiza el crecimiento a largo plazo de un método con ventaja. Arriesgar más que esa fracción reduce el crecimiento.',
  },
  CORRELACION: {
    id: 'correlacion',
    term: 'Correlación',
    definition:
      'Medida de qué tan parecido se mueven dos activos, de −1 (opuestos) a 1 (idénticos).',
  },
  RIESGO_ABIERTO: {
    id: 'riesgo-abierto',
    term: 'Riesgo abierto',
    definition:
      'Suma de lo que perdería la cuenta si todos los stops de las posiciones abiertas se ejecutaran a la vez.',
  },
  BITACORA: {
    id: 'bitacora-de-operaciones',
    term: 'Bitácora de operaciones',
    definition:
      'Registro de cada operación cerrada: por qué se abrió, dónde entró y salió, cuánto arriesgaba y cuánto dejó.',
  },
} satisfies Record<string, GlossaryTerm>
