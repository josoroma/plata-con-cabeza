import type {
  AnatomyPart,
  BacktestCase,
  ExpectancyFieldId,
  FrequencyFieldId,
  MarkerKeyItem,
  OrderFieldId,
  OrderType,
  PlanFieldDefinition,
  RegimeId,
  RegimeOption,
  StrategyId,
  StrategyOption,
  StyleFrequency,
  Trap,
} from '@/app/(es)/estrategias/types'
import type { ChartSeries } from '@/lib/charts/types'
import type { SliderDefinition } from '@/lib/controls/types'
import type {
  CompareColumn,
  CompareRow,
  LessonSectionLink,
} from '@/lib/course/types'
import { SHARED_TERMS_EN } from '@/lib/glossary/constants'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import { SHARED_SOURCES_EN } from '@/lib/sources/constants'
import type { Source } from '@/lib/sources/types'

export const SLUG = 'estrategias'

export const SECTIONS: LessonSectionLink[] = [
  {
    id: 'estilos',
    title: 'The holding period decides the time, the capital and the cost',
  },
  {
    id: 'reglas',
    title: 'A strategy is a set of rules someone else could follow',
  },
  {
    id: 'familias',
    title: 'Every rule has a market where it works and one where it loses',
  },
  {
    id: 'ordenes',
    title: 'The order type decides whether you get in and at what price',
  },
  { id: 'esperanza', title: 'The win rate, on its own, says nothing' },
  { id: 'pruebas', title: 'An honest test looks for where the rule fails' },
  { id: 'evidencia', title: 'Most short-term traders lose money' },
  { id: 'repaso', title: 'Review' },
]

/* ── styles ── */

export const STYLE_COLUMNS: CompareColumn[] = [
  { id: 'scalping', label: 'Scalping' },
  { id: 'intradia', label: 'Day trading' },
  { id: 'swing', label: 'Swing' },
  { id: 'posicion', label: 'Position' },
]

export const STYLE_ROWS: CompareRow[] = [
  {
    id: 'duracion',
    label: 'Each trade lasts',
    cells: {
      scalping: 'Seconds or minutes',
      intradia: 'Minutes or hours; closes before the session ends',
      swing: 'From two days to a few weeks',
      posicion: 'From weeks to months',
    },
  },
  {
    id: 'grafico',
    label: 'Working chart',
    cells: {
      scalping: '1-minute candles or shorter',
      intradia: '5- to 60-minute candles',
      swing: '4-hour or daily candles',
      posicion: 'Daily or weekly candles',
    },
  },
  {
    id: 'tiempo',
    label: 'Time it demands',
    cells: {
      scalping: 'Constant attention during the session',
      intradia: 'Several hours in a row, during market hours',
      swing: 'A daily check, with the market closed',
      posicion: 'A weekly check',
    },
  },
  {
    id: 'costos',
    label: 'Weight of costs',
    cells: {
      scalping: 'The highest: many trades, each with little expected profit',
      intradia: 'High',
      swing: 'Moderate',
      posicion: 'Low: few trades a year',
    },
  },
  {
    id: 'noche',
    label: 'Overnight risk',
    cells: {
      scalping: 'None: it leaves no positions open',
      intradia: 'None: it closes everything before the end of the session',
      swing: 'Gaps between one close and the next open',
      posicion: 'Gaps, and news that piles up over weeks',
    },
  },
  {
    id: 'capital',
    label: 'Capital',
    cells: {
      scalping: 'Minimum commissions per order weigh more on small accounts',
      intradia: 'Minimum commissions also weigh, to a lesser degree',
      swing: 'A wider stop: with the same risk, you buy fewer shares',
      posicion: 'The widest stop of the four and the smallest position',
    },
  },
]

/** Round trips per month used to compare the four styles. Illustrative. */
export const STYLE_FREQUENCIES: StyleFrequency[] = [
  { id: 'posicion', label: 'Position', trades: 1 },
  { id: 'swing', label: 'Swing', trades: 6 },
  { id: 'intradia', label: 'Day trading', trades: 40 },
  { id: 'scalping', label: 'Scalping', trades: 200 },
]

export const FREQUENCY_FIELDS: SliderDefinition<FrequencyFieldId>[] = [
  {
    id: 'trades',
    label: 'Trades per month',
    min: 1,
    max: 300,
    step: 1,
    initial: 20,
    format: 'number',
  },
  {
    id: 'commission',
    label: 'Commission per order',
    min: 0,
    max: 5,
    step: 0.05,
    initial: 1,
    format: 'dollars-cents',
  },
  {
    id: 'spread',
    label: 'Spread and slippage per trade (assumption)',
    min: 0,
    max: 0.005,
    step: 0.0001,
    initial: 0.0005,
    format: 'percent-fine',
  },
  {
    id: 'account',
    label: 'Account size',
    min: 500,
    max: 50_000,
    step: 500,
    initial: 5_000,
    format: 'dollars',
  },
  {
    id: 'position',
    label: 'Share of the account in each trade',
    min: 0.1,
    max: 1,
    step: 0.05,
    initial: 0.5,
    format: 'percent',
  },
]

export const READER_BAR_LABEL = 'Your setting'

export const FREQUENCY_SERIES: ChartSeries[] = [
  {
    key: 'hurdle',
    label: 'Yearly cost as a share of the account',
    color: 'signal',
  },
]

/* ── the six parts on a chart ── */

export const ANATOMY_PARTS: AnatomyPart[] = [
  {
    id: 'mercado',
    label: 'Market and timeframe',
    rule: 'A US stock, on daily candles.',
  },
  {
    id: 'setup',
    label: 'Setup',
    rule: 'The price set a high above its 10-session average and has been pulling back for at least three sessions.',
  },
  {
    id: 'disparador',
    label: 'Trigger and entry',
    rule: 'A candle closes above the previous candle’s high. Buy at market at the next open.',
  },
  {
    id: 'stop',
    label: 'Stop',
    rule: 'Ten cents below the low of the pullback.',
  },
  {
    id: 'salida',
    label: 'Exit',
    rule: 'Sell at the target, at twice the stop distance, or at the stop if it comes first.',
  },
  {
    id: 'tamano',
    label: 'Size',
    rule: 'The number of shares that makes hitting the stop cost 1% of the account.',
  },
]

export const ANATOMY_COLUMNS: CompareColumn[] = [
  { id: 'regla', label: 'Written rule' },
  { id: 'ejemplo', label: 'On the chart' },
]

/* ── strategy versus market ── */

export const STRATEGIES: StrategyOption[] = [
  {
    value: 'tendencia',
    label: 'Follow the trend',
    rule: 'Buy when the 8-session average is above the 21-session one. Sell when the 8-session average falls below it.',
  },
  {
    value: 'ruptura',
    label: 'Breakout',
    rule: 'Buy when a close tops the high of the previous 15 sessions. Sell when a close ends below the low of the previous 8.',
  },
  {
    value: 'reversion',
    label: 'Mean reversion',
    rule: 'Buy when a close ends 3% below the 20-session average. Sell when it returns to the average, or if a close ends 4% below the entry.',
  },
]

export const REGIMES: RegimeOption[] = [
  {
    value: 'tendencia',
    label: 'Trend',
    description: 'A long rise with short pullbacks and, after it, a fall.',
  },
  {
    value: 'rango',
    label: 'Range',
    description:
      'The price goes back and forth between 96 and 104 without breaking out.',
  },
  {
    value: 'volatil',
    label: 'Volatile',
    description:
      'Quiet pauses and, all of a sudden, wide and fast moves, with jumps from one session to the next.',
  },
]

/** How the chart description names each kind of market. */
export const REGIME_NOUNS: Record<RegimeId, string> = {
  tendencia: 'a trending market',
  rango: 'a market stuck in a range',
  volatil: 'a volatile market',
}

/**
 * Why each rule did what it did in each market. The counts in these sentences
 * come from the runs, and the Spanish route's utils.test.ts checks them.
 */
export const STRATEGY_READINGS: Record<StrategyId, Record<RegimeId, string>> = {
  tendencia: {
    tendencia:
      'The rule buys with the rise already under way and sits through the pullbacks without getting out. At the end it gives back part of what it made, because the sell signal appears once the fall has already started.',
    rango:
      'In a range the signal comes late twice: it buys near the ceiling, when the rise is already over, and sells near the floor. It loses on every trade.',
    volatil:
      'The moves are fast and the averages are slow. The buy comes with much of the push already done, and the sell after the turn. One good trade is not enough to pay for the other two.',
  },
  ruptura: {
    tendencia:
      'Each new high within the rise is an entry, and three of the four keep rising. The last one appears at the top and fails: the rule cannot tell in advance the breakout that keeps going from the one that falls back.',
    rango:
      'The price tops the recent high just as it reaches the ceiling of the range, and from there it comes back. These are false signals: the rule buys high, sells low and loses all four times.',
    volatil:
      'After each pause the price breaks out hard and the rule gets in early. Of the three rules, it is the one that comes out of this market best, and even so it makes little: the turns are abrupt and the sell waits for a close below the 8-session low.',
  },
  reversion: {
    tendencia:
      'While the price rises, the rule never buys. When the trend turns, every drop looks like a bargain: it buys, the price keeps falling and the trade loses. That happens on all three buys.',
    rango:
      'The price moves away from the average and comes back, which is exactly what the rule assumes: it wins all four times it buys. That win rate lasts as long as the range does.',
    volatil:
      'The drops are deeper and faster than in the range. The rule catches two rebounds, but on three other buys the price keeps falling and the stop takes it out at a loss. Those three losses weigh more than the two wins.',
  },
}

export const STRATEGY_CAPTION =
  'Example data: three synthetic series, one for each kind of market. The rules read the signal at the close and trade at the next open. Results before commissions and spread.'

export const STRATEGY_MARKER_KEY: MarkerKeyItem[] = [
  { id: 'compra', label: 'Up arrow: buy', swatch: 'bg-signal' },
  {
    id: 'gano',
    label: 'Green down arrow: sale at a profit',
    swatch: 'bg-bull',
  },
  {
    id: 'perdio',
    label: 'Red down arrow: sale at a loss',
    swatch: 'bg-bear',
  },
]

/* ── orders ── */

export const ORDER_TYPES: OrderType[] = [
  {
    value: 'mercado',
    label: 'Market',
    summary: 'Buy now, at whatever price there is.',
    fields: [],
    tape: 'entrada',
  },
  {
    value: 'limite',
    label: 'Limit',
    summary: 'Buy only if the price drops to the limit or lower.',
    fields: ['limite'],
    tape: 'entrada',
  },
  {
    value: 'stop',
    label: 'Stop',
    summary:
      'Buy at market as soon as the price rises to the stop, to get into a breakout.',
    fields: ['stop'],
    tape: 'entrada',
  },
  {
    value: 'stop-limite',
    label: 'Stop-limit',
    summary:
      'When the price rises to the stop, place a limit order 0.20 higher.',
    fields: ['stopLimite'],
    tape: 'entrada',
  },
  {
    value: 'bracket',
    label: 'Bracket',
    summary:
      'Buy at market and leave two exits in place: a stop loss and a target. Whichever fills first cancels the other.',
    fields: ['bracketStop', 'bracketTarget'],
    tape: 'bracket',
  },
]

export const ORDER_FIELDS: SliderDefinition<OrderFieldId>[] = [
  {
    id: 'limite',
    label: 'Limit price',
    min: 98,
    max: 100,
    step: 0.1,
    initial: 99,
    format: 'price',
  },
  {
    id: 'stop',
    label: 'Stop price',
    min: 100.5,
    max: 103.5,
    step: 0.1,
    initial: 101.5,
    format: 'price',
  },
  {
    id: 'stopLimite',
    label: 'Stop price',
    min: 100.5,
    max: 103.5,
    step: 0.1,
    initial: 101.5,
    format: 'price',
  },
  {
    id: 'bracketStop',
    label: 'Stop loss',
    min: 96.5,
    max: 99.5,
    step: 0.1,
    initial: 98,
    format: 'price',
  },
  {
    id: 'bracketTarget',
    label: 'Target',
    min: 101,
    max: 105,
    step: 0.1,
    initial: 104,
    format: 'price',
  },
]

/* ── expectancy ── */

export const EXPECTANCY_FIELDS: SliderDefinition<ExpectancyFieldId>[] = [
  {
    id: 'winRate',
    label: 'Win rate',
    min: 0.2,
    max: 0.8,
    step: 0.01,
    initial: 0.4,
    format: 'percent',
  },
  {
    id: 'avgWin',
    label: 'Average win (R)',
    min: 0.5,
    max: 4,
    step: 0.1,
    initial: 2,
    format: 'decimal',
  },
  {
    id: 'avgLoss',
    label: 'Average loss (R)',
    min: 0.5,
    max: 3,
    step: 0.1,
    initial: 1,
    format: 'decimal',
  },
  {
    id: 'cost',
    label: 'Cost per trade (R)',
    min: 0,
    max: 0.5,
    step: 0.01,
    initial: 0.1,
    format: 'decimal',
  },
  {
    id: 'trades',
    label: 'Number of trades',
    min: 20,
    max: 300,
    step: 10,
    initial: 200,
    format: 'number',
  },
]

/* ── backtest traps ── */

export const TRAPS: Trap[] = [
  { id: 'muestra', name: 'Small sample' },
  { id: 'sobreajuste', name: 'Overfitting' },
  { id: 'anticipacion', name: 'Look-ahead bias' },
  { id: 'supervivencia', name: 'Survivorship bias' },
]

/** Invented claims, written the way such results are usually advertised. */
export const BACKTEST_CASES: BacktestCase[] = [
  {
    id: 'nueve-operaciones',
    claim:
      '“My system got 8 of 9 trades right over the last two months: an 89% win rate.”',
    trap: 'muestra',
    explanation:
      'Nine trades cannot tell a good rule from a lucky streak. On top of that, they all come from the same stretch of the market.',
  },
  {
    id: 'mejor-combinacion',
    claim:
      '“We tested 400 moving-average combinations over the last three years. The best one, 13 and 48, made 62%.”',
    trap: 'sobreajuste',
    explanation:
      'Among 400 attempts there is always one that fits the past. The figure that matters is that combination’s result on data that played no part in the search, and it is missing.',
  },
  {
    id: 'minimo-de-la-semana',
    claim:
      '“The rule buys on the day the stock sets its low for the week and sells on Friday.”',
    trap: 'anticipacion',
    explanation:
      'Which day was the low of the week is only known once the week is over. Live, that order cannot be placed.',
  },
  {
    id: 'indice-de-hoy',
    claim:
      '“Tested since 2005 on the 500 stocks that make up the index today.”',
    trap: 'supervivencia',
    explanation:
      'Today’s list leaves out the companies that went bankrupt or left the index along the way. A rule that buys dips looks much better if no dip ended at zero.',
  },
  {
    id: 'cierre-del-dia',
    claim:
      '“The signal is calculated with the day’s close and the test buys at that same close.”',
    trap: 'anticipacion',
    explanation:
      'The close is known once the market has closed. An honest test buys at the next open, at a price that can be very different.',
  },
  {
    id: 'mejores-alumnos',
    claim:
      '“Look at the accounts of five of our students: they all doubled in a year.”',
    trap: 'supervivencia',
    explanation:
      'The other students are missing. Five accounts picked after seeing the results do not describe what happened to the group.',
  },
  {
    id: 'curva-perfecta',
    claim:
      '“We adjusted the stop and the target until the 2022 to 2025 curve had no big drops. We start with real money in January.”',
    trap: 'sobreajuste',
    explanation:
      'The rule was tuned on the same years it is judged on. It needs a stretch set aside from the start, to test it on just once.',
  },
  {
    id: 'tres-semanas',
    claim:
      '“Twelve trades in three weeks, all winners, in a market that rose every day.”',
    trap: 'muestra',
    explanation:
      'They are few trades, all from the same kind of market. They say nothing about what the rule does in a range or in a fall.',
  },
]

/* ── the written plan ── */

export const PLAN_FIELDS: PlanFieldDefinition[] = [
  {
    id: 'mercado',
    label: 'Market and timeframe',
    hint: 'What do you trade, and on which chart do you decide?',
    placeholder: 'An S&P 500 ETF, on daily candles.',
  },
  {
    id: 'setup',
    label: 'Precondition (setup)',
    hint: 'What has to be happening before you look for an entry?',
    placeholder:
      'The price is above its 50-session average and pulling back toward the 20-session one.',
  },
  {
    id: 'entrada',
    label: 'Entry trigger',
    hint: 'What specific event opens the trade, and with which order?',
    placeholder:
      'A candle closes above the previous candle’s high. Buy at market at the next open.',
  },
  {
    id: 'stop',
    label: 'Stop',
    hint: 'At what price is the idea ruled out?',
    placeholder: 'Below the low of the pullback.',
  },
  {
    id: 'salida',
    label: 'Exit',
    hint: 'Where do you take the profit, or what signal closes the trade?',
    placeholder:
      'A target at twice the stop distance, or a close below the 20-session average.',
  },
  {
    id: 'tamano',
    label: 'Size',
    hint: 'How much do you lose if the stop is hit?',
    placeholder:
      'The number of shares that makes hitting the stop cost 1% of the account.',
  },
  {
    id: 'pausa',
    label: 'When you do not trade',
    hint: 'Under what conditions do you stay out?',
    placeholder:
      'Days with an interest-rate announcement or earnings. After two losses in a row. No time to watch the position.',
  },
]

export const PLAN_MISSING = 'Not defined yet.'

/* ── evidence ── */

export const EVIDENCE_COLUMNS: CompareColumn[] = [
  { id: 'producto', label: 'Market and product' },
  { id: 'muestra', label: 'Who was measured' },
  { id: 'resultado', label: 'Result' },
]

/** Each row restates a figure from the source named in the figure caption. */
export const EVIDENCE_ROWS: CompareRow[] = [
  {
    id: 'taiwan',
    label: 'Taiwan',
    cells: {
      producto: 'Stocks, bought and sold the same day',
      muestra: 'Everyone who day traded from 1992 to 2006',
      resultado: 'Fewer than 1% reliably beat the market after commissions',
    },
  },
  {
    id: 'brasil',
    label: 'Brazil',
    cells: {
      producto: 'Stock index futures, the same day',
      muestra:
        'People who started between 2013 and 2015 and kept going for at least 300 sessions',
      resultado: '97% lost money',
    },
  },
  {
    id: 'india-anual',
    label: 'India, one year',
    cells: {
      producto: 'Futures and options on indexes and stocks',
      muestra: '7.86 million people in fiscal year 2025–2026',
      resultado: '87.7% lost money over the year',
    },
  },
  {
    id: 'india-cinco',
    label: 'India, five years',
    cells: {
      producto: 'Futures and options on indexes and stocks',
      muestra:
        'People who traded in all five fiscal years, from 2021–2022 to 2025–2026',
      resultado: '0.5% made money in all five years; 65.6% lost in all five',
    },
  },
  {
    id: 'europa',
    label: 'European Union',
    cells: {
      producto: 'Contracts for difference (CFDs)',
      muestra: 'Retail accounts analysed by the national regulators',
      resultado: 'Between 74% and 89% of accounts usually lost money',
    },
  },
]

/* ── review ── */

export const KEY_POINTS = [
  'Every trade pays commission, spread and slippage. The more trades a year, the more edge you need just to break even.',
  'A strategy is complete when it defines the market and timeframe, setup, trigger, stop, exit and size with rules someone else could follow.',
  'Trend and breakout rules need the price to travel, and they lose in a range. Mean reversion needs a range and loses when a trend starts.',
  'The win rate is not enough to judge a rule. What decides is the expectancy per trade after costs, measured over many trades and on data that was not used to tune it.',
  'In Brazil and India, the great majority of short-term traders lost money, and the share did not improve with years of practice. In Taiwan, fewer than 1% made money reliably.',
]

export const QUIZ: QuizQuestion[] = [
  {
    id: 'esperanza',
    prompt:
      'A strategy is right 70% of the time, gains 0.5R on each win and loses 1.5R on each loss. Leaving costs aside, its expectancy per trade is…',
    options: [
      { id: 'a', text: '+0.35R' },
      { id: 'b', text: '+0.20R' },
      { id: 'c', text: '−0.10R' },
      { id: 'd', text: '0R: it wins as much as it loses' },
    ],
    answer: 'c',
    explanation:
      'The wins add 0.70 × 0.5R = 0.35R and the losses take away 0.30 × 1.5R = 0.45R. That leaves −0.10R per trade before commissions, even though it is right 7 times out of 10.',
  },
  {
    id: 'ruptura-en-rango',
    prompt:
      'A rule buys when a close tops the high of the previous 15 sessions. In which market does it lose most often?',
    options: [
      {
        id: 'a',
        text: 'In a range, where the price comes back from the ceiling.',
      },
      { id: 'b', text: 'In a sustained rise with short pullbacks.' },
      {
        id: 'c',
        text: 'In one that comes out of a pause with a wide move.',
      },
      {
        id: 'd',
        text: 'In any of them: the result does not depend on the market.',
      },
    ],
    answer: 'a',
    explanation:
      'In a range, the recent high is topped just as the price reaches the ceiling, and from there it comes back. Those false signals are the typical way to lose with breakout rules.',
  },
  {
    id: 'stop-con-salto',
    prompt:
      'You hold shares and a sell stop order at 98. The stock closes at 102.50 and the next day opens at 96.40. What happens to the order?',
    options: [
      { id: 'a', text: 'It fills at 98, the price you set.' },
      {
        id: 'b',
        text: 'It is cancelled because the price jumped past the level.',
      },
      { id: 'c', text: 'It waits for the price to come back to 98.' },
      {
        id: 'd',
        text: 'It fills near 96.40, the first price available.',
      },
    ],
    answer: 'd',
    explanation:
      'When the level is touched, the stop order becomes a market order. If the price opens below it, the order sells at whatever price there is. A stop-limit order would not have sold below its limit, at the cost of leaving you with the position open while the price stays down.',
  },
  {
    id: 'supervivencia',
    prompt:
      'A system advertises an 85% win rate, “tested since 2005 on the stocks that make up the index today.” What is the main problem with that test?',
    options: [
      { id: 'a', text: 'The sample is too small.' },
      { id: 'b', text: 'It does not use enough indicators.' },
      {
        id: 'c',
        text: 'It leaves out the companies that went bankrupt or left the index.',
      },
      { id: 'd', text: 'The period is too long.' },
    ],
    answer: 'c',
    explanation:
      'It is survivorship bias. Today’s list only holds the companies that made it to today, so the test never bought a stock that later disappeared.',
  },
  {
    id: 'experiencia',
    prompt:
      'According to the studies from Brazil and India, what happened to people who kept trading short term for years?',
    options: [
      {
        id: 'a',
        text: 'Most ended up making money: it was a matter of practice.',
      },
      {
        id: 'b',
        text: 'Most kept losing; the years of practice did not improve the share.',
      },
      { id: 'c', text: 'Those who used more leverage made money.' },
      { id: 'd', text: 'There is no data on that.' },
    ],
    answer: 'b',
    explanation:
      'In Brazil there were no signs of learning among those who persisted, and in India between 90% and 92% of those who lost two years in a row lost again. There is a minority that makes money year after year, and it is fewer than 1 in 100.',
  },
]

export const SOURCES = {
  IBKR_COMMISSIONS: SHARED_SOURCES_EN.IBKR_COMISIONES_ACCIONES,
  HAPI_FEES: SHARED_SOURCES_EN.HAPI_COMISIONES,
  BARBER_ODEAN_2000: SHARED_SOURCES_EN.BARBER_ODEAN_2000,
  FINRA_26_10: SHARED_SOURCES_EN.FINRA_AVISO_26_10,
  FINRA_4210: SHARED_SOURCES_EN.FINRA_RULE_4210,
  HURST_2017: SHARED_SOURCES_EN.HURST_OOI_PEDERSEN_2017,
  BAJGROWICZ_2012: SHARED_SOURCES_EN.BAJGROWICZ_SCAILLET_2012,
  AVRAMOV_2006: {
    id: 'avramov-chordia-goyal-2006',
    short: 'Avramov et al.',
    title: 'Liquidity and autocorrelations in individual stock returns',
    publisher: 'The Journal of Finance, 61(5), 2365–2394',
    url: 'https://ideas.repec.org/a/bla/jfinan/v61y2006i5p2365-2394.html',
    published: '2006',
    accessed: '2026-12-06',
    note: 'US stocks. Short-term reversals.',
  },
  BARBER_2009: {
    id: 'barber-lee-liu-odean-2009',
    short: 'Barber et al.',
    title: 'Just how much do individual investors lose by trading?',
    publisher: 'The Review of Financial Studies, 22(2), 609–632',
    url: 'https://econpapers.repec.org/RePEc:oup:rfinst:v:22:y:2009:i:2:p:609-632',
    published: '2009',
    accessed: '2026-12-06',
    note: 'The complete trading history of every investor in Taiwan. Aggregate result.',
  },
  OSLER_2003: SHARED_SOURCES_EN.OSLER_2003,
  IG_CHARGES: SHARED_SOURCES_EN.IG_CARGOS_REINO_UNIDO,
  MCLEAN_PONTIFF_2016: SHARED_SOURCES_EN.MCLEAN_PONTIFF_2016,
  CFTC_4_41: SHARED_SOURCES_EN.CFTC_REGLA_4_41,
  BARBER_2014: SHARED_SOURCES_EN.BARBER_LEE_LIU_ODEAN_2014,
  CHAGUE_2020: SHARED_SOURCES_EN.CHAGUE_DE_LOSSO_GIOVANNETTI_2020,
  SEBI_2026: SHARED_SOURCES_EN.SEBI_DERIVADOS_2026,
  ESMA_2018: SHARED_SOURCES_EN.ESMA_CFD_2018,
  CMC_WARNING: SHARED_SOURCES_EN.CMC_MARKETS_AVISO_REINO_UNIDO,
  SAXO_WARNING: SHARED_SOURCES_EN.SAXO_AVISO_REINO_UNIDO,
  XTB_WARNING: SHARED_SOURCES_EN.XTB_AVISO,
  CNMV_2017: SHARED_SOURCES_EN.CNMV_CFD_2017,
  SUGEVAL_FOREX_2018: SHARED_SOURCES_EN.SUGEVAL_ADVERTENCIA_FOREX_2018,
  SUGEVAL_EDUCACION_2021: SHARED_SOURCES_EN.SUGEVAL_PLATAFORMAS_EDUCACION_2021,
  SUGEVAL_ALERTAS: SHARED_SOURCES_EN.SUGEVAL_ALERTAS_AL_INVERSIONISTA,
  LEY_9635: SHARED_SOURCES_EN.LEY_9635,
  LEY_10381: SHARED_SOURCES_EN.LEY_10381,
  EXPEDIENTE_25796: SHARED_SOURCES_EN.DELFINO_EXPEDIENTE_25796,
  KPMG_25796: SHARED_SOURCES_EN.KPMG_EXPEDIENTE_25796,
} satisfies Record<string, Source>

export const TERMS = {
  SCALPING: {
    id: 'scalping',
    term: 'Scalping',
    definition:
      'A trading style that looks for moves lasting seconds or minutes and makes many trades per session.',
  },
  DAY_TRADING: SHARED_TERMS_EN.DAY_TRADING,
  SWING: {
    id: 'swing-trading',
    term: 'Swing trading',
    definition:
      'A trading style that holds each position from two days to a few weeks.',
  },
  POSICION: {
    id: 'trading-de-posicion',
    term: 'Position trading',
    definition: 'A trading style that follows moves lasting weeks to months.',
  },
  TEMPORALIDAD: SHARED_TERMS_EN.TEMPORALIDAD,
  SETUP: {
    id: 'setup',
    term: 'Setup',
    definition:
      'A condition that has to be met on the chart before you look for an entry, such as a trend with a pullback under way.',
  },
  DISPARADOR: {
    id: 'disparador-de-entrada',
    term: 'Entry trigger',
    definition:
      'A specific event that opens the trade once the setup is present, such as a close above the previous high.',
  },
  STOP_LOSS: SHARED_TERMS_EN.STOP_LOSS,
  MULTIPLO_R: SHARED_TERMS_EN.MULTIPLO_R,
  SEGUIR_TENDENCIA: SHARED_TERMS_EN.SEGUIMIENTO_DE_TENDENCIA,
  RUPTURA: SHARED_TERMS_EN.RUPTURA,
  RETROCESO: {
    id: 'retroceso',
    term: 'Pullback',
    definition:
      'A short move against the trend, after which the price may pick the trend up again.',
  },
  REVERSION: SHARED_TERMS_EN.REVERSION_A_LA_MEDIA,
  SENAL_FALSA: SHARED_TERMS_EN.SENAL_FALSA,
  ORDEN_MERCADO: SHARED_TERMS_EN.ORDEN_A_MERCADO,
  ORDEN_LIMITE: SHARED_TERMS_EN.ORDEN_LIMITE,
  ORDEN_STOP: SHARED_TERMS_EN.ORDEN_STOP,
  ORDEN_STOP_LIMITE: SHARED_TERMS_EN.ORDEN_STOP_LIMITE,
  BRACKET: {
    id: 'orden-bracket',
    term: 'Bracket order',
    definition:
      'An entry sent together with two exits, a stop and a target. Whichever fills first cancels the other.',
  },
  DIFERENCIAL: SHARED_TERMS_EN.DIFERENCIAL_DE_COMPRA_Y_VENTA,
  DESLIZAMIENTO: SHARED_TERMS_EN.DESLIZAMIENTO,
  HUECO: SHARED_TERMS_EN.HUECO_DE_PRECIO,
  ESPERANZA: SHARED_TERMS_EN.ESPERANZA_MATEMATICA,
  BACKTEST: SHARED_TERMS_EN.BACKTEST,
  SOBREAJUSTE: SHARED_TERMS_EN.SOBREAJUSTE,
  FUERA_DE_MUESTRA: SHARED_TERMS_EN.FUERA_DE_MUESTRA,
  ANTICIPACION: SHARED_TERMS_EN.SESGO_DE_ANTICIPACION,
  SUPERVIVENCIA: SHARED_TERMS_EN.SESGO_DE_SUPERVIVENCIA,
  BITACORA: SHARED_TERMS_EN.BITACORA_DE_OPERACIONES,
  CFD: SHARED_TERMS_EN.CFD,
} satisfies Record<string, GlossaryTerm>
