import {
  RISK_RANGE,
  STOP_RANGE,
  TARGET_RANGE,
} from '@/app/(es)/simulador/constants'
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
import type { ChoiceOption, SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'simulador'

export const SECTIONS: LessonSectionLink[] = [
  { id: 'metodo', title: 'One rule at a time, written before you enter' },
  {
    id: 'simulador',
    title: 'You decide on the closed candle and enter on the next one',
  },
  { id: 'bitacora', title: 'Read the journal in R, twenty trades at a time' },
  { id: 'limites', title: 'What play money cannot teach' },
  { id: 'misiones', title: 'Five missions, one rule each' },
  { id: 'repaso', title: 'Review' },
]

/* ── markets ── */

export const TREND_LABEL = '20-candle average'

/** Name and end-of-session reveal; the legs stay in the Spanish route. */
export const MARKETS: Record<MarketId, Pick<Market, 'name' | 'reveal'>> = {
  alcista: {
    name: 'Uptrend',
    reveal:
      'It rose in stages, with short pullbacks between one and the next. Buying with the trend offered several entries; short sales and hurried exits left money behind along the way.',
  },
  bajista: {
    name: 'Downtrend',
    reveal:
      'It fell in stages, with bounces that never got past the previous high. Buying each bounce was expensive; short sales with the fall had room to run, and staying out cost nothing.',
  },
  lateral: {
    name: 'Sideways range',
    reveal:
      'It swung between a floor and a ceiling without breaking either. Entries near the edges with a tight stop had room to run; whoever chased each push bought high and sold low.',
  },
  'ruptura-fallida': {
    name: 'Failed breakout',
    reveal:
      'It spent half the session inside a range, rose above the ceiling for a few candles and turned back to fall out the other side. A breakout buy only survived with a stop close to the broken level.',
  },
  'caida-con-hueco': {
    name: 'Gap down',
    reveal:
      'It rose calmly for more than half the session, and then one candle opened far below the previous close. Every open buy with its stop inside that jump went out at the open, below its stop.',
  },
}

export const SURPRISE_LABEL = 'Surprise market'

export const MARKET_OPTIONS: ChoiceOption<MarketMode>[] = [
  { value: 'sorpresa', label: 'Surprise' },
  { value: 'alcista', label: 'Uptrend' },
  { value: 'bajista', label: 'Downtrend' },
  { value: 'lateral', label: 'Sideways' },
  { value: 'ruptura-fallida', label: 'Failed breakout' },
  { value: 'caida-con-hueco', label: 'Gap down' },
]

export const LOAD_HINT = 'Close the open position before you change markets.'

/* ── the chart ── */

export const VIEW_OPTIONS: ChoiceOption<ViewId>[] = [
  { value: '40', label: '40 candles' },
  { value: '80', label: '80 candles' },
  { value: 'todas', label: 'All' },
]

export const ENTRY_MARKS: Record<Side, string> = {
  long: 'Buy',
  short: 'Short',
}

export const EXIT_MARKS: Record<ExitReason, string> = {
  stop: 'Stop',
  target: 'Target',
  manual: 'Close',
  end: 'End',
}

/* ── the order ticket ── */

export const SETUP_OPTIONS: ChoiceOption<SetupId>[] = [
  { value: 'sin-plan', label: 'No plan' },
  { value: 'tendencia', label: 'Trend' },
  { value: 'ruptura', label: 'Breakout' },
  { value: 'regreso', label: 'Mean reversion' },
  { value: 'patron', label: 'Candlestick pattern' },
]

export const SIDE_OPTIONS: ChoiceOption<Side>[] = [
  { value: 'long', label: 'Buy' },
  { value: 'short', label: 'Sell short' },
]

export const SIDE_LABELS: Record<Side, string> = {
  long: 'Long',
  short: 'Short',
}

export const SUBMIT_LABELS: Record<Side, string> = {
  long: 'Buy at the next open',
  short: 'Sell short at the next open',
}

export const TICKET_FIELDS: SliderDefinition<TicketFieldId>[] = [
  {
    id: 'riskPct',
    label: 'Risk per trade',
    ...RISK_RANGE,
    initial: 1,
    format: 'decimal',
  },
  {
    id: 'stopDistance',
    label: 'Stop distance from the last close',
    ...STOP_RANGE,
    initial: 2,
    format: 'price',
  },
  {
    id: 'targetR',
    label: 'Target, in multiples of the risk',
    ...TARGET_RANGE,
    initial: 2,
    format: 'decimal',
  },
]

/* ── the journal ── */

export const REASON_LABELS: Record<ExitReason, string> = {
  stop: 'Stop',
  target: 'Target',
  manual: 'Manual',
  end: 'End of session',
}

export const GAP_SUFFIX = ' (gap)'

export const SETUP_LABELS: Record<SetupId, string> = {
  'sin-plan': 'No plan',
  tendencia: 'Trend',
  ruptura: 'Breakout',
  regreso: 'Mean reversion',
  patron: 'Candlestick pattern',
}

export const RESULT_SERIES: ChartSeries[] = [
  { key: 'result', label: 'Cumulative result', color: 'signal' },
]

export const JOURNAL_CAPTION =
  'Example data: trades made in the simulator above, on made-up markets. The journal is saved only in this browser and is erased by “Start over”.'

export const PLAN_CAPTION = 'Expectancy by entry plan'

/* ── missions ── */

export const MISSIONS: Mission[] = [
  {
    id: 'riesgo-fijo',
    title: 'Twenty trades in a row at 1% risk',
    detail:
      'No more and no less on any of them. A single trade at another percentage sends the streak back to zero.',
    streak: 20,
  },
  {
    id: 'stop-quieto',
    title: 'Twenty trades without moving a stop away',
    detail:
      'Leaving it where it is or moving it closer is fine. Moving it away while the trade is open resets the streak.',
    streak: 20,
  },
  {
    id: 'con-tendencia',
    title: 'Ten trades in a row with the trend',
    detail:
      'Buys only with the close above the 20-candle average, and short sales only with the close below it.',
    streak: 10,
  },
  {
    id: 'un-plan',
    title: 'Ten trades in a row with the same plan',
    detail:
      'A single kind of entry, marked on the order before you send it. “No plan” does not count.',
    streak: 10,
  },
  {
    id: 'sorpresa',
    title: 'One full surprise session',
    detail:
      'Load “Surprise” and reach candle 160 without changing markets. Before the last candle, write down what kind of market you think it is: the final summary says which one it was.',
    streak: null,
  },
]

export const MISSION_MANUAL =
  'The journal cannot measure this one. Tick it yourself when you finish.'

/* ── what the simulator cannot imitate ── */

export const LIMIT_COLUMNS: CompareColumn[] = [
  { id: 'simulador', label: 'In this simulator' },
  { id: 'mercado', label: 'In a real market' },
]

export const LIMIT_ROWS: CompareRow[] = [
  {
    id: 'ejecucion',
    label: 'Execution',
    cells: {
      simulador:
        'Orders fill in full and at a single price. Slippage is fixed: $0.03 per share on entries, stops and market closes.',
      mercado:
        'An order can fill in parts or at several prices, and the distance between the buying price and the selling price widens when the price runs.',
    },
  },
  {
    id: 'huecos',
    label: 'Gaps',
    cells: {
      simulador:
        'Almost every candle opens 0.10 or less from the previous close. The few big jumps are part of the design of the market that has them.',
      mercado:
        'They appear after news, weekends and holidays, without warning and at any size.',
    },
  },
  {
    id: 'miedo',
    label: 'Fear of losing',
    cells: {
      simulador: 'Losing $100 of play money costs nothing.',
      mercado:
        'Every loss comes out of your own money, and that weight pushes you to close too early, skip entries or move the stop.',
    },
  },
  {
    id: 'tiempo',
    label: 'Time',
    cells: {
      simulador:
        'A candle arrives with one click and a whole session takes minutes.',
      mercado:
        'On a daily chart each candle takes a day, and the entry the rule asks for can take weeks to show up.',
    },
  },
  {
    id: 'datos',
    label: 'The market',
    cells: {
      simulador: 'Five drawn markets, each one for practising one situation.',
      mercado:
        'Nobody tells you what kind of market it is, and it can change character in the middle of a trade.',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'A single kind of entry, a rule written before each order and a fixed risk leave results you can compare with one another.',
  'You decide on the closed candle and the order goes in at the next open, with commission and slippage against you.',
  'The size comes from dividing the allowed risk by the distance to the stop. If the open jumps past the stop, the loss goes beyond 1R.',
  'Read the journal in R and in groups of twenty trades or more. With fewer, a streak gets mistaken for a method.',
  'The simulator trains the procedure with made-up data and no fear of losing. Its results do not predict those of an account with real money.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'apertura-siguiente',
    prompt:
      'With candle 57 closed at 104.20, you send a market buy order in the simulator. At what price do you get in?',
    options: [
      { id: 'a', text: 'At 104.20, the close you had in front of you.' },
      {
        id: 'b',
        text: 'At the open of candle 58, plus slippage.',
      },
      { id: 'c', text: 'At the low of candle 58.' },
      { id: 'd', text: 'At the average of candle 57.' },
    ],
    answer: 'b',
    explanation:
      'You decide with candle 57 closed, and the order executes at the first trade after it: the open of candle 58. That close and that open can differ, and in the simulator slippage always works against you.',
  },
  {
    id: 'tamano',
    prompt:
      'A $10,000 account, 1% risk per trade, a planned buy at 50.00 and a stop at 48.00. How many shares does that come to?',
    options: [
      { id: 'a', text: '20 shares.' },
      { id: 'b', text: '100 shares.' },
      { id: 'c', text: '50 shares.' },
      { id: 'd', text: '200 shares.' },
    ],
    answer: 'c',
    explanation:
      '1% of $10,000 is $100. Each share risks $2, the distance between the entry and the stop. $100 divided by $2 gives 50 shares, worth $2,500: the risk is much smaller than the value of the position.',
  },
  {
    id: 'hueco',
    prompt:
      'You hold a buy with a stop at 98.00, and the next candle opens at 95.00. What happens to the stop?',
    options: [
      { id: 'a', text: 'It executes at 98.00, the price you set.' },
      { id: 'b', text: 'It is cancelled because the price jumped over it.' },
      { id: 'c', text: 'It waits for the price to come back to 98.00.' },
      {
        id: 'd',
        text: 'It executes near 95.00, the first price available.',
      },
    ],
    answer: 'd',
    explanation:
      'A stop becomes a market order when the price reaches it. If the open jumps past it, nobody traded at 98.00 and the order fills at the first price there is. That trade loses more than the planned 1R.',
  },
  {
    id: 'muestra',
    prompt:
      'Your journal has six trades and an expectancy of +0.8R per trade. What reading do those data support?',
    options: [
      { id: 'a', text: 'The method works and can take more risk.' },
      {
        id: 'b',
        text: 'There are far too few trades to tell the method apart from luck.',
      },
      { id: 'c', text: 'With more trades, the average will stay at +0.8R.' },
      { id: 'd', text: 'The simulator is badly calibrated.' },
    ],
    answer: 'b',
    explanation:
      'With six results, a single big trade moves the whole average. Expectancy starts to say something when it sums up several dozen trades made with the same rule.',
  },
  {
    id: 'limites',
    prompt: 'After forty orderly trades in the simulator, what has been shown?',
    options: [
      {
        id: 'a',
        text: 'That you can follow a plan for entries, stops and size with made-up data and no money at stake.',
      },
      {
        id: 'b',
        text: 'That the same plan will give a similar result with real money.',
      },
      {
        id: 'c',
        text: 'That real markets behave like the five in the simulator.',
      },
      { id: 'd', text: 'That you no longer need to keep a journal.' },
    ],
    answer: 'a',
    explanation:
      'The simulator trains the procedure. It does not reproduce the executions of a real market or the fear of losing your own money, and its five markets were drawn for practice. A balance in play dollars predicts nothing about one with real money.',
  },
]

/** The lesson states no real-world figure, so it cites nothing. */
export const SOURCES: Record<string, Source> = {}

export const TERMS = {
  OPERAR_EN_PAPEL: SHARED_TERMS_EN.OPERAR_EN_PAPEL,
  BITACORA: SHARED_TERMS_EN.BITACORA_DE_OPERACIONES,
  DESLIZAMIENTO: SHARED_TERMS_EN.DESLIZAMIENTO,
  HUECO: SHARED_TERMS_EN.HUECO_DE_PRECIO,
  ORDEN_A_MERCADO: SHARED_TERMS_EN.ORDEN_A_MERCADO,
  TAMANO: SHARED_TERMS_EN.TAMANO_DE_POSICION,
  ORDEN_STOP: SHARED_TERMS_EN.ORDEN_STOP,
  ESPERANZA: SHARED_TERMS_EN.ESPERANZA_MATEMATICA,
} satisfies Record<string, GlossaryTerm>
