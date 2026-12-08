import type {
  Journal,
  MissionLog,
  Session,
  Ticket,
} from '@/app/(es)/simulador/schema'
import type {
  ExitReason,
  Market,
  MarketId,
  MarketMode,
  Mission,
  SetupId,
  Side,
  TicketFieldId,
  ViewId,
} from '@/app/(es)/simulador/types'
import type { ChartSeries } from '@/lib/charts/types'
import type {
  ChoiceOption,
  SliderDefinition,
  StatTone,
} from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'simulador'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'metodo', title: 'Una regla a la vez, escrita antes de entrar' },
  {
    id: 'simulador',
    title: 'Usted decide con la vela cerrada y entra en la siguiente',
  },
  { id: 'bitacora', title: 'La bitácora se lee en R y de veinte en veinte' },
  { id: 'limites', title: 'Lo que la plata de mentira no enseña' },
  { id: 'misiones', title: 'Cinco misiones, una regla cada una' },
  { id: 'repaso', title: 'Repaso' },
]

/* ── the account and its frictions (all of them assumptions of the simulator) ── */

/** Play money the account starts with, in US dollars. */
export const START_BALANCE = 10_000
/** Charged on every order, entry and exit alike, in US dollars. */
export const COMMISSION = 1
/** Price units lost per share on every market or stop fill. */
export const SLIPPAGE = 0.03
export const PRICE_TICK = 0.01

/* ── markets ── */

export const MARKET_LENGTH = 160
/** Candles already drawn when a session starts. */
export const WARMUP = 40
export const MARKET_START = 100
/** How far a seed may push each turning point, so replays do not repeat. */
export const TARGET_JITTER = 0.4
/** Period of the moving average drawn on the chart and used to tag the trend. */
export const TREND_PERIOD = 20
export const TREND_LABEL = 'Media de 20 velas'
/** Seed of the first market a reader sees, the same on server and browser. */
export const DEFAULT_SEED = 2026
/**
 * Each new market takes the next number of a Lehmer sequence, so seeds never
 * come from the clock and a fresh account does not replay the old markets.
 */
export const SEED_MULTIPLIER = 48_271
export const SEED_MODULUS = 2_147_483_647

export const MARKET_IDS = [
  'alcista',
  'bajista',
  'lateral',
  'ruptura-fallida',
  'caida-con-hueco',
] as const

export const MARKET_MODES = [...MARKET_IDS, 'sorpresa'] as const

export const MARKETS: Record<MarketId, Market> = {
  alcista: {
    id: 'alcista',
    name: 'Tendencia alcista',
    reveal:
      'Subió por tramos, con retrocesos cortos entre uno y otro. Las compras a favor de la tendencia tuvieron varias entradas; los cortos y las salidas apuradas dejaron plata en el camino.',
    legs: [
      { kind: 'to', target: 103.5, bars: 12 },
      { kind: 'to', target: 101.8, bars: 6 },
      { kind: 'to', target: 106.2, bars: 13 },
      { kind: 'chop', bars: 5, size: 0.5 },
      { kind: 'to', target: 104.4, bars: 6 },
      { kind: 'to', target: 109.5, bars: 14 },
      { kind: 'to', target: 107.2, bars: 7 },
      { kind: 'to', target: 112.4, bars: 13 },
      { kind: 'chop', bars: 6, size: 0.5 },
      { kind: 'to', target: 110, bars: 7 },
      {
        kind: 'bar',
        spec: { gap: 1.3, body: 0.5, up: 0.2, dn: 0.15, vol: 1.8 },
      },
      { kind: 'to', target: 115.8, bars: 14 },
      { kind: 'to', target: 113, bars: 8 },
      { kind: 'to', target: 119, bars: 14 },
      { kind: 'to', target: 116.6, bars: 7 },
      { kind: 'to', target: 122.5, bars: 13 },
      { kind: 'chop', bars: 6, size: 0.6 },
      { kind: 'to', target: 120.5, bars: 8 },
    ],
  },
  bajista: {
    id: 'bajista',
    name: 'Tendencia bajista',
    reveal:
      'Cayó por tramos, con rebotes que no pasaron del máximo anterior. Comprar cada rebote salió caro; los cortos a favor de la caída tuvieron recorrido, y quedarse fuera no costó nada.',
    legs: [
      { kind: 'to', target: 97, bars: 11 },
      { kind: 'to', target: 98.6, bars: 6 },
      { kind: 'to', target: 94.2, bars: 13 },
      { kind: 'to', target: 96, bars: 7 },
      { kind: 'chop', bars: 5, size: 0.5 },
      { kind: 'to', target: 91, bars: 14 },
      { kind: 'to', target: 93.2, bars: 8 },
      { kind: 'to', target: 88, bars: 13 },
      { kind: 'chop', bars: 5, size: 0.5 },
      { kind: 'to', target: 90.4, bars: 7 },
      {
        kind: 'bar',
        spec: { gap: -1.5, body: -0.6, up: 0.15, dn: 0.25, vol: 1.8 },
      },
      { kind: 'to', target: 85, bars: 14 },
      { kind: 'to', target: 87.4, bars: 8 },
      { kind: 'to', target: 82, bars: 13 },
      { kind: 'to', target: 84.2, bars: 7 },
      { kind: 'to', target: 79.4, bars: 13 },
      { kind: 'chop', bars: 6, size: 0.6 },
      { kind: 'to', target: 81, bars: 9 },
    ],
  },
  lateral: {
    id: 'lateral',
    name: 'Rango lateral',
    reveal:
      'Osciló entre un piso y un techo sin romper ninguno. Las entradas cerca de los bordes con stop corto tuvieron recorrido; quien persiguió cada empujón compró arriba y vendió abajo.',
    legs: [
      { kind: 'to', target: 103.2, bars: 9 },
      { kind: 'to', target: 97, bars: 12 },
      { kind: 'to', target: 102.8, bars: 11 },
      { kind: 'chop', bars: 6, size: 0.5 },
      { kind: 'to', target: 96.6, bars: 11 },
      { kind: 'to', target: 103.4, bars: 13 },
      { kind: 'to', target: 99.5, bars: 7 },
      { kind: 'chop', bars: 7, size: 0.5 },
      { kind: 'to', target: 103.6, bars: 9 },
      { kind: 'to', target: 96.8, bars: 13 },
      { kind: 'to', target: 100.5, bars: 8 },
      { kind: 'to', target: 96.4, bars: 8 },
      { kind: 'to', target: 103, bars: 13 },
      { kind: 'chop', bars: 6, size: 0.5 },
      { kind: 'to', target: 97.2, bars: 11 },
      { kind: 'to', target: 101.5, bars: 9 },
      { kind: 'to', target: 99, bars: 7 },
    ],
  },
  'ruptura-fallida': {
    id: 'ruptura-fallida',
    name: 'Ruptura fallida',
    reveal:
      'Pasó la mitad de la sesión dentro de un rango, superó el techo durante unas velas y se devolvió para caer por el otro lado. La compra de la ruptura solo se salvaba con un stop cercano al nivel roto.',
    legs: [
      { kind: 'to', target: 102.8, bars: 10 },
      { kind: 'to', target: 97.4, bars: 11 },
      { kind: 'to', target: 102.6, bars: 10 },
      { kind: 'to', target: 98, bars: 9 },
      { kind: 'chop', bars: 5, size: 0.5 },
      { kind: 'to', target: 103, bars: 10 },
      { kind: 'to', target: 99.4, bars: 8 },
      { kind: 'to', target: 102.9, bars: 8 },
      { kind: 'chop', bars: 6, size: 0.4 },
      { kind: 'bar', spec: { gap: 0.9, body: 0.8, up: 0.2, dn: 0.1, vol: 2 } },
      { kind: 'to', target: 105.8, bars: 4, vol: 1.6 },
      { kind: 'chop', bars: 4, size: 0.5 },
      { kind: 'to', target: 101.6, bars: 5, vol: 1.5 },
      { kind: 'to', target: 97, bars: 9 },
      { kind: 'to', target: 98.6, bars: 5 },
      { kind: 'to', target: 93.4, bars: 10, vol: 1.3 },
      { kind: 'to', target: 95.6, bars: 7 },
      { kind: 'to', target: 90.6, bars: 12 },
      { kind: 'chop', bars: 6, size: 0.5 },
      { kind: 'to', target: 93, bars: 9 },
      { kind: 'to', target: 91.4, bars: 11 },
    ],
  },
  'caida-con-hueco': {
    id: 'caida-con-hueco',
    name: 'Caída con hueco',
    reveal:
      'Subió con calma durante más de media sesión y una vela abrió muy por debajo del cierre anterior. Toda compra abierta con el stop dentro de ese salto salió en la apertura, por debajo de su stop.',
    legs: [
      { kind: 'to', target: 102.6, bars: 11 },
      { kind: 'to', target: 101.2, bars: 6 },
      { kind: 'to', target: 104.8, bars: 12 },
      { kind: 'to', target: 103.4, bars: 6 },
      { kind: 'chop', bars: 5, size: 0.4 },
      { kind: 'to', target: 107.6, bars: 13 },
      { kind: 'to', target: 106, bars: 6 },
      { kind: 'to', target: 110.4, bars: 13 },
      { kind: 'to', target: 108.8, bars: 6 },
      { kind: 'to', target: 112.6, bars: 11 },
      { kind: 'chop', bars: 5, size: 0.4 },
      {
        kind: 'bar',
        spec: { gap: -6.5, body: -2.4, up: 0.2, dn: 0.6, vol: 3 },
      },
      { kind: 'to', target: 99.5, bars: 6, vol: 1.6 },
      { kind: 'to', target: 102.4, bars: 9 },
      { kind: 'to', target: 100.6, bars: 6 },
      { kind: 'to', target: 96.5, bars: 12 },
      { kind: 'chop', bars: 6, size: 0.5 },
      { kind: 'to', target: 99, bars: 10 },
      { kind: 'to', target: 94.8, bars: 10 },
      { kind: 'to', target: 96.4, bars: 6 },
    ],
  },
}

export const SURPRISE_LABEL = 'Mercado sorpresa'

export const MARKET_OPTIONS: ChoiceOption<MarketMode>[] = [
  { value: 'sorpresa', label: 'Sorpresa' },
  { value: 'alcista', label: 'Alcista' },
  { value: 'bajista', label: 'Bajista' },
  { value: 'lateral', label: 'Lateral' },
  { value: 'ruptura-fallida', label: 'Ruptura fallida' },
  { value: 'caida-con-hueco', label: 'Caída con hueco' },
]

/** What the picker offers for the next market. */
export const DEFAULT_MODE: MarketMode = 'sorpresa'

export const LOAD_HINT =
  'Cierre la posición abierta antes de cambiar de mercado.'

/* ── the chart ── */

export const VIEW_IDS = ['40', '80', 'todas'] as const

export const VIEW_OPTIONS: ChoiceOption<ViewId>[] = [
  { value: '40', label: '40 velas' },
  { value: '80', label: '80 velas' },
  { value: 'todas', label: 'Todas' },
]

export const VIEW_SIZES: Record<ViewId, number | null> = {
  '40': 40,
  '80': 80,
  todas: null,
}

export const DEFAULT_VIEW: ViewId = '80'

export const DESK_CHART_HEIGHT = 300

/** The dot in front of the desk's last message. */
export const FEEDBACK_DOTS: Record<StatTone, string> = {
  default: 'bg-muted-foreground/60',
  good: 'bg-bull',
  bad: 'bg-bear',
  accent: 'bg-signal',
}

export const ENTRY_MARKS: Record<Side, string> = {
  long: 'Compra',
  short: 'Corto',
}

export const EXIT_MARKS: Record<ExitReason, string> = {
  stop: 'Stop',
  target: 'Objetivo',
  manual: 'Cierre',
  end: 'Fin',
}

/* ── the order ticket ── */

export const SETUP_IDS = [
  'sin-plan',
  'tendencia',
  'ruptura',
  'regreso',
  'patron',
] as const

export const SETUP_OPTIONS: ChoiceOption<SetupId>[] = [
  { value: 'sin-plan', label: 'Sin plan' },
  { value: 'tendencia', label: 'Tendencia' },
  { value: 'ruptura', label: 'Ruptura' },
  { value: 'regreso', label: 'Regreso a la media' },
  { value: 'patron', label: 'Patrón de velas' },
]

export const SIDE_OPTIONS: ChoiceOption<Side>[] = [
  { value: 'long', label: 'Comprar' },
  { value: 'short', label: 'Vender en corto' },
]

export const SIDE_LABELS: Record<Side, string> = {
  long: 'Compra',
  short: 'Corto',
}

export const SUBMIT_LABELS: Record<Side, string> = {
  long: 'Comprar en la próxima apertura',
  short: 'Vender en corto en la próxima apertura',
}

export const RISK_RANGE = { min: 0.25, max: 5, step: 0.25 }
export const STOP_RANGE = { min: 0.2, max: 10, step: 0.1 }
export const TARGET_RANGE = { min: 0, max: 5, step: 0.5 }

export const TICKET_FIELDS: SliderDefinition<TicketFieldId>[] = [
  {
    id: 'riskPct',
    label: 'Riesgo por operación',
    ...RISK_RANGE,
    initial: 1,
    format: 'decimal',
  },
  {
    id: 'stopDistance',
    label: 'Distancia del stop al último cierre',
    ...STOP_RANGE,
    initial: 2,
    format: 'price',
  },
  {
    id: 'targetR',
    label: 'Objetivo, en múltiplos del riesgo',
    ...TARGET_RANGE,
    initial: 2,
    format: 'decimal',
  },
]

/** Candles a "swing" stop looks back over, and how far beyond them it sits. */
export const SWING_BARS = 10
export const SWING_BUFFER = 0.1
/** Each press of the stop buttons on an open position, in price units. */
export const STOP_STEP = 0.25

/* ── stored state ── */

export const STORAGE_VERSION = 1
export const STORAGE_KEY_SESSION = 'plata-con-cabeza:simulador:sesion'
export const STORAGE_KEY_JOURNAL = 'plata-con-cabeza:simulador:bitacora'
export const STORAGE_KEY_TICKET = 'plata-con-cabeza:simulador:orden'
export const STORAGE_KEY_MISSIONS = 'plata-con-cabeza:simulador:misiones'

/** What the server renders and what a first visit starts from. */
export const INITIAL_SESSION: Session = {
  version: STORAGE_VERSION,
  number: 1,
  mode: 'alcista',
  market: 'alcista',
  seed: DEFAULT_SEED,
  cursor: WARMUP - 1,
  startBalance: START_BALANCE,
  balance: START_BALANCE,
  position: null,
  isFinished: false,
}

export const INITIAL_JOURNAL: Journal = {
  version: STORAGE_VERSION,
  trades: [],
}

export const INITIAL_TICKET: Ticket = {
  side: 'long',
  riskPct: 1,
  stopDistance: 2,
  targetR: 2,
  setup: 'sin-plan',
}

export const INITIAL_MISSIONS: MissionLog = { done: [] }

/* ── the journal ── */

export const REASON_LABELS: Record<ExitReason, string> = {
  stop: 'Stop',
  target: 'Objetivo',
  manual: 'Manual',
  end: 'Fin de sesión',
}

export const GAP_SUFFIX = ' (con hueco)'

export const SETUP_LABELS: Record<SetupId, string> = {
  'sin-plan': 'Sin plan',
  tendencia: 'Tendencia',
  ruptura: 'Ruptura',
  regreso: 'Regreso a la media',
  patron: 'Patrón de velas',
}

export const RESULT_SERIES: ChartSeries[] = [
  { key: 'result', label: 'Resultado acumulado', color: 'signal' },
]

export const JOURNAL_CAPTION =
  'Datos de ejemplo: operaciones hechas en el simulador de arriba, sobre mercados inventados. La bitácora se guarda solo en este navegador y se borra con «Empezar de nuevo».'

export const PLAN_CAPTION = 'Esperanza por plan de entrada'

/** A handful of trades says little; the journal reminds the reader below this. */
export const SMALL_SAMPLE = 20

/* ── the debrief ── */

/** One trade "explains" a losing session from this share of the losses up. */
export const DEBRIEF_LOSS_SHARE = 0.6
/** A loss this many R or worse did not end where the plan said. */
export const DEBRIEF_BROKEN_R = -1.5
/** Risk held this much above the ticket's figure counts as over the plan. */
export const DEBRIEF_OVER_PLAN = 1.25
/** Largest ticket risk at least this many times the smallest: uneven sizing. */
export const DEBRIEF_UNEVEN = 2
/** A stop counts as moved away once the risk grows past this factor. */
export const MOVED_AWAY = 1.001

/* ── missions ── */

export const MISSIONS: Mission[] = [
  {
    id: 'riesgo-fijo',
    title: 'Veinte operaciones seguidas con 1% de riesgo',
    detail:
      'Ni más ni menos en ninguna. Una sola con otro porcentaje devuelve la racha a cero.',
    streak: 20,
  },
  {
    id: 'stop-quieto',
    title: 'Veinte operaciones sin alejar un stop',
    detail:
      'Dejarlo quieto o acercarlo vale. Alejarlo con la operación abierta reinicia la racha.',
    streak: 20,
  },
  {
    id: 'con-tendencia',
    title: 'Diez operaciones seguidas a favor de la tendencia',
    detail:
      'Compras solo con el cierre por encima de la media de 20 velas y cortos solo con el cierre por debajo.',
    streak: 10,
  },
  {
    id: 'un-plan',
    title: 'Diez operaciones seguidas con el mismo plan',
    detail:
      'Una sola clase de entrada, marcada en la orden antes de enviarla. «Sin plan» no cuenta.',
    streak: 10,
  },
  {
    id: 'sorpresa',
    title: 'Una sesión sorpresa completa',
    detail:
      'Cargue «Sorpresa» y llegue a la vela 160 sin cambiar de mercado. Antes de la última vela, anote qué clase de mercado cree que es: el resumen final dice cuál era.',
    streak: null,
  },
]

export const MISSION_MANUAL =
  'La bitácora no puede medir esta. Márquela usted al terminar.'

/* ── what the simulator cannot imitate ── */

export const LIMIT_COLUMNS: CompareColumn[] = [
  { id: 'simulador', label: 'En este simulador' },
  { id: 'mercado', label: 'En un mercado real' },
]

export const LIMIT_ROWS: CompareRow[] = [
  {
    id: 'ejecucion',
    label: 'Ejecución',
    cells: {
      simulador:
        'Las órdenes se llenan completas y a un solo precio. El deslizamiento es fijo: US$0,03 por acción en entradas, stops y cierres a mercado.',
      mercado:
        'Una orden puede llenarse por partes o a varios precios, y la distancia entre el precio de compra y el de venta se abre cuando el precio corre.',
    },
  },
  {
    id: 'huecos',
    label: 'Huecos',
    cells: {
      simulador:
        'Casi todas las velas abren a 0,10 o menos del cierre anterior. Los pocos saltos grandes son parte del diseño del mercado que los trae.',
      mercado:
        'Aparecen después de noticias, fines de semana y feriados, sin aviso y de cualquier tamaño.',
    },
  },
  {
    id: 'miedo',
    label: 'Miedo a perder',
    cells: {
      simulador: 'Perder US$100 ficticios no cuesta nada.',
      mercado:
        'Cada pérdida sale de plata propia, y ese peso empuja a cerrar antes de tiempo, a saltarse entradas o a mover el stop.',
    },
  },
  {
    id: 'tiempo',
    label: 'Tiempo',
    cells: {
      simulador: 'Una vela llega con un clic y una sesión entera dura minutos.',
      mercado:
        'En un gráfico diario cada vela tarda un día, y la entrada que pide la regla puede tardar semanas en aparecer.',
    },
  },
  {
    id: 'datos',
    label: 'El mercado',
    cells: {
      simulador:
        'Cinco mercados dibujados, cada uno para practicar una situación.',
      mercado:
        'Nadie avisa qué clase de mercado es, y puede cambiar de carácter a mitad de una operación.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Una sola clase de entrada, una regla escrita antes de cada orden y un riesgo fijo dejan resultados que se pueden comparar entre sí.',
  'Usted decide con la vela cerrada y la orden entra en la apertura siguiente, con comisión y deslizamiento en contra.',
  'El tamaño sale de dividir el riesgo permitido entre la distancia al stop. Si la apertura salta el stop, la pérdida pasa de 1R.',
  'La bitácora se lee en R y por grupos de veinte operaciones o más. Con menos, una racha se confunde con un método.',
  'El simulador entrena el procedimiento con datos inventados y sin miedo a perder. Sus resultados no anticipan los de una cuenta con plata.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'apertura-siguiente',
    prompt:
      'Con la vela 57 cerrada en 104,20, usted envía una compra a mercado en el simulador. ¿A qué precio entra?',
    options: [
      { id: 'a', text: 'A 104,20, el cierre que tenía a la vista.' },
      {
        id: 'b',
        text: 'A la apertura de la vela 58, más el deslizamiento.',
      },
      { id: 'c', text: 'Al mínimo de la vela 58.' },
      { id: 'd', text: 'Al promedio de la vela 57.' },
    ],
    answer: 'b',
    explanation:
      'Usted decide con la vela 57 cerrada, y la orden se ejecuta en la primera negociación posterior: la apertura de la vela 58. Entre ese cierre y esa apertura puede haber diferencia, y en el simulador el deslizamiento siempre juega en contra.',
  },
  {
    id: 'tamano',
    prompt:
      'Cuenta de US$10 000, riesgo de 1% por operación, compra prevista en 50,00 y stop en 48,00. ¿Cuántas acciones corresponden?',
    options: [
      { id: 'a', text: '20 acciones.' },
      { id: 'b', text: '100 acciones.' },
      { id: 'c', text: '50 acciones.' },
      { id: 'd', text: '200 acciones.' },
    ],
    answer: 'c',
    explanation:
      'El 1% de US$10 000 son US$100. Cada acción arriesga US$2, la distancia entre la entrada y el stop. US$100 entre US$2 da 50 acciones, que valen US$2 500: el riesgo es mucho menor que el valor de la posición.',
  },
  {
    id: 'hueco',
    prompt:
      'Tiene una compra con stop en 98,00 y la vela siguiente abre en 95,00. ¿Qué pasa con el stop?',
    options: [
      { id: 'a', text: 'Se ejecuta en 98,00, el precio que usted fijó.' },
      { id: 'b', text: 'Queda cancelado porque el precio lo saltó.' },
      { id: 'c', text: 'Espera a que el precio regrese a 98,00.' },
      {
        id: 'd',
        text: 'Se ejecuta cerca de 95,00, el primer precio disponible.',
      },
    ],
    answer: 'd',
    explanation:
      'Un stop pasa a ser una orden a mercado cuando el precio lo alcanza. Si la apertura lo salta, nadie negoció en 98,00 y la orden se llena al primer precio que haya. Esa operación pierde más que el 1R previsto.',
  },
  {
    id: 'muestra',
    prompt:
      'Su bitácora tiene seis operaciones y una esperanza de +0,8R por operación. ¿Qué lectura sostienen esos datos?',
    options: [
      { id: 'a', text: 'El método funciona y admite más riesgo.' },
      {
        id: 'b',
        text: 'Son muy pocas operaciones para separar el método de la suerte.',
      },
      { id: 'c', text: 'Con más operaciones, el promedio seguirá en +0,8R.' },
      { id: 'd', text: 'El simulador está mal calibrado.' },
    ],
    answer: 'b',
    explanation:
      'Con seis resultados, una sola operación grande mueve todo el promedio. La esperanza empieza a decir algo cuando resume varias decenas de operaciones hechas con la misma regla.',
  },
  {
    id: 'limites',
    prompt:
      'Después de cuarenta operaciones ordenadas en el simulador, ¿qué quedó demostrado?',
    options: [
      {
        id: 'a',
        text: 'Que usted puede seguir un plan de entradas, stops y tamaño con datos inventados y sin plata en juego.',
      },
      {
        id: 'b',
        text: 'Que el mismo plan dará un resultado parecido con plata.',
      },
      {
        id: 'c',
        text: 'Que los mercados reales se comportan como los cinco del simulador.',
      },
      { id: 'd', text: 'Que ya no hace falta llevar bitácora.' },
    ],
    answer: 'a',
    explanation:
      'El simulador entrena el procedimiento. No reproduce las ejecuciones de un mercado real ni el miedo a perder plata propia, y sus cinco mercados fueron dibujados para practicar. Un saldo en dólares de mentira no anticipa ninguno con plata.',
  },
]

/** The lesson states no real-world figure, so it cites nothing. */
export const SOURCES: Record<string, Source> = {}

export const TERMS = {
  OPERAR_EN_PAPEL: {
    id: 'operar-en-papel',
    term: 'Operar en papel',
    definition:
      'Practicar compras y ventas con plata ficticia para ensayar un método sin arriesgar nada. En inglés, paper trading.',
  },
  BITACORA: {
    id: 'bitacora-de-operaciones',
    term: 'Bitácora de operaciones',
    definition:
      'Registro de cada operación cerrada: por qué se abrió, dónde entró y salió, cuánto arriesgaba y cuánto dejó.',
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
  ORDEN_A_MERCADO: {
    id: 'orden-a-mercado',
    term: 'Orden a mercado',
    definition:
      'Orden de comprar o vender de inmediato al mejor precio disponible. En inglés, market order.',
  },
  TAMANO: {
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
  ESPERANZA: {
    id: 'esperanza-matematica',
    term: 'Esperanza matemática',
    definition:
      'Resultado promedio de una operación: aciertos por ganancia promedio, menos fallos por pérdida promedio, menos costos. En inglés, expectancy.',
  },
} satisfies Record<string, GlossaryTerm>
