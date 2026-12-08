import {
  BANK_RATES,
  BOOTSTRAP_BIN,
  BOOTSTRAP_HISTORY,
  BOOTSTRAP_RESAMPLES,
  CCLM_BIAS,
  CCLM_PERIOD,
  CCLM_UNDERPERFORMANCE,
  CRYPTO_TAKER,
  CSCV_BLOCKS,
  DAYS_PER_YEAR,
  DIVIDEND_EXAMPLE,
  DRILL_OPTION_COUNT,
  DRILL_SEED,
  DSR_CONFIDENCE,
  DSR_EXAMPLE,
  DSR_NORMAL_TRIALS,
  DSR_PASSING_TRIALS,
  EGB_SURVIVOR_GAP,
  ETF_SPREADS,
  GRID,
  HAIRCUT_BANDS,
  HAIRCUT_EXAMPLE,
  HEDGE_INDICES_PASSING,
  HEDGE_INDICES_SHARPE,
  HEDGE_SHAPE,
  IBKR_DATE,
  IBKR_MIN_ORDER,
  METRICS_START,
  METRICS_TRADES_PER_YEAR,
  MINBTL_SHARPE,
  MINBTL_YEARS,
  MINTRL_EXAMPLE,
  MONTHS_PER_YEAR,
  NEW_FACTOR_T,
  NORMAL_KURTOSIS,
  NORMAL_SKEW,
  OVERFIT_MONTHLY_VOLATILITY,
  OVERFIT_TEST_YEARS,
  PBO_EXAMPLE,
  QUANTCONNECT_RESEARCHER,
  QUANTOPIAN_KEPT,
  QUANTOPIAN_SUBMITTED,
  QUOTED_SHARPES,
  REPAINT_SHARE,
  SHARPE_EXAMPLE,
  SHUMWAY_FROM,
  SMALL_ORDER,
  SMALL_SEARCH,
  SPLIT_RATIO,
  STW_BASE_RULES,
  STW_RULES,
  TRACK_REFERENCE_SHARPES,
  TURNOVER_MAX_TRIPS,
  WALK_FOLDS,
  WALK_GAP,
  WALK_SPAN,
  WALK_TICK_STEP,
  WALK_TRAIN,
  WEEKS_PER_YEAR,
} from '@/app/(es)/backtesting/constants'
import type {
  BacktestMetrics,
  ConfidenceId,
  CurrencyMode,
  DrillOption,
  DrillRound,
  DrillScore,
  FlawId,
  Frequency,
  FrequencyId,
  LabView,
  MetricsInput,
  OverfitInput,
  ResampleMode,
  ResampleResult,
  SharpeBand,
  TrackInput,
  TrackResult,
  TurnoverInput,
  WindowRow,
  WindowTick,
} from '@/app/(es)/backtesting/types'
import {
  advertisedDeflation,
  backtestMetrics,
  bankRoundTrip,
  combinations,
  confidenceOf,
  deflatedSharpe,
  drawdownHistogram as spanishDrawdownHistogram,
  equityPath,
  haircutSharpe,
  luckySharpe,
  minTrackYears,
  multipleTestP,
  noiseSearch,
  resampleTrades,
  roundTrials,
  sampleTrades,
  sharpeBand,
  signTone,
  trackRecord as spanishTrackRecord,
  trialsForSharpe,
  turnoverCost,
  walkRows as spanishWalkRows,
  walkTicks as spanishWalkTicks,
} from '@/app/(es)/backtesting/utils'
import {
  BOOTSTRAP_SERIES,
  DATA_CASES,
  FLAWS,
  FREQUENCY_OPTIONS,
  METRICS_SERIES,
  OVERFIT_SERIES,
  PERSISTENCE,
  STW_ROWS,
  TRACK_SERIES,
  TURNOVER_SERIES,
} from '@/app/en/backtesting/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYear,
  formatYears,
} from '@/lib/format-en/utils'
import { quantile, seedFrom, seeded, shuffle } from '@/lib/sim/random'

// The English text of the lesson. Samples, searches, resamples and the
// statistics come from the Spanish route's utils, so both editions draw the
// same charts and quote the same figures.

/* ── helpers ── */

const formatR = (value: number, digits = 1) => `${formatNumber(value, digits)}R`

/** "2 years" for whole years, "2.6 years" otherwise. */
const formatYearsFine = (value: number) =>
  Number.isInteger(value)
    ? formatYears(value)
    : `${formatNumber(value, 1)} years`

const formatRatio = (value: number) =>
  Number.isFinite(value) ? formatNumber(value, 2) : 'No losses'

/* ── the metrics lab ── */

const metricsStats = (
  metrics: BacktestMetrics,
  band: SharpeBand,
): StatItem[] => [
  {
    id: 'cagr',
    label: 'Compound annual growth',
    value: formatSignedPercent(metrics.cagr, 1),
    tone: signTone(metrics.cagr),
  },
  {
    id: 'volatilidad',
    label: 'Annual volatility',
    value: formatPercent(metrics.volatility, 1),
  },
  {
    id: 'sharpe',
    label: 'Measured Sharpe',
    value: formatNumber(metrics.sharpe, 2),
    hint: `The true one is ${formatNumber(band.trueSharpe, 2)}`,
    tone: 'accent',
  },
  {
    id: 'sortino',
    label: 'Sortino',
    value: formatRatio(metrics.sortino),
  },
  {
    id: 'caida',
    label: 'Maximum drawdown',
    value: formatPercent(metrics.maxDrawdown, 1),
  },
  {
    id: 'factor',
    label: 'Profit factor',
    value: formatRatio(metrics.profitFactor),
  },
  {
    id: 'esperanza',
    label: 'Expectancy per trade',
    value: formatSignedPercent(metrics.expectancy, 2),
    tone: signTone(metrics.expectancy),
  },
  {
    id: 'aciertos',
    label: 'Win rate',
    value: formatPercent(metrics.winRate, 0),
  },
]

export const metricsLab = (input: MetricsInput, sample: number): LabView => {
  const returns = sampleTrades(input, sample)
  const path = equityPath(returns, METRICS_START)
  const metrics = backtestMetrics(returns, METRICS_TRADES_PER_YEAR)
  const band = sharpeBand(input)
  const years = input.trades / METRICS_TRADES_PER_YEAR

  return {
    data: path.map((value, trade) => ({
      operacion: trade,
      cuenta: value,
      esperada: METRICS_START * (1 + input.edge) ** trade,
    })),
    series: METRICS_SERIES,
    stats: metricsStats(metrics, band),
    reading: `With a real edge of ${formatPercent(input.edge, 2)} per trade and a typical variation of ${formatPercent(input.volatility, 1)}, the true Sharpe ratio is ${formatNumber(band.trueSharpe, 2)}. Over ${formatNumber(input.trades)} trades, about ${formatYearsFine(years)} of testing, the measured Sharpe ratio falls between ${formatNumber(band.low, 2)} and ${formatNumber(band.high, 2)} nine times out of ten. This sample gave ${formatNumber(metrics.sharpe, 2)}.`,
    label: `Value of an example account that starts at ${formatNumber(METRICS_START)} and makes ${formatNumber(input.trades)} trades with a real edge of ${formatPercent(input.edge, 2)} each. It ends at ${formatNumber(path[path.length - 1], 1)}.`,
  }
}

export const metricsCaption = () =>
  `Example data. Each trade uses the whole account and returns the real edge plus normal noise with the chosen variation. To convert to years, the lab assumes ${formatNumber(METRICS_TRADES_PER_YEAR)} trades a year and a reference rate of zero.`

/** The Quantopian persistence chart, with its description for assistive tech. */
export const persistenceView = () => ({
  data: PERSISTENCE.map((item): ChartDatum => ({
    label: item.label,
    share: item.share,
  })),
  label: `Share of the out-of-sample variation explained by the backtest value. ${PERSISTENCE.map((item) => `${item.label}: ${formatPercent(item.share, item.share < 0.02 ? 1 : 0)}.`).join(' ')}`,
})

const persistenceShare = (id: string) =>
  PERSISTENCE.find((item) => item.id === id)?.share ?? 0

/** Figures the metrics section quotes; each constant sits beside its source. */
export const metricsFacts = () => ({
  excess: formatPercent(SHARPE_EXAMPLE.excess, 0),
  deviation: formatPercent(SHARPE_EXAMPLE.deviation, 0),
  ratio: formatNumber(SHARPE_EXAMPLE.excess / SHARPE_EXAMPLE.deviation, 2),
  submitted: formatNumber(QUANTOPIAN_SUBMITTED),
  kept: formatNumber(QUANTOPIAN_KEPT),
  volatility: formatPercent(persistenceShare('volatilidad'), 0),
  drawdown: formatPercent(persistenceShare('caida'), 0),
  sharpe: formatPercent(persistenceShare('sharpe'), 0),
  returns: formatPercent(persistenceShare('rendimiento'), 1),
})

/* ── the overfitting lab ── */

const variantsText = (trials: number) =>
  trials === 1 ? 'a single variant' : `${formatNumber(trials)} variants`

export const overfitLab = (input: OverfitInput, sample: number): LabView => {
  const search = noiseSearch(input.trials, input.years, sample)
  const lucky = luckySharpe(input.trials, input.years)
  const deflated = advertisedDeflation(input)
  const passes = deflated >= DSR_CONFIDENCE

  return {
    data: search.path.map((value, month) => ({
      mes: month,
      dentro: month <= search.months ? value : null,
      fuera: month >= search.months ? value : null,
    })),
    series: OVERFIT_SERIES,
    stats: [
      {
        id: 'suerte',
        label: 'Best Sharpe expected by luck',
        value: formatNumber(lucky, 2),
      },
      {
        id: 'elegida',
        label: 'The best one in this search',
        value: formatNumber(search.inSample, 2),
        tone: 'accent',
      },
      {
        id: 'despues',
        label: `The same one, over the next ${formatNumber(OVERFIT_TEST_YEARS)} years`,
        value: formatNumber(search.outOfSample, 2),
        tone: signTone(search.outOfSample),
      },
      {
        id: 'deflactado',
        label: 'Deflated Sharpe of the ad',
        value: formatPercent(deflated, 1),
        tone: passes ? 'good' : 'bad',
      },
    ],
    reading: `Testing ${variantsText(input.trials)} with no edge over ${formatYears(input.years)} of data, you can expect the best one to show a Sharpe ratio close to ${formatNumber(lucky, 2)} by pure luck. In this search the best one showed ${formatNumber(search.inSample, 2)} and, over the next ${formatNumber(OVERFIT_TEST_YEARS)} years, ${formatNumber(search.outOfSample, 2)}. An ad with a Sharpe ratio of ${formatNumber(input.reported, 2)} that came out of a search like this has a deflated Sharpe ratio of ${formatPercent(deflated, 1)}: it ${passes ? 'passes' : 'does not pass'} the ${formatPercent(DSR_CONFIDENCE, 0)} test.`,
    label: `Month-by-month value of an account that follows the best of ${variantsText(input.trials)} with no edge, over the ${formatYears(input.years)} in which it was chosen and the next ${formatNumber(OVERFIT_TEST_YEARS)} years.`,
  }
}

export const overfitCaption = () =>
  `Example data. Each variant wins or loses at random each month, unrelated to the others, with a monthly volatility of ${formatPercent(OVERFIT_MONTHLY_VOLATILITY, 0)} and no edge. The best expected Sharpe ratio comes from the formula of Bailey et al., and the deflated one from that of Bailey and López de Prado, with daily data and normal returns.`

export const stwRows = (): CompareRow[] =>
  STW_ROWS.map((row) => ({
    id: row.id,
    label: row.label,
    cells: {
      tramo: row.stretch,
      rendimiento: formatPercent(row.bestReturn, 2),
      nominal: formatNumber(row.nominal, 3),
      corregido: formatNumber(row.adjusted, 3),
    },
  }))

/** Figures the trials section quotes, worked out from the papers' own inputs. */
export const trialsFacts = () => {
  const haircut = haircutSharpe(HAIRCUT_EXAMPLE)
  const trialsFor = (years: number) =>
    formatNumber(roundTrials(trialsForSharpe(years, MINBTL_SHARPE)))

  return {
    gridParameters: formatNumber(GRID.parameters),
    gridValues: formatNumber(GRID.values),
    grid: formatNumber(GRID.values ** GRID.parameters),
    sharpe: formatNumber(MINBTL_SHARPE),
    longYears: formatNumber(MINBTL_YEARS.long),
    longTrials: trialsFor(MINBTL_YEARS.long),
    shortYears: formatNumber(MINBTL_YEARS.short),
    shortTrials: trialsFor(MINBTL_YEARS.short),
    decadeYears: formatNumber(MINBTL_YEARS.decade),
    decadeTrials: trialsFor(MINBTL_YEARS.decade),
    dsrSharpe: formatNumber(DSR_EXAMPLE.sharpe, 1),
    dsrTrials: formatNumber(DSR_EXAMPLE.trials),
    dsrObservations: formatNumber(DSR_EXAMPLE.observations),
    dsrYears: formatNumber(
      DSR_EXAMPLE.observations / DSR_EXAMPLE.periodsPerYear,
    ),
    dsrSkew: formatNumber(DSR_EXAMPLE.skew),
    dsrKurtosis: formatNumber(DSR_EXAMPLE.kurtosis),
    dsrValue: formatPercent(deflatedSharpe(DSR_EXAMPLE), 0),
    confidence: formatPercent(DSR_CONFIDENCE, 0),
    passingTrials: formatNumber(DSR_PASSING_TRIALS),
    passingValue: formatPercent(
      deflatedSharpe({ ...DSR_EXAMPLE, trials: DSR_PASSING_TRIALS }),
      2,
    ),
    normalTrials: formatNumber(DSR_NORMAL_TRIALS),
    haircutYears: formatNumber(
      HAIRCUT_EXAMPLE.observations / HAIRCUT_EXAMPLE.periodsPerYear,
    ),
    haircutSharpe: formatNumber(HAIRCUT_EXAMPLE.sharpe, 2),
    haircutTests: formatNumber(HAIRCUT_EXAMPLE.tests),
    pSingle: formatNumber(haircut.pSingle, 4),
    pMultiple: formatNumber(haircut.pMultiple, 2),
    haircutValue: formatNumber(haircut.sharpe, 2),
    smallTests: formatNumber(SMALL_SEARCH.tests),
    smallP: formatNumber(SMALL_SEARCH.pValue, 2),
    smallMultiple: formatNumber(
      multipleTestP(SMALL_SEARCH.pValue, SMALL_SEARCH.tests),
      2,
    ),
    weak: formatNumber(HAIRCUT_BANDS.weak, 1),
    weakCut: formatPercent(HAIRCUT_BANDS.weakCut, 0),
    strong: formatNumber(HAIRCUT_BANDS.strong),
    strongCut: formatPercent(HAIRCUT_BANDS.strongCut, 0),
    newFactorT: formatNumber(NEW_FACTOR_T, 1),
    stwRules: formatNumber(STW_RULES),
    stwBase: formatNumber(STW_BASE_RULES),
  }
}

/** What the trials section renders: its quoted figures and the snooping table. */
export const trialsView = () => ({ facts: trialsFacts(), rules: stwRows() })

/* ── the data drill ── */

// Same seed and same case order as the Spanish drill, so the rounds match.
const DRILL_ORDER = shuffle(DATA_CASES, seeded(DRILL_SEED))

const flawName = (id: FlawId) =>
  FLAWS.find((flaw) => flaw.id === id)?.name ?? ''

/** One case per turn, in a fixed shuffled order, with the right flaw and three others. */
export const drillRound = (turn: number): DrillRound => {
  const item = DRILL_ORDER[(turn - 1) % DRILL_ORDER.length]
  const random = seeded(seedFrom(item.id) ^ DRILL_SEED)
  const others = shuffle(
    FLAWS.filter((flaw) => flaw.id !== item.flaw),
    random,
  )
    .slice(0, DRILL_OPTION_COUNT - 1)
    .map((flaw) => flaw.id)
  return { item, options: shuffle([item.flaw, ...others], random) }
}

export const drillOptions = (
  round: DrillRound,
  picked: FlawId | null,
  onPick: (id: FlawId) => void,
): DrillOption[] =>
  round.options.map((id) => ({
    id,
    name: flawName(id),
    state:
      picked === null
        ? 'idle'
        : id === round.item.flaw
          ? 'correct'
          : id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(id),
  }))

export const drillStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Case',
    value: `${formatNumber(((turn - 1) % DATA_CASES.length) + 1)} of ${formatNumber(DATA_CASES.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${formatNumber(score.right)} of ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: FlawId | null) => {
  if (picked === null) return ''
  return picked === round.item.flaw
    ? `Correct. ${round.item.explanation}`
    : `The answer is “${flawName(round.item.flaw)}”. ${round.item.explanation}`
}

/** Figures the data section quotes; each constant sits beside its source. */
export const dataFacts = () => ({
  egbGap: formatNumber(EGB_SURVIVOR_GAP * 100, 1),
  cclmFrom: formatYear(CCLM_PERIOD.from),
  cclmTo: formatYear(CCLM_PERIOD.to),
  cclmOne: formatPercent(CCLM_BIAS.one, 2),
  cclmFive: formatPercent(CCLM_BIAS.five, 2),
  cclmLong: formatPercent(CCLM_BIAS.long, 0),
  cclmGap: formatNumber(CCLM_UNDERPERFORMANCE * 100),
  shumwayFrom: formatYear(SHUMWAY_FROM),
  splitRatio: formatNumber(SPLIT_RATIO),
  splitFactor: formatNumber(1 / SPLIT_RATIO, 1),
  dividend: formatDollars(DIVIDEND_EXAMPLE.dividend, 2),
  close: formatDollars(DIVIDEND_EXAMPLE.close, 2),
  dividendFactor: formatNumber(
    1 - DIVIDEND_EXAMPLE.dividend / DIVIDEND_EXAMPLE.close,
    4,
  ),
  repaint: formatPercent(REPAINT_SHARE, 0),
})

/* ── the turnover lab ── */

const breakEvenValue = (breakEven: number | null) =>
  breakEven === null
    ? 'None'
    : Number.isFinite(breakEven)
      ? formatNumber(breakEven, 1)
      : 'No limit'

const breakEvenSentence = (breakEven: number | null) =>
  breakEven === null
    ? ' Even with no trading it falls short: the currency exchange already eats up the edge.'
    : Number.isFinite(breakEven)
      ? ` The edge covers ${formatNumber(breakEven, 1)} round trips a year, a turnover of ${formatPercent(breakEven / MONTHS_PER_YEAR, 0)} a month; with more, the result turns negative.`
      : ' With no commission and no spread, no number of round trips eats up the edge; in reality there is always some.'

export const turnoverLab = (
  input: TurnoverInput,
  mode: CurrencyMode,
): LabView => {
  const cost = turnoverCost(input, mode)

  return {
    data: Array.from({ length: TURNOVER_MAX_TRIPS + 1 }, (_, trips) => ({
      vueltas: trips,
      bruta: input.edge,
      neta: input.edge - cost.currencyYear - trips * cost.roundTrip,
    })),
    series: TURNOVER_SERIES,
    stats: [
      {
        id: 'vuelta',
        label: 'Cost per round trip',
        value: formatPercent(cost.roundTrip, 2),
      },
      {
        id: 'anual',
        label: 'Costs per year',
        value: formatPercent(cost.totalYear, 1),
      },
      {
        id: 'neto',
        label: 'Net result per year',
        value: formatSignedPercent(cost.net, 1),
        tone: signTone(cost.net),
      },
      {
        id: 'equilibrio',
        label: 'Round trips to reach zero',
        value: breakEvenValue(cost.breakEven),
      },
    ],
    reading: `Each round trip costs ${formatPercent(cost.roundTrip, 2)} of what is invested: two orders with a commission of ${formatDollars(input.commission, 2)} on ${formatDollars(input.account)} and ${formatPercent(input.spread, 2)} of spread and slippage on each. With ${formatNumber(input.trips)} round trips a year, costs add up to ${formatPercent(cost.totalYear, 1)} and the net result comes to ${formatSignedPercent(cost.net, 1)}, against a gross edge of ${formatPercent(input.edge, 1)}.${mode === 'colones' ? ` Of those costs, ${formatPercent(cost.currencyYear, 1)} is changing colones to dollars and back.` : ''}${breakEvenSentence(cost.breakEven)}`,
    label: `Annual result after costs by round trips per year, from 0 to ${formatNumber(TURNOVER_MAX_TRIPS)}, against a gross edge of ${formatPercent(input.edge, 1)}.`,
  }
}

export const turnoverCaption = () =>
  `Simple calculation, without compounding. Each round trip buys and sells the whole account. The colón exchange uses the approximate buying and selling prices of Banco Nacional and Banco de Costa Rica, both state-owned banks, on ${formatDate(BANK_RATES.date)}, according to El Observador, a Costa Rican news site.`

export const costRows = (): CompareRow[] => [
  {
    id: 'banco',
    label: 'Colones to dollars and back, public bank',
    cells: {
      costo: `About ${formatPercent(bankRoundTrip(), 1)}`,
      como: `Round trip: the bank sold at about ${formatColones(BANK_RATES.sell)} and bought at about ${formatColones(BANK_RATES.buy)}.`,
      fecha: formatDate(BANK_RATES.date),
    },
  },
  {
    id: 'minimo',
    label: `${formatDollars(IBKR_MIN_ORDER)} minimum commission at IBKR`,
    cells: {
      costo: formatPercent(IBKR_MIN_ORDER / SMALL_ORDER, 0),
      como: `Per ${formatDollars(SMALL_ORDER)} order; double for a round trip.`,
      fecha: formatDate(IBKR_DATE),
    },
  },
  {
    id: 'ivv',
    label: 'IVV spread',
    cells: {
      costo: formatPercent(ETF_SPREADS.ivv, 2),
      como: '30-day median.',
      fecha: formatDate(ETF_SPREADS.date),
    },
  },
  {
    id: 'ilf',
    label: 'ILF spread',
    cells: {
      costo: formatPercent(ETF_SPREADS.ilf, 2),
      como: '30-day median.',
      fecha: formatDate(ETF_SPREADS.date),
    },
  },
  {
    id: 'binance',
    label: 'Binance spot, entry tier',
    cells: {
      costo: formatPercent(CRYPTO_TAKER.binance, 2),
      como: 'Per order that takes liquidity.',
      fecha: formatDate(CRYPTO_TAKER.date),
    },
  },
  {
    id: 'kraken',
    label: 'Kraken Pro spot, entry tier',
    cells: {
      costo: formatPercent(CRYPTO_TAKER.kraken, 2),
      como: 'Per order that takes liquidity.',
      fecha: formatDate(CRYPTO_TAKER.date),
    },
  },
]

/** Figures the costs section quotes. */
export const costsFacts = () => ({
  fxRoundTrip: formatPercent(bankRoundTrip(), 1),
  bankDate: formatDate(BANK_RATES.date),
  bankSell: formatColones(BANK_RATES.sell),
  bankBuy: formatColones(BANK_RATES.buy),
  ivv: formatPercent(ETF_SPREADS.ivv, 2),
  spreadDate: formatDate(ETF_SPREADS.date),
  fxTimes: formatNumber(
    Math.round(bankRoundTrip() / ETF_SPREADS.ivv / 100) * 100,
  ),
  minimum: formatDollars(IBKR_MIN_ORDER),
  ibkrDate: formatDate(IBKR_DATE),
  smallOrder: formatDollars(SMALL_ORDER),
  minimumShare: formatPercent(IBKR_MIN_ORDER / SMALL_ORDER, 0),
  /** NMV's 50% monthly turnover, as full round trips a year. */
  halfMonthlyTrips: formatNumber(0.5 * MONTHS_PER_YEAR),
})

/** What the costs section renders: its quoted figures and the Costa Rica table. */
export const costsView = () => ({ facts: costsFacts(), rows: costRows() })

/* ── the bootstrap lab ── */

/** The Spanish histogram with its bin labels written in English. */
export const drawdownHistogram = (result: ResampleResult): ChartDatum[] =>
  spanishDrawdownHistogram(result).map((datum, index) => ({
    ...datum,
    tramo: `${formatNumber(index * BOOTSTRAP_BIN)}–${formatNumber((index + 1) * BOOTSTRAP_BIN)}R`,
  }))

const resampleSentence = (result: ResampleResult, mode: ResampleMode) =>
  mode === 'barajar'
    ? `The same ${formatNumber(BOOTSTRAP_HISTORY.trades)} trades in another order always end at ${formatR(result.historical.total)}, but their maximum drawdown ranges from ${formatR(quantile(result.drawdowns, 0.05))} to ${formatR(quantile(result.drawdowns, 0.95))} in 9 out of 10 histories.`
    : `Drawing trades with replacement also changes the total: in 9 out of 10 histories it ended between ${formatR(quantile(result.totals, 0.05))} and ${formatR(quantile(result.totals, 0.95))}, and the maximum drawdown between ${formatR(quantile(result.drawdowns, 0.05))} and ${formatR(quantile(result.drawdowns, 0.95))}.`

export const bootstrapLab = (story: number, mode: ResampleMode): LabView => {
  const result = resampleTrades(story, mode)
  const deeper =
    result.drawdowns.filter((value) => value > result.historical.drawdown)
      .length / result.drawdowns.length

  return {
    data: drawdownHistogram(result),
    series: BOOTSTRAP_SERIES,
    stats: [
      {
        id: 'historia',
        label: 'Maximum drawdown of the history',
        value: formatR(result.historical.drawdown),
        tone: 'accent',
      },
      {
        id: 'mediana',
        label: 'Median of the resamples',
        value: formatR(quantile(result.drawdowns, 0.5)),
      },
      {
        id: 'extrema',
        label: 'One in 20 goes beyond',
        value: formatR(quantile(result.drawdowns, 0.95)),
        tone: 'bad',
      },
      {
        id: 'peores',
        label: 'Histories with a deeper drawdown',
        value: formatPercent(deeper, 0),
      },
    ],
    reading: `${resampleSentence(result, mode)} The longest losing streak had a median of ${formatNumber(quantile(result.streaks, 0.5))} trades and reached ${formatNumber(quantile(result.streaks, 0.95))} or more in one in 20 histories. The original history had a drawdown of ${formatR(result.historical.drawdown)} and a streak of ${formatNumber(result.historical.streak)}.`,
    label: `Histogram of the maximum drawdown in ${formatNumber(BOOTSTRAP_RESAMPLES)} resampled histories of ${formatNumber(BOOTSTRAP_HISTORY.trades)} trades. The highlighted bar contains the drawdown of the original history, ${formatR(result.historical.drawdown)}.`,
  }
}

export const bootstrapCaption = () =>
  `Example data: ${formatNumber(BOOTSTRAP_HISTORY.trades)} trades that win ${formatR(BOOTSTRAP_HISTORY.win, 0)} with a probability of ${formatPercent(BOOTSTRAP_HISTORY.winRate, 0)} and otherwise lose ${formatR(-BOOTSTRAP_HISTORY.loss, 0)}, with a cost of ${formatR(BOOTSTRAP_HISTORY.cost)} each, and ${formatNumber(BOOTSTRAP_RESAMPLES)} resampled histories. The highlighted bar is the one of the original history. Resampling individual trades assumes they do not depend on one another.`

/* ── the walk-forward diagram ── */

/** The Spanish windows, labelled in English. */
export const walkRows = (): WindowRow[] =>
  spanishWalkRows().map((row, index) => ({
    ...row,
    label:
      index < WALK_FOLDS ? `Window ${formatNumber(index + 1)}` : 'At the end',
  }))

export const walkTicks = (): WindowTick[] =>
  spanishWalkTicks().map((tick, index) => ({
    ...tick,
    label: formatNumber(index * WALK_TICK_STEP),
  }))

export const walkLabel = () =>
  `Diagram of ${formatNumber(WALK_FOLDS)} windows over ${formatNumber(WALK_SPAN)} years of example data. Each window tunes the rule on ${formatNumber(WALK_TRAIN, 2)} years, drops the next ${formatNumber(WALK_GAP * MONTHS_PER_YEAR)} months, tests on the year that follows and moves forward one year. The last year stays as the final holdout.`

/** Everything the walk-forward figure draws, built on the server. */
export const walkDiagram = () => ({
  rows: walkRows(),
  ticks: walkTicks(),
  label: walkLabel(),
  caption: `Diagram with ${formatNumber(WALK_SPAN)} years of example data. The dropped months separate what was used for tuning from what is used for testing. The final holdout is not looked at until the end.`,
})

/* ── combinatorial cross-validation ── */

/** Figures the validation section quotes. */
export const validationFacts = () => ({
  blocks: formatNumber(CSCV_BLOCKS),
  half: formatNumber(CSCV_BLOCKS / 2),
  combinations: formatNumber(combinations(CSCV_BLOCKS, CSCV_BLOCKS / 2)),
  inSample: formatPercent(PBO_EXAMPLE.inSamplePositive, 0),
  outOfSample: formatPercent(PBO_EXAMPLE.outOfSampleNegative, 0),
  probability: formatPercent(PBO_EXAMPLE.probability, 0),
  threshold: formatPercent(PBO_EXAMPLE.threshold, 0),
})

/* ── the track-record lab ── */

const frequencyOf = (id: FrequencyId): Frequency =>
  FREQUENCY_OPTIONS.find((option) => option.value === id) ??
  FREQUENCY_OPTIONS[0]

/** The Spanish result, carrying the English frequency names. */
export const trackRecord = (
  input: TrackInput,
  frequencyId: FrequencyId,
  confidenceId: ConfidenceId,
): TrackResult => ({
  ...spanishTrackRecord(input, frequencyId, confidenceId),
  frequency: frequencyOf(frequencyId),
  confidence: confidenceOf(confidenceId),
})

const trackBars = (input: TrackInput, result: TrackResult): ChartDatum[] => [
  ...TRACK_REFERENCE_SHARPES.map((sharpe) => ({
    sharpe: formatNumber(sharpe, 2),
    years: minTrackYears({
      sharpe,
      threshold: 0,
      alpha: result.confidence.alpha,
      skew: input.skew,
      kurtosis: input.kurtosis,
      periodsPerYear: result.frequency.periodsPerYear,
    }),
    fill: CHART_COLORS.muted,
  })),
  {
    sharpe: `You: ${formatNumber(input.sharpe, 2)}`,
    years: result.years,
    fill: CHART_COLORS.signal,
  },
]

const provableText = (provable: number) =>
  Number.isFinite(provable) ? formatNumber(provable, 2) : 'None'

export const trackRecordLab = (
  input: TrackInput,
  frequencyId: FrequencyId,
  confidenceId: ConfidenceId,
): LabView => {
  const result = trackRecord(input, frequencyId, confidenceId)
  const needed = 1 - result.confidence.alpha
  const provable = Number.isFinite(result.provable)
    ? `over that period, only a measured Sharpe ratio of ${formatNumber(result.provable, 2)} or more would pass the test`
    : 'with that shape of returns, no Sharpe ratio would pass the test over that period'

  return {
    data: trackBars(input, result),
    series: TRACK_SERIES,
    stats: [
      {
        id: 'necesario',
        label: 'Track record needed',
        value: `${formatNumber(result.years, 1)} years`,
        tone: 'accent',
      },
      {
        id: 'observaciones',
        label: 'Observations needed',
        value: `${formatNumber(Math.ceil(result.observations))} ${result.frequency.unit}`,
      },
      {
        id: 'probabilidad',
        label: `Confidence with ${formatYears(input.years)}`,
        value: formatPercent(result.probability, 1),
        hint: `${formatPercent(needed, 0)} needed`,
        tone: result.probability >= needed ? 'good' : 'bad',
      },
      {
        id: 'demostrable',
        label: `Minimum Sharpe to pass with ${formatYears(input.years)}`,
        value: provableText(result.provable),
      },
    ],
    reading: `With ${result.frequency.adjective} data and that shape of returns, an annual Sharpe ratio of ${formatNumber(input.sharpe, 2)} needs ${formatNumber(result.years, 1)} years of track record to rule out, with ${formatPercent(needed, 0)} confidence, that the true Sharpe ratio is 0. With ${formatYears(input.years)} of track record, the probability that it is above 0 is ${formatPercent(result.probability, 1)}; ${provable}.`,
    label: `Years of ${result.frequency.adjective} data needed to show, with ${formatPercent(needed, 0)} confidence, that the true Sharpe ratio is above 0, for annual Sharpe ratios of ${TRACK_REFERENCE_SHARPES.map((sharpe) => formatNumber(sharpe, 2)).join(', ')} and the chosen one, ${formatNumber(input.sharpe, 2)}, which needs ${formatNumber(result.years, 1)} years.`,
  }
}

export const trackCaption = () =>
  'Assumes that the measured Sharpe ratio is the true one and that the skewness and kurtosis were estimated with plenty of data; with fewer than about 30 observations, the approximation loses validity. Minimum track record formula of Bailey and López de Prado.'

/** Figures the history section quotes, worked out with the paper's formula. */
export const historyFacts = () => {
  const daily = (sharpe: number) =>
    minTrackYears({
      sharpe,
      threshold: 0,
      alpha: MINTRL_EXAMPLE.alpha,
      skew: NORMAL_SKEW,
      kurtosis: NORMAL_KURTOSIS,
      periodsPerYear: DAYS_PER_YEAR,
    })

  return {
    sharpe: formatNumber(MINTRL_EXAMPLE.sharpe),
    threshold: formatNumber(MINTRL_EXAMPLE.threshold),
    confidence: formatPercent(1 - MINTRL_EXAMPLE.alpha, 0),
    daily: formatNumber(minTrackYears(MINTRL_EXAMPLE), 2),
    weekly: formatNumber(
      minTrackYears({ ...MINTRL_EXAMPLE, periodsPerYear: WEEKS_PER_YEAR }),
      2,
    ),
    monthly: formatNumber(
      minTrackYears({ ...MINTRL_EXAMPLE, periodsPerYear: MONTHS_PER_YEAR }),
      2,
    ),
    hedge: formatNumber(
      minTrackYears({
        ...MINTRL_EXAMPLE,
        ...HEDGE_SHAPE,
        periodsPerYear: MONTHS_PER_YEAR,
      }),
      2,
    ),
    hedgeSkew: formatNumber(HEDGE_SHAPE.skew, 2),
    hedgeKurtosis: formatNumber(HEDGE_SHAPE.kurtosis, 2),
    modest: formatNumber(QUOTED_SHARPES.modest, 1),
    modestYears: formatNumber(daily(QUOTED_SHARPES.modest), 1),
    good: formatNumber(QUOTED_SHARPES.good),
    goodYears: formatNumber(daily(QUOTED_SHARPES.good), 1),
    hedgeIndices: formatNumber(HEDGE_INDICES_PASSING),
    hedgeIndicesSharpe: formatNumber(HEDGE_INDICES_SHARPE, 1),
    researcherMonth: formatDollars(QUANTCONNECT_RESEARCHER.month),
    researcherYear: formatDollars(QUANTCONNECT_RESEARCHER.year),
  }
}
