import type {
  AnatomyPart,
  BacktestCase,
  ExpectancyFieldId,
  FrequencyFieldId,
  MarkerKeyItem,
  OrderFieldId,
  OrderTapeId,
  OrderType,
  PlanFieldDefinition,
  RegimeId,
  RegimeOption,
  StrategyId,
  StrategyOption,
  StyleFrequency,
  TapeRecipe,
  TradingPlan,
  Trap,
} from '@/app/(es)/estrategias/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'estrategias'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'estilos', title: 'El plazo decide el tiempo, el capital y el costo' },
  {
    id: 'reglas',
    title: 'Una estrategia son reglas que otra persona podría seguir',
  },
  {
    id: 'familias',
    title: 'Cada regla tiene un mercado donde funciona y otro donde pierde',
  },
  { id: 'ordenes', title: 'El tipo de orden decide si entra y a qué precio' },
  {
    id: 'esperanza',
    title: 'El porcentaje de aciertos, por sí solo, no dice nada',
  },
  { id: 'pruebas', title: 'Una prueba honesta busca dónde falla la regla' },
  {
    id: 'evidencia',
    title: 'La mayoría de quienes operan a corto plazo pierde plata',
  },
  { id: 'repaso', title: 'Repaso' },
]

/* ── dated figures quoted in the prose (each one has a source below) ── */

/** Interactive Brokers, IBKR Pro Fixed, US stocks, read on 2026-12-06. Dollars. */
export const IBKR_PER_SHARE = 0.005
export const IBKR_MIN_ORDER = 1
/** Shares in the worked commission example: small enough that the minimum applies. */
export const COMMISSION_EXAMPLE_SHARES = 20
/** Hapi, Standard plan, clearing fee per whole-share order, read on 2026-12-06. Dollars. */
export const HAPI_CLEARING_FEE = 0.1
/** Barber and Odean (2000): yearly returns for 1991 to 1996, as fractions. */
export const ACTIVE_HOUSEHOLDS = 66_465
export const ACTIVE_TRADER_RETURN = 0.114
export const MARKET_RETURN_1991_1996 = 0.179
/** Minimum equity the old pattern-day-trader rule asked for, and the margin minimum that remains. Dollars. */
export const PDT_MIN_EQUITY = 25_000
export const MARGIN_MIN_EQUITY = 2_000
/** IG (UK), minimum EUR/USD spread in pips, read on 2026-12-06. */
export const IG_EURUSD_SPREAD = 0.6
/** Target and stop distances, in pips, used to show what that spread does. */
export const BREAKEVEN_DISTANCES = [5, 50]
/** Barber et al. (2014): daily net return of the previous year's top 500 day traders, as a fraction. */
export const TAIWAN_TOP_NET_DAILY = 0.00379
/** SEBI (2026): range of repeat losers among traders who lost two years running. */
export const INDIA_REPEAT_LOSERS = [0.9, 0.92]
/** Share of retail accounts losing money in each provider's own warning, read on 2026-12-06. */
export const CFD_LOSS_IG = 0.7
export const CFD_LOSS_CMC = 0.69
export const CFD_LOSS_SAXO = 0.61
export const CFD_LOSS_XTB = 0.78
/** CNMV: Spanish CFD clients, January 2015 to September 2016. Millions of euros. */
export const CNMV_LOSER_SHARE = 0.82
export const CNMV_LOSSES_MILLIONS = 142
export const CNMV_COSTS_MILLIONS = 90
/** McLean and Pontiff (2016): how much lower returns were, as fractions. */
export const DECAY_PREDICTORS = 97
export const DECAY_OUT_OF_SAMPLE = 0.26
export const DECAY_POST_PUBLICATION = 0.58
/** Costa Rican tax on realised capital gains (Ley 9635), as a fraction. */
export const CAPITAL_GAINS_RATE = 0.15
/** A run of luck: wins out of trades for a rule with no edge. */
export const LUCK_TRADES = 10
export const LUCK_WINS = 7
export const COIN_FLIP = 0.5

/* ── styles ── */

export const STYLE_COLUMNS: CompareColumn[] = [
  { id: 'scalping', label: 'Scalping' },
  { id: 'intradia', label: 'Intradía' },
  { id: 'swing', label: 'Swing' },
  { id: 'posicion', label: 'Posición' },
]

export const STYLE_ROWS: CompareRow[] = [
  {
    id: 'duracion',
    label: 'Cada operación dura',
    cells: {
      scalping: 'Segundos o minutos',
      intradia: 'Minutos u horas; cierra antes del fin de la sesión',
      swing: 'De dos días a pocas semanas',
      posicion: 'De semanas a meses',
    },
  },
  {
    id: 'grafico',
    label: 'Gráfico de trabajo',
    cells: {
      scalping: 'Velas de 1 minuto o menos',
      intradia: 'Velas de 5 a 60 minutos',
      swing: 'Velas de 4 horas o diarias',
      posicion: 'Velas diarias o semanales',
    },
  },
  {
    id: 'tiempo',
    label: 'Tiempo que exige',
    cells: {
      scalping: 'Atención continua durante la sesión',
      intradia: 'Varias horas seguidas, en horario de mercado',
      swing: 'Una revisión diaria, con el mercado cerrado',
      posicion: 'Una revisión semanal',
    },
  },
  {
    id: 'costos',
    label: 'Peso de los costos',
    cells: {
      scalping:
        'El mayor: muchas operaciones, cada una con poca ganancia esperada',
      intradia: 'Alto',
      swing: 'Moderado',
      posicion: 'Bajo: pocas operaciones al año',
    },
  },
  {
    id: 'noche',
    label: 'Riesgo de un día para otro',
    cells: {
      scalping: 'Ninguno: no deja posiciones abiertas',
      intradia: 'Ninguno: cierra todo antes del final de la sesión',
      swing: 'Huecos entre un cierre y la apertura siguiente',
      posicion: 'Huecos, y noticias que se acumulan durante semanas',
    },
  },
  {
    id: 'capital',
    label: 'Capital',
    cells: {
      scalping:
        'Las comisiones mínimas por orden pesan más en cuentas pequeñas',
      intradia: 'También pesan las comisiones mínimas, en menor grado',
      swing: 'Stop más lejano: con el mismo riesgo, se compran menos acciones',
      posicion: 'El stop más lejano de los cuatro y la posición más chica',
    },
  },
]

/** Round trips per month used to compare the four styles. Illustrative. */
export const STYLE_FREQUENCIES: StyleFrequency[] = [
  { id: 'posicion', label: 'Posición', trades: 1 },
  { id: 'swing', label: 'Swing', trades: 6 },
  { id: 'intradia', label: 'Intradía', trades: 40 },
  { id: 'scalping', label: 'Scalping', trades: 200 },
]

export const FREQUENCY_FIELDS: SliderDefinition<FrequencyFieldId>[] = [
  {
    id: 'trades',
    label: 'Operaciones por mes',
    min: 1,
    max: 300,
    step: 1,
    initial: 20,
    format: 'number',
  },
  {
    id: 'commission',
    label: 'Comisión por orden',
    min: 0,
    max: 5,
    step: 0.05,
    initial: 1,
    format: 'dollars-cents',
  },
  {
    id: 'spread',
    label: 'Diferencial y deslizamiento por operación (supuesto)',
    min: 0,
    max: 0.005,
    step: 0.0001,
    initial: 0.0005,
    format: 'percent-fine',
  },
  {
    id: 'account',
    label: 'Tamaño de la cuenta',
    min: 500,
    max: 50_000,
    step: 500,
    initial: 5_000,
    format: 'dollars',
  },
  {
    id: 'position',
    label: 'Parte de la cuenta en cada operación',
    min: 0.1,
    max: 1,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

export const MONTHS_PER_YEAR = 12
/** An entry and an exit. */
export const ORDERS_PER_TRADE = 2
export const READER_BAR_LABEL = 'Su ajuste'

export const FREQUENCY_SERIES: ChartSeries[] = [
  { key: 'hurdle', label: 'Costo anual sobre la cuenta', color: 'signal' },
]

/* ── the six parts on a chart ── */

export const ANATOMY_PARTS: AnatomyPart[] = [
  {
    id: 'mercado',
    label: 'Mercado y temporalidad',
    rule: 'Una acción de Estados Unidos, en velas diarias.',
  },
  {
    id: 'setup',
    label: 'Setup',
    rule: 'El precio marcó un máximo por encima de su media de 10 sesiones y lleva por lo menos tres sesiones retrocediendo.',
  },
  {
    id: 'disparador',
    label: 'Disparador y entrada',
    rule: 'Una vela cierra por encima del máximo de la anterior. Compra a mercado en la apertura siguiente.',
  },
  {
    id: 'stop',
    label: 'Stop',
    rule: 'Diez centavos debajo del mínimo del retroceso.',
  },
  {
    id: 'salida',
    label: 'Salida',
    rule: 'Vende en el objetivo, a dos veces la distancia del stop, o en el stop si llega primero.',
  },
  {
    id: 'tamano',
    label: 'Tamaño',
    rule: 'Las acciones que hagan que tocar el stop cueste 1% de la cuenta.',
  },
]

export const ANATOMY_COLUMNS: CompareColumn[] = [
  { id: 'regla', label: 'Regla escrita' },
  { id: 'ejemplo', label: 'En el gráfico' },
]

export const ANATOMY_TAPE: TapeRecipe = {
  start: 100,
  seed: 61,
  legs: [
    { kind: 'chop', bars: 6, size: 0.5 },
    { kind: 'to', target: 109, bars: 14 },
    { kind: 'to', target: 105.2, bars: 6 },
    { kind: 'bar', spec: { gap: 0.05, body: 0.85, up: 0.15, dn: 0.1 } },
    { kind: 'to', target: 107.4, bars: 3 },
    { kind: 'to', target: 103.6, bars: 5 },
  ],
}
/** Moving average that defines the setup. */
export const ANATOMY_MEAN = 10
/** Sessions of pullback the setup asks for. */
export const ANATOMY_MIN_PULLBACK = 3
/** Dollars below the pullback's low where the stop sits. */
export const ANATOMY_STOP_BUFFER = 0.1
/** Target distance in multiples of the risk. */
export const ANATOMY_TARGET_R = 2
/** Account and share of it at risk in the sizing example. Dollars and fraction. */
export const ANATOMY_ACCOUNT = 5_000
export const ANATOMY_RISK = 0.01

/* ── strategy versus market ── */

export const STRATEGIES: StrategyOption[] = [
  {
    value: 'tendencia',
    label: 'Seguir tendencia',
    rule: 'Compra cuando la media de 8 sesiones está por encima de la de 21. Vende cuando la de 8 queda por debajo.',
  },
  {
    value: 'ruptura',
    label: 'Ruptura',
    rule: 'Compra cuando un cierre supera el máximo de las 15 sesiones anteriores. Vende cuando un cierre queda bajo el mínimo de las 8 anteriores.',
  },
  {
    value: 'reversion',
    label: 'Reversión a la media',
    rule: 'Compra cuando un cierre queda 3% por debajo de la media de 20 sesiones. Vende al volver a la media, o si el cierre queda 4% bajo la entrada.',
  },
]

export const REGIMES: RegimeOption[] = [
  {
    value: 'tendencia',
    label: 'Tendencia',
    description:
      'Una subida larga con retrocesos cortos y, después, una caída.',
  },
  {
    value: 'rango',
    label: 'Rango',
    description: 'El precio va y viene entre 96 y 104 sin salir.',
  },
  {
    value: 'volatil',
    label: 'Volátil',
    description:
      'Pausas quietas y, de pronto, movimientos amplios y rápidos, con saltos entre una sesión y la siguiente.',
  },
]

export const TREND_FAST = 8
export const TREND_SLOW = 21
export const BREAKOUT_ENTRY = 15
export const BREAKOUT_EXIT = 8
export const REVERSION_MEAN = 20
export const REVERSION_BAND = 0.03
export const REVERSION_STOP = 0.04

export const REGIME_TAPES: Record<RegimeId, TapeRecipe> = {
  tendencia: {
    start: 100,
    seed: 3,
    legs: [
      { kind: 'chop', bars: 10, size: 0.5 },
      { kind: 'to', target: 107, bars: 16 },
      { kind: 'to', target: 104.5, bars: 6 },
      { kind: 'to', target: 113, bars: 16 },
      { kind: 'to', target: 110.5, bars: 6 },
      { kind: 'to', target: 119, bars: 14 },
      { kind: 'to', target: 116.5, bars: 5 },
      { kind: 'to', target: 121, bars: 8 },
      { kind: 'to', target: 114, bars: 9 },
      { kind: 'to', target: 116.5, bars: 5 },
      { kind: 'to', target: 107, bars: 10 },
      { kind: 'to', target: 109, bars: 4 },
      { kind: 'to', target: 101, bars: 10 },
    ],
  },
  rango: {
    start: 100,
    seed: 4,
    legs: [
      { kind: 'to', target: 103.5, bars: 8 },
      { kind: 'to', target: 96.5, bars: 12 },
      { kind: 'to', target: 103.8, bars: 11 },
      { kind: 'to', target: 96.8, bars: 10 },
      { kind: 'to', target: 104, bars: 12 },
      { kind: 'to', target: 96.2, bars: 11 },
      { kind: 'to', target: 103.5, bars: 10 },
      { kind: 'to', target: 97, bars: 11 },
      { kind: 'to', target: 103, bars: 10 },
      { kind: 'to', target: 97.5, bars: 9 },
      { kind: 'to', target: 102, bars: 8 },
      { kind: 'to', target: 99, bars: 8 },
    ],
  },
  volatil: {
    start: 100,
    seed: 5,
    legs: [
      { kind: 'chop', bars: 14, size: 0.45 },
      { kind: 'to', target: 112, bars: 9 },
      { kind: 'to', target: 103, bars: 6 },
      { kind: 'chop', bars: 10, size: 0.45 },
      { kind: 'bar', spec: { gap: -3, body: -2, vol: 1.8 } },
      { kind: 'to', target: 90, bars: 6 },
      { kind: 'to', target: 97, bars: 5 },
      { kind: 'chop', bars: 10, size: 0.45 },
      { kind: 'bar', spec: { gap: 3, body: 1.5, vol: 1.8 } },
      { kind: 'to', target: 111, bars: 8 },
      { kind: 'to', target: 104, bars: 5 },
      { kind: 'chop', bars: 9, size: 0.45 },
      { kind: 'to', target: 116, bars: 9 },
      { kind: 'bar', spec: { gap: -4, body: -1.5, vol: 1.8 } },
      { kind: 'to', target: 105, bars: 6 },
      { kind: 'chop', bars: 8, size: 0.45 },
      { kind: 'to', target: 96, bars: 7 },
      { kind: 'to', target: 103, bars: 6 },
    ],
  },
}

/**
 * Why each rule did what it did in each market. The counts in these sentences
 * come from the runs and utils.test.ts checks them.
 */
export const STRATEGY_READINGS: Record<StrategyId, Record<RegimeId, string>> = {
  tendencia: {
    tendencia:
      'La regla compra con la subida ya en marcha y aguanta los retrocesos sin salir. Al final devuelve una parte de lo ganado, porque la señal de venta aparece cuando la caída ya empezó.',
    rango:
      'En un rango la señal llega tarde dos veces: compra cerca del techo, cuando la subida ya terminó, y vende cerca del piso. Pierde en todas las operaciones.',
    volatil:
      'Los movimientos son rápidos y las medias, lentas. La compra llega con buena parte del impulso ya hecho y la venta, después del giro. Una operación buena no alcanza para pagar las otras dos.',
  },
  ruptura: {
    tendencia:
      'Cada máximo nuevo dentro de la subida es una entrada, y tres de las cuatro siguen subiendo. La última aparece en el techo y falla: la regla no distingue de antemano la ruptura que sigue de la que se devuelve.',
    rango:
      'El precio supera el máximo reciente justo al llegar al techo del rango, y desde ahí regresa. Son señales falsas: la regla compra arriba, vende abajo y pierde las cuatro veces.',
    volatil:
      'Después de cada pausa el precio sale con fuerza y la regla entra temprano. De las tres reglas, es la que mejor sale de este mercado, y aun así gana poco: los giros son bruscos y la venta espera a que un cierre pierda el mínimo de 8 sesiones.',
  },
  reversion: {
    tendencia:
      'Mientras el precio sube, la regla no compra nunca. Cuando la tendencia cambia, cada caída parece una oferta: compra, el precio sigue bajando y la operación pierde. Le pasa en las tres compras.',
    rango:
      'El precio se aleja de la media y vuelve, que es justo lo que la regla supone: gana las cuatro veces que compra. Ese porcentaje de aciertos dura lo que dure el rango.',
    volatil:
      'Las caídas son más hondas y más rápidas que en el rango. La regla acierta dos rebotes, pero en otras tres compras el precio sigue cayendo y el stop la saca con pérdida. Esas tres pérdidas pesan más que los dos aciertos.',
  },
}

export const STRATEGY_CAPTION =
  'Datos de ejemplo: tres series sintéticas, una por tipo de mercado. Las reglas leen la señal al cierre y operan en la apertura siguiente. Resultados antes de comisiones y diferencial.'

export const STRATEGY_MARKER_KEY: MarkerKeyItem[] = [
  { id: 'compra', label: 'Flecha hacia arriba: compra', swatch: 'bg-signal' },
  {
    id: 'gano',
    label: 'Flecha hacia abajo verde: venta con ganancia',
    swatch: 'bg-bull',
  },
  {
    id: 'perdio',
    label: 'Flecha hacia abajo roja: venta con pérdida',
    swatch: 'bg-bear',
  },
]

/* ── orders ── */

export const ORDER_TYPES: OrderType[] = [
  {
    value: 'mercado',
    label: 'Mercado',
    summary: 'Comprar ya, al precio que haya.',
    fields: [],
    tape: 'entrada',
  },
  {
    value: 'limite',
    label: 'Límite',
    summary: 'Comprar solo si el precio baja hasta el límite o menos.',
    fields: ['limite'],
    tape: 'entrada',
  },
  {
    value: 'stop',
    label: 'Stop',
    summary:
      'Comprar a mercado en cuanto el precio suba hasta el stop, para entrar en una ruptura.',
    fields: ['stop'],
    tape: 'entrada',
  },
  {
    value: 'stop-limite',
    label: 'Stop-límite',
    summary:
      'Cuando el precio suba hasta el stop, dejar una orden límite 0,20 más arriba.',
    fields: ['stopLimite'],
    tape: 'entrada',
  },
  {
    value: 'bracket',
    label: 'Bracket',
    summary:
      'Comprar a mercado y dejar puestas dos salidas: un stop de pérdida y un objetivo. La que se ejecute primero cancela la otra.',
    fields: ['bracketStop', 'bracketTarget'],
    tape: 'bracket',
  },
]

export const ORDER_FIELDS: SliderDefinition<OrderFieldId>[] = [
  {
    id: 'limite',
    label: 'Precio límite',
    min: 98,
    max: 100,
    step: 0.1,
    initial: 99,
    format: 'price',
  },
  {
    id: 'stop',
    label: 'Precio del stop',
    min: 100.5,
    max: 103.5,
    step: 0.1,
    initial: 101.5,
    format: 'price',
  },
  {
    id: 'stopLimite',
    label: 'Precio del stop',
    min: 100.5,
    max: 103.5,
    step: 0.1,
    initial: 101.5,
    format: 'price',
  },
  {
    id: 'bracketStop',
    label: 'Stop de pérdida',
    min: 96.5,
    max: 99.5,
    step: 0.1,
    initial: 98,
    format: 'price',
  },
  {
    id: 'bracketTarget',
    label: 'Objetivo',
    min: 101,
    max: 105,
    step: 0.1,
    initial: 104,
    format: 'price',
  },
]

/** Bars on screen before the order is sent; the last one closes at 100. */
export const ORDER_HISTORY = 10
/** A market fill pays half the spread over the last price; a market sale gets half less. */
export const HALF_SPREAD = 0.05
/** How far above its stop a stop-limit order places its limit. */
export const STOP_LIMIT_OFFSET = 0.2

export const ORDER_TAPES: Record<OrderTapeId, TapeRecipe> = {
  entrada: {
    start: 98.9,
    seed: 51,
    legs: [
      { kind: 'to', target: 99.5, bars: 5 },
      { kind: 'to', target: 100, bars: 5 },
      { kind: 'bar', spec: { gap: 0.1, body: -0.5, up: 0.15, dn: 0.25 } },
      { kind: 'bar', spec: { gap: -0.05, body: -0.45, up: 0.1, dn: 0.5 } },
      { kind: 'bar', spec: { gap: 0.05, body: 1.15, up: 0.2, dn: 0.1 } },
      { kind: 'bar', spec: { gap: 0, body: 0.6, up: 0.2, dn: 0.1 } },
      {
        kind: 'bar',
        spec: { gap: 1.5, body: 0.5, up: 0.3, dn: 0.15, vol: 2.2 },
      },
      { kind: 'bar', spec: { gap: 0.05, body: 0.45, up: 0.2, dn: 0.25 } },
      { kind: 'bar', spec: { gap: 0, body: 0.3, up: 0.25, dn: 0.3 } },
      { kind: 'bar', spec: { gap: 0, body: 0.5, up: 0.2, dn: 0.15 } },
      { kind: 'bar', spec: { gap: 0, body: -0.3, up: 0.15, dn: 0.2 } },
      { kind: 'bar', spec: { gap: 0, body: 0.4, up: 0.2, dn: 0.15 } },
    ],
  },
  bracket: {
    start: 98.9,
    seed: 51,
    legs: [
      { kind: 'to', target: 99.5, bars: 5 },
      { kind: 'to', target: 100, bars: 5 },
      { kind: 'bar', spec: { gap: 0.1, body: -0.4, up: 0.15, dn: 0.25 } },
      { kind: 'bar', spec: { gap: -0.05, body: -0.5, up: 0.1, dn: 0.45 } },
      { kind: 'bar', spec: { gap: 0.05, body: 0.85, up: 0.15, dn: 0.1 } },
      { kind: 'bar', spec: { gap: 0, body: 0.9, up: 0.2, dn: 0.1 } },
      { kind: 'bar', spec: { gap: 0.05, body: 0.95, up: 0.2, dn: 0.15 } },
      { kind: 'bar', spec: { gap: 0, body: 0.9, up: 0.45, dn: 0.1 } },
      { kind: 'bar', spec: { gap: 0, body: -0.35, up: 0.15, dn: 0.2 } },
      {
        kind: 'bar',
        spec: { gap: -6.1, body: -0.5, up: 0.2, dn: 0.3, vol: 2.6 },
      },
      { kind: 'bar', spec: { gap: 0, body: -0.3, up: 0.2, dn: 0.25 } },
      { kind: 'bar', spec: { gap: 0, body: 0.2, up: 0.25, dn: 0.2 } },
    ],
  },
}

/* ── expectancy ── */

export const EXPECTANCY_FIELDS: SliderDefinition<ExpectancyFieldId>[] = [
  {
    id: 'winRate',
    label: 'Porcentaje de aciertos',
    min: 0.2,
    max: 0.8,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'avgWin',
    label: 'Ganancia promedio (R)',
    min: 0.5,
    max: 4,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'avgLoss',
    label: 'Pérdida promedio (R)',
    min: 0.5,
    max: 3,
    step: 0.1,
    initial: 1,
    format: 'decimal',
  },
  {
    id: 'cost',
    label: 'Costo por operación (R)',
    min: 0,
    max: 0.5,
    step: 0.01,
    initial: 0.1,
    format: 'decimal',
  },
  {
    id: 'trades',
    label: 'Número de operaciones',
    min: 20,
    max: 300,
    step: 10,
    initial: 200,
    format: 'number',
  },
]

/** Every simulated account starts here. */
export const EQUITY_START = 100
/** Share of the account put at risk on each trade. An assumption; lesson 10 covers sizing. */
export const RISK_PER_TRADE = 0.01
export const PATHS_SIMULATED = 400
export const PATHS_DRAWN = 10
export const EXPECTANCY_SEED = 2026

/* ── backtest traps ── */

export const TRAPS: Trap[] = [
  { id: 'muestra', name: 'Muestra pequeña' },
  { id: 'sobreajuste', name: 'Sobreajuste' },
  { id: 'anticipacion', name: 'Sesgo de anticipación' },
  { id: 'supervivencia', name: 'Sesgo de supervivencia' },
]

/** Invented claims, written the way such results are usually advertised. */
export const BACKTEST_CASES: BacktestCase[] = [
  {
    id: 'nueve-operaciones',
    claim:
      '«Mi sistema acertó 8 de 9 operaciones en los últimos dos meses: 89% de aciertos.»',
    trap: 'muestra',
    explanation:
      'Nueve operaciones no separan una regla buena de una racha. Además vienen todas del mismo tramo de mercado.',
  },
  {
    id: 'mejor-combinacion',
    claim:
      '«Probamos 400 combinaciones de medias móviles sobre los últimos tres años. La mejor, 13 y 48, ganó 62%.»',
    trap: 'sobreajuste',
    explanation:
      'Entre 400 intentos siempre hay uno que calza con el pasado. La cifra que importa es la de esa combinación en datos que no participaron en la búsqueda, y no aparece.',
  },
  {
    id: 'minimo-de-la-semana',
    claim:
      '«La regla compra el día en que la acción marca el mínimo de la semana y vende el viernes.»',
    trap: 'anticipacion',
    explanation:
      'Cuál día fue el mínimo de la semana solo se sabe cuando la semana terminó. En vivo esa orden no se puede dar.',
  },
  {
    id: 'indice-de-hoy',
    claim:
      '«Probado desde 2005 sobre las 500 acciones que hoy forman el índice.»',
    trap: 'supervivencia',
    explanation:
      'La lista de hoy deja por fuera a las empresas que quebraron o salieron del índice en el camino. Una regla que compra caídas se ve mucho mejor si ninguna caída terminó en cero.',
  },
  {
    id: 'cierre-del-dia',
    claim:
      '«La señal se calcula con el cierre del día y la prueba compra a ese mismo cierre.»',
    trap: 'anticipacion',
    explanation:
      'El cierre se conoce cuando el mercado ya cerró. Una prueba honesta compra en la apertura siguiente, a un precio que puede ser muy distinto.',
  },
  {
    id: 'mejores-alumnos',
    claim:
      '«Vea las cuentas de cinco de nuestros alumnos: todos duplicaron en un año.»',
    trap: 'supervivencia',
    explanation:
      'Faltan los demás alumnos. Cinco cuentas escogidas después de ver el resultado no describen lo que le pasó al grupo.',
  },
  {
    id: 'curva-perfecta',
    claim:
      '«Ajustamos el stop y el objetivo hasta que la curva de 2022 a 2025 quedó sin caídas grandes. Empezamos con plata real en enero.»',
    trap: 'sobreajuste',
    explanation:
      'La regla se afinó sobre los mismos años con que se evalúa. Hace falta un tramo apartado desde el principio para probarla una sola vez.',
  },
  {
    id: 'tres-semanas',
    claim:
      '«Doce operaciones en tres semanas, todas ganadoras, en un mercado que subió todos los días.»',
    trap: 'muestra',
    explanation:
      'Son pocas operaciones y todas del mismo tipo de mercado. No dicen nada de lo que hace la regla en un rango o en una caída.',
  },
]

/* ── the written plan ── */

export const PLAN_FIELDS: PlanFieldDefinition[] = [
  {
    id: 'mercado',
    label: 'Mercado y temporalidad',
    hint: '¿Qué opera y en qué gráfico decide?',
    placeholder: 'Un ETF del S&P 500, en velas diarias.',
  },
  {
    id: 'setup',
    label: 'Condición previa (setup)',
    hint: '¿Qué tiene que estar pasando antes de buscar una entrada?',
    placeholder:
      'El precio está sobre su media de 50 sesiones y retrocede hacia la de 20.',
  },
  {
    id: 'entrada',
    label: 'Disparador de entrada',
    hint: '¿Qué hecho puntual abre la operación, y con qué orden?',
    placeholder:
      'Una vela cierra por encima del máximo de la anterior. Compra a mercado en la apertura siguiente.',
  },
  {
    id: 'stop',
    label: 'Stop',
    hint: '¿En qué precio queda descartada la idea?',
    placeholder: 'Debajo del mínimo del retroceso.',
  },
  {
    id: 'salida',
    label: 'Salida',
    hint: '¿Dónde toma la ganancia o qué señal cierra la operación?',
    placeholder:
      'Objetivo a dos veces la distancia del stop, o cierre bajo la media de 20.',
  },
  {
    id: 'tamano',
    label: 'Tamaño',
    hint: '¿Cuánto pierde si salta el stop?',
    placeholder:
      'Las acciones que hagan que tocar el stop cueste 1% de la cuenta.',
  },
  {
    id: 'pausa',
    label: 'Cuándo no opera',
    hint: '¿En qué condiciones se queda afuera?',
    placeholder:
      'Días de anuncio de tasas o de resultados. Después de dos pérdidas seguidas. Sin tiempo para vigilar la posición.',
  },
]

export const EMPTY_PLAN: TradingPlan = {
  mercado: '',
  setup: '',
  entrada: '',
  stop: '',
  salida: '',
  tamano: '',
  pausa: '',
}

export const PLAN_STORAGE_KEY = 'plata-con-cabeza:plan-de-trading'
export const PLAN_MAX_LENGTH = 240
export const PLAN_MISSING = 'Falta definir.'

/* ── evidence ── */

export const EVIDENCE_COLUMNS: CompareColumn[] = [
  { id: 'producto', label: 'Mercado y producto' },
  { id: 'muestra', label: 'A quiénes midió' },
  { id: 'resultado', label: 'Resultado' },
]

/** Each row restates a figure from the source named in the figure caption. */
export const EVIDENCE_ROWS: CompareRow[] = [
  {
    id: 'taiwan',
    label: 'Taiwán',
    cells: {
      producto: 'Acciones, compradas y vendidas el mismo día',
      muestra: 'Todas las personas que hicieron day trading de 1992 a 2006',
      resultado:
        'Menos del 1% le ganó al mercado de forma confiable después de comisiones',
    },
  },
  {
    id: 'brasil',
    label: 'Brasil',
    cells: {
      producto: 'Futuros del índice bursátil, el mismo día',
      muestra:
        'Quienes empezaron entre 2013 y 2015 y siguieron por lo menos 300 sesiones',
      resultado: '97% perdió plata',
    },
  },
  {
    id: 'india-anual',
    label: 'India, un año',
    cells: {
      producto: 'Futuros y opciones sobre índices y acciones',
      muestra: '7,86 millones de personas en el año fiscal 2025-2026',
      resultado: '87,7% perdió plata en el año',
    },
  },
  {
    id: 'india-cinco',
    label: 'India, cinco años',
    cells: {
      producto: 'Futuros y opciones sobre índices y acciones',
      muestra:
        'Quienes operaron en los cinco años fiscales, de 2021-2022 a 2025-2026',
      resultado: '0,5% ganó los cinco años; 65,6% perdió los cinco',
    },
  },
  {
    id: 'europa',
    label: 'Unión Europea',
    cells: {
      producto: 'Contratos por diferencias (CFD)',
      muestra: 'Cuentas minoristas analizadas por los reguladores nacionales',
      resultado: 'Entre 74% y 89% de las cuentas solía perder plata',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Cada operación paga comisión, diferencial y deslizamiento. A más operaciones al año, más ventaja hace falta solo para quedar en cero.',
  'Una estrategia está completa cuando define mercado y temporalidad, setup, disparador, stop, salida y tamaño con reglas que otra persona podría seguir.',
  'Las reglas de tendencia y de ruptura necesitan que el precio se desplace y pierden en un rango. La reversión a la media necesita un rango y pierde cuando empieza una tendencia.',
  'El porcentaje de aciertos no alcanza para juzgar una regla. Decide la esperanza por operación después de costos, medida en muchas operaciones y en datos que no se usaron para afinarla.',
  'En Brasil e India, la gran mayoría de quienes operaban a corto plazo perdió plata, y la proporción no mejoró con los años de práctica. En Taiwán, menos del 1% ganó de forma confiable.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'esperanza',
    prompt:
      'Una estrategia acierta el 70% de las veces, gana 0,5R en cada acierto y pierde 1,5R en cada fallo. Sin contar costos, su esperanza por operación es…',
    options: [
      { id: 'a', text: '+0,35R' },
      { id: 'b', text: '+0,20R' },
      { id: 'c', text: '−0,10R' },
      { id: 'd', text: '0R: gana lo mismo que pierde' },
    ],
    answer: 'c',
    explanation:
      'Los aciertos aportan 0,70 × 0,5R = 0,35R y los fallos restan 0,30 × 1,5R = 0,45R. Queda −0,10R por operación antes de comisiones, aunque acierte 7 de cada 10 veces.',
  },
  {
    id: 'ruptura-en-rango',
    prompt:
      'Una regla compra cuando un cierre supera el máximo de las 15 sesiones anteriores. ¿En cuál mercado pierde con más frecuencia?',
    options: [
      {
        id: 'a',
        text: 'En un rango, donde el precio regresa desde el techo.',
      },
      { id: 'b', text: 'En una subida sostenida con retrocesos cortos.' },
      {
        id: 'c',
        text: 'En uno que sale de una pausa con un movimiento amplio.',
      },
      { id: 'd', text: 'En cualquiera: el resultado no depende del mercado.' },
    ],
    answer: 'a',
    explanation:
      'En un rango, el máximo reciente se supera justo cuando el precio llega al techo, y desde ahí regresa. Esas señales falsas son la manera típica de perder con las reglas de ruptura.',
  },
  {
    id: 'stop-con-salto',
    prompt:
      'Usted tiene acciones y una orden stop de venta en 98. La acción cierra en 102,50 y al día siguiente abre en 96,40. ¿Qué pasa con la orden?',
    options: [
      { id: 'a', text: 'Se ejecuta en 98, el precio que usted fijó.' },
      { id: 'b', text: 'Se cancela porque el precio saltó el nivel.' },
      { id: 'c', text: 'Espera a que el precio vuelva a 98.' },
      {
        id: 'd',
        text: 'Se ejecuta cerca de 96,40, el primer precio disponible.',
      },
    ],
    answer: 'd',
    explanation:
      'Al tocarse el nivel, la orden stop se convierte en orden a mercado. Si el precio abre por debajo, vende al precio que haya. Una orden stop-límite no habría vendido por debajo de su límite, a cambio de dejarlo con la posición abierta mientras el precio sigue abajo.',
  },
  {
    id: 'supervivencia',
    prompt:
      'Un sistema anuncia 85% de aciertos, «probado desde 2005 sobre las acciones que hoy forman el índice». ¿Cuál es el problema principal de esa prueba?',
    options: [
      { id: 'a', text: 'Que la muestra es muy pequeña.' },
      { id: 'b', text: 'Que no usa suficientes indicadores.' },
      {
        id: 'c',
        text: 'Que deja por fuera a las empresas que quebraron o salieron del índice.',
      },
      { id: 'd', text: 'Que el periodo es demasiado largo.' },
    ],
    answer: 'c',
    explanation:
      'Es sesgo de supervivencia. La lista de hoy solo tiene a las empresas que llegaron hasta hoy, así que la prueba nunca compró una acción que después desapareció.',
  },
  {
    id: 'experiencia',
    prompt:
      'Según los estudios de Brasil e India, ¿qué pasó con quienes siguieron operando a corto plazo durante años?',
    options: [
      {
        id: 'a',
        text: 'La mayoría terminó ganando: era cuestión de práctica.',
      },
      {
        id: 'b',
        text: 'La mayoría siguió perdiendo; los años de práctica no mejoraron la proporción.',
      },
      { id: 'c', text: 'Ganaron quienes usaron más apalancamiento.' },
      { id: 'd', text: 'No hay datos sobre eso.' },
    ],
    answer: 'b',
    explanation:
      'En Brasil no hubo señales de aprendizaje entre quienes persistieron, y en India entre 90% y 92% de quienes perdieron dos años seguidos volvió a perder. Hay una minoría que gana año tras año, y es de menos de 1 de cada 100.',
  },
]

export const SOURCES = {
  IBKR_COMMISSIONS: {
    id: 'ibkr-comisiones-acciones',
    short: 'IBKR, comisiones',
    title: 'Commissions: stocks, ETFs and warrants',
    publisher: 'Interactive Brokers',
    url: 'https://www.interactivebrokers.com/en/pricing/commissions-stocks.php',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Plan IBKR Pro de precio fijo para acciones y ETF de Estados Unidos.',
  },
  HAPI_FEES: {
    id: 'hapi-comisiones',
    short: 'Hapi',
    title: "What are Hapi's commissions and fees?",
    publisher: 'Hapi',
    url: 'https://help.hapi.trade/en/articles/8976002-what-are-hapi-s-commissions-and-fees',
    published: '2026-12-06',
    accessed: '2026-12-06',
    note: 'Incluye un método de depósito específico para Costa Rica.',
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
  FINRA_26_10: {
    id: 'finra-aviso-26-10',
    short: 'FINRA',
    title: 'Regulatory Notice 26-10',
    publisher: 'Financial Industry Regulatory Authority',
    url: 'https://www.finra.org/rules-guidance/notices/26-10',
    published: '2026-04-20',
    accessed: '2026-12-06',
    note: 'Elimina la designación de pattern day trader y su patrimonio mínimo de 25 000 dólares. Rige desde el 4 de junio de 2026; los brókers tienen hasta el 20 de octubre de 2027 para aplicarla.',
  },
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
  BAJGROWICZ_2012: {
    id: 'bajgrowicz-scaillet-2012',
    short: 'Bajgrowicz y Scaillet',
    title:
      'Technical trading revisited: False discoveries, persistence tests, and transaction costs',
    publisher: 'Journal of Financial Economics, 106(3), 473–491',
    url: 'https://econpapers.repec.org/RePEc:eee:jfinec:v:106:y:2012:i:3:p:473-491',
    published: '2012',
    accessed: '2026-12-06',
    note: 'Resumen del artículo en EconPapers. Dow Jones Industrial Average, datos diarios de 1897 a 2011.',
  },
  AVRAMOV_2006: {
    id: 'avramov-chordia-goyal-2006',
    short: 'Avramov et al.',
    title: 'Liquidity and autocorrelations in individual stock returns',
    publisher: 'The Journal of Finance, 61(5), 2365–2394',
    url: 'https://ideas.repec.org/a/bla/jfinan/v61y2006i5p2365-2394.html',
    published: '2006',
    accessed: '2026-12-06',
    note: 'Acciones de Estados Unidos. Reversiones de corto plazo.',
  },
  BARBER_2009: {
    id: 'barber-lee-liu-odean-2009',
    short: 'Barber et al.',
    title: 'Just how much do individual investors lose by trading?',
    publisher: 'The Review of Financial Studies, 22(2), 609–632',
    url: 'https://econpapers.repec.org/RePEc:oup:rfinst:v:22:y:2009:i:2:p:609-632',
    published: '2009',
    accessed: '2026-12-06',
    note: 'Historial completo de operaciones de todos los inversionistas de Taiwán. Resultado agregado.',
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
  SEBI_2026: {
    id: 'sebi-derivados-2026',
    short: 'SEBI',
    title:
      'Trading behaviour of individual traders in the equity derivatives segment (FY25-FY26)',
    publisher: 'Securities and Exchange Board of India',
    url: 'https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233601328.pdf',
    published: '2026-08',
    accessed: '2026-12-06',
    note: 'Datos por cliente de los 15 mayores intermediarios, cerca del 90% de las personas que operan derivados en India.',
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
  LEY_9635: {
    id: 'ley-9635',
    short: 'Ley 9635',
    title:
      'Ley de Fortalecimiento de las Finanzas Públicas, Alcance 202 a La Gaceta',
    publisher: 'Imprenta Nacional',
    url: 'https://www.imprentanacional.go.cr/pub/2018/12/04/ALCA202_04_12_2018.pdf',
    published: '2018-12-04',
    accessed: '2026-12-06',
    note: 'Texto original del capítulo XI de la Ley del Impuesto sobre la Renta. No se revisaron reformas posteriores a esos artículos, salvo la Ley 10381.',
  },
  LEY_10381: {
    id: 'ley-10381',
    short: 'Ley 10381',
    title: 'Ley 10381: modificación a la Ley 7092 del impuesto sobre la renta',
    publisher: 'La Gaceta n.º 180, copia publicada por EY',
    url: 'https://www.ey.com/content/dam/ey-unified-site/ey-com/es-ce/technical/tax/documents/ey-publicacion-ley-10-381.pdf',
    published: '2023-10-02',
    accessed: '2026-12-06',
  },
  EXPEDIENTE_25796: {
    id: 'delfino-expediente-25796',
    short: 'Delfino.cr',
    title: 'Expediente 25.796: gravamen de rentas pasivas de fuente extranjera',
    publisher: 'Delfino.cr',
    url: 'https://delfino.cr/asamblea/proyecto/25796',
    published: '2026-09-22',
    accessed: '2026-12-06',
    note: 'En la Comisión de Asuntos Hacendarios, sin dictamen.',
  },
  KPMG_25796: {
    id: 'kpmg-expediente-25796',
    short: 'KPMG',
    title:
      'Newsflash del 29 de setiembre de 2026: proyecto sobre rentas pasivas de fuente extranjera',
    publisher: 'KPMG Costa Rica',
    url: 'https://kpmg.com/cr/es/insights/2026/09/newsflash-29-sep.html',
    published: '2026-09-29',
    accessed: '2026-12-06',
    note: 'Resumen de un despacho; el texto del proyecto no se leyó.',
  },
} satisfies Record<string, Source>

export const TERMS = {
  SCALPING: {
    id: 'scalping',
    term: 'Scalping',
    definition:
      'Estilo de trading que busca movimientos de segundos o minutos y hace muchas operaciones por sesión.',
  },
  DAY_TRADING: {
    id: 'day-trading',
    term: 'Day trading',
    definition:
      'Comprar y vender el mismo día, sin dejar operaciones abiertas de un día para otro.',
  },
  SWING: {
    id: 'swing-trading',
    term: 'Swing trading',
    definition:
      'Estilo de trading que mantiene cada posición de dos días a pocas semanas.',
  },
  POSICION: {
    id: 'trading-de-posicion',
    term: 'Trading de posición',
    definition:
      'Estilo de trading que sigue movimientos de semanas a meses. En inglés, position trading.',
  },
  TEMPORALIDAD: {
    id: 'temporalidad',
    term: 'Temporalidad',
    definition:
      'Duración que resume cada vela de un gráfico: un minuto, una hora, un día.',
  },
  SETUP: {
    id: 'setup',
    term: 'Setup',
    definition:
      'Condición que debe cumplirse en el gráfico antes de buscar una entrada, como una tendencia con un retroceso en marcha.',
  },
  DISPARADOR: {
    id: 'disparador-de-entrada',
    term: 'Disparador de entrada',
    definition:
      'Hecho puntual que abre la operación una vez que el setup está presente, como un cierre por encima del máximo anterior. En inglés, entry trigger.',
  },
  STOP_LOSS: {
    id: 'stop-loss',
    term: 'Stop (stop loss)',
    definition:
      'Orden que cierra la posición cuando el precio llega a un nivel fijado de antemano. No garantiza el precio de ejecución.',
  },
  MULTIPLO_R: {
    id: 'multiplo-r',
    term: 'Múltiplo R',
    definition:
      'Resultado de una operación dividido entre la plata que se arriesgó en ella. Tocar el stop es −1R; ganar el doble de lo arriesgado es +2R.',
  },
  SEGUIR_TENDENCIA: {
    id: 'seguimiento-de-tendencia',
    term: 'Seguimiento de tendencia',
    definition:
      'Familia de estrategias que compra lo que ya sube, o vende lo que ya baja, y mantiene la posición mientras el movimiento siga. En inglés, trend following.',
  },
  RUPTURA: {
    id: 'ruptura',
    term: 'Ruptura',
    definition:
      'Cierre del precio al otro lado de un soporte, una resistencia o una línea de tendencia. En inglés, breakout.',
  },
  RETROCESO: {
    id: 'retroceso',
    term: 'Retroceso',
    definition:
      'Movimiento corto en contra de la tendencia, después del cual el precio puede retomarla. En inglés, pullback.',
  },
  REVERSION: {
    id: 'reversion-a-la-media',
    term: 'Reversión a la media',
    definition:
      'Familia de estrategias que apuesta a que un precio alejado de su promedio vuelve a él. En inglés, mean reversion.',
  },
  SENAL_FALSA: {
    id: 'senal-falsa',
    term: 'Señal falsa',
    definition:
      'Señal que el precio desmiente poco después, de modo que la operación se cierra con pérdida. En inglés, whipsaw.',
  },
  ORDEN_MERCADO: {
    id: 'orden-a-mercado',
    term: 'Orden a mercado',
    definition:
      'Orden de comprar o vender de inmediato al mejor precio disponible. En inglés, market order.',
  },
  ORDEN_LIMITE: {
    id: 'orden-limite',
    term: 'Orden límite',
    definition:
      'Orden que fija el precio máximo de compra o el mínimo de venta. Puede no ejecutarse. En inglés, limit order.',
  },
  ORDEN_STOP: {
    id: 'orden-stop',
    term: 'Orden stop',
    definition:
      'Orden que espera a que el precio toque un nivel y entonces se convierte en orden a mercado. Como salida con pérdida limitada se llama stop loss.',
  },
  ORDEN_STOP_LIMITE: {
    id: 'orden-stop-limite',
    term: 'Orden stop-límite',
    definition:
      'Orden que, al tocarse el nivel del stop, se convierte en orden límite en vez de orden a mercado. En inglés, stop-limit order.',
  },
  BRACKET: {
    id: 'orden-bracket',
    term: 'Orden bracket',
    definition:
      'Entrada que se envía junto con dos salidas, un stop y un objetivo. La que se ejecute primero cancela la otra. En inglés, bracket order.',
  },
  DIFERENCIAL: {
    id: 'diferencial-de-compra-y-venta',
    term: 'Diferencial de compra y venta',
    definition:
      'Distancia entre el mejor precio al que alguien ofrece vender y el mejor al que alguien ofrece comprar. En inglés, bid-ask spread.',
  },
  DESLIZAMIENTO: {
    id: 'deslizamiento',
    term: 'Deslizamiento',
    definition:
      'Diferencia entre el precio que se esperaba y el precio al que la orden se ejecuta. En inglés, slippage.',
  },
  HUECO: {
    id: 'hueco-de-precio',
    term: 'Hueco',
    definition:
      'Salto entre el cierre de una vela y la apertura de la siguiente, sin negociación en los precios intermedios. En inglés, gap.',
  },
  ESPERANZA: {
    id: 'esperanza-matematica',
    term: 'Esperanza matemática',
    definition:
      'Resultado promedio de una operación: aciertos por ganancia promedio, menos fallos por pérdida promedio, menos costos. En inglés, expectancy.',
  },
  BACKTEST: {
    id: 'backtest',
    term: 'Backtest',
    definition:
      'Prueba de una regla sobre precios pasados para ver qué operaciones habría tomado y con qué resultado.',
  },
  SOBREAJUSTE: {
    id: 'sobreajuste',
    term: 'Sobreajuste',
    definition:
      'Afinar una regla hasta que calza con los datos pasados, incluido su ruido, de modo que rinde peor con datos nuevos. En inglés, overfitting.',
  },
  FUERA_DE_MUESTRA: {
    id: 'fuera-de-muestra',
    term: 'Fuera de muestra',
    definition:
      'Tramo de datos que se aparta desde el principio y no se usa para afinar la regla, solo para probarla al final. En inglés, out-of-sample.',
  },
  ANTICIPACION: {
    id: 'sesgo-de-anticipacion',
    term: 'Sesgo de anticipación',
    definition:
      'Error de una prueba que usa un dato que en vivo todavía no se conocía, como el cierre del día antes de que el mercado cierre. En inglés, look-ahead bias.',
  },
  SUPERVIVENCIA: {
    id: 'sesgo-de-supervivencia',
    term: 'Sesgo de supervivencia',
    definition:
      'Error de una muestra que solo incluye lo que llegó hasta hoy: las empresas que no quebraron, los fondos que no cerraron. En inglés, survivorship bias.',
  },
  BITACORA: {
    id: 'bitacora-de-operaciones',
    term: 'Bitácora de operaciones',
    definition:
      'Registro de cada operación cerrada: por qué se abrió, dónde entró y salió, cuánto arriesgaba y cuánto dejó.',
  },
  CFD: {
    id: 'cfd',
    term: 'CFD (contrato por diferencias)',
    definition:
      'Contrato con un proveedor que paga o cobra la variación de precio de un activo sin que el cliente lo compre. Se opera con apalancamiento.',
  },
} satisfies Record<string, GlossaryTerm>
