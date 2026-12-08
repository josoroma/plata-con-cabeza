import {
  BANK_RATES,
  BOOTSTRAP_BIN,
  BOOTSTRAP_HISTORY,
  BOOTSTRAP_RESAMPLES,
  BOOTSTRAP_SEED,
  BOOTSTRAP_SEED_STEP,
  BOOTSTRAP_SERIES,
  CCLM_BIAS,
  CCLM_PERIOD,
  CCLM_UNDERPERFORMANCE,
  CONFIDENCE_OPTIONS,
  CRYPTO_TAKER,
  CSCV_BLOCKS,
  DATA_CASES,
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
  EULER_GAMMA,
  FLAWS,
  FREQUENCY_OPTIONS,
  GRID,
  HAIRCUT_BANDS,
  HAIRCUT_EXAMPLE,
  HEDGE_INDICES_PASSING,
  HEDGE_INDICES_SHARPE,
  HEDGE_SHAPE,
  IBKR_DATE,
  IBKR_MIN_ORDER,
  METRICS_SEED,
  METRICS_SEED_STEP,
  METRICS_SERIES,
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
  OVERFIT_SEED,
  OVERFIT_SEED_STEP,
  OVERFIT_SERIES,
  OVERFIT_START,
  OVERFIT_TEST_YEARS,
  PBO_EXAMPLE,
  PERSISTENCE,
  QUANTCONNECT_RESEARCHER,
  QUANTOPIAN_KEPT,
  QUANTOPIAN_SUBMITTED,
  QUOTED_SHARPES,
  REPAINT_SHARE,
  SHARPE_BAND_COVERAGE,
  SHARPE_EXAMPLE,
  SHUMWAY_FROM,
  SMALL_ORDER,
  SMALL_SEARCH,
  SOLVER_STEPS,
  SPLIT_RATIO,
  STW_BASE_RULES,
  STW_ROWS,
  STW_RULES,
  TRACK_REFERENCE_SHARPES,
  TRACK_SERIES,
  TURNOVER_MAX_TRIPS,
  TURNOVER_SERIES,
  WALK_FOLDS,
  WALK_GAP,
  WALK_KINDS,
  WALK_SPAN,
  WALK_TEST,
  WALK_TICK_STEP,
  WALK_TRAIN,
  WEEKS_PER_YEAR,
  WORST_TRADE,
} from '@/app/(es)/backtesting/constants'
import type {
  BacktestMetrics,
  Confidence,
  ConfidenceId,
  CurrencyMode,
  DeflationInput,
  DrillOption,
  DrillRound,
  DrillScore,
  FlawId,
  Frequency,
  FrequencyId,
  Haircut,
  HaircutInput,
  LabView,
  MetricsInput,
  NoiseSearch,
  OverfitInput,
  ResampleMode,
  ResampleResult,
  SharpeBand,
  SharpeTest,
  TrackInput,
  TrackRecordInput,
  TrackResult,
  TradePath,
  TurnoverCost,
  TurnoverInput,
  WindowKind,
  WindowRow,
  WindowSegment,
  WindowTick,
} from '@/app/(es)/backtesting/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem, StatTone } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import { deviation, maxDrawdown, mean } from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYear,
  formatYears,
} from '@/lib/format/utils'
import { gaussian, quantile, seedFrom, seeded, shuffle } from '@/lib/sim/random'

/* ── helpers ── */

/** Caches a pure builder by its arguments, so slider drags reuse earlier runs. */
const remember = <Args extends (string | number | boolean)[], Value>(
  build: (...args: Args) => Value,
) => {
  const cache = new Map<string, Value>()
  return (...args: Args): Value => {
    const key = args.join('|')
    const hit = cache.get(key)
    if (hit !== undefined) return hit
    const value = build(...args)
    cache.set(key, value)
    return value
  }
}

/** Bisection for an increasing function: the x in [low, high] where it crosses zero. */
const solveIncreasing = (
  target: (x: number) => number,
  low: number,
  high: number,
) => {
  let below = low
  let above = high
  for (let step = 0; step < SOLVER_STEPS; step++) {
    const middle = (below + above) / 2
    if (target(middle) < 0) below = middle
    else above = middle
  }
  return (below + above) / 2
}

export const signTone = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

const formatR = (value: number, digits = 1) => `${formatNumber(value, digits)}R`

/** "2 años" for whole years, "2,6 años" otherwise. */
const formatYearsFine = (value: number) =>
  Number.isInteger(value)
    ? formatYears(value)
    : `${formatNumber(value, 1)} años`

const formatRatio = (value: number) =>
  Number.isFinite(value) ? formatNumber(value, 2) : 'Sin pérdidas'

/* ── the normal distribution ── */

/**
 * Complementary error function (the Chebyshev fit in Numerical Recipes,
 * relative error below 1.2e-7 everywhere).
 */
const erfc = (x: number) => {
  const z = Math.abs(x)
  const t = 1 / (1 + 0.5 * z)
  const tail =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t *
                              (-1.13520398 +
                                t *
                                  (1.48851587 +
                                    t * (-0.82215223 + t * 0.17087277)))))))),
    )
  return x >= 0 ? tail : 2 - tail
}

/** Φ: the chance that a standard normal draw falls below x. */
export const normalCdf = (x: number) => 0.5 * erfc(-x / Math.SQRT2)

/** 1 − Φ(x), without the cancellation of subtracting from one. */
const upperTail = (x: number) => 0.5 * erfc(x / Math.SQRT2)

/* Acklam's rational approximation of Φ⁻¹, relative error below 1.2e-9. */
const ACKLAM_A = [
  -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
  1.38357751867269e2, -3.066479806614716e1, 2.506628277459239,
]
const ACKLAM_B = [
  -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
  6.680131188771972e1, -1.328068155288572e1, 1,
]
const ACKLAM_C = [
  -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
  -2.549732539343734, 4.374664141464968, 2.938163982698783,
]
const ACKLAM_D = [
  7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
  3.754408661907416, 1,
]
const ACKLAM_LOW = 0.02425

const horner = (coefficients: number[], x: number) =>
  coefficients.reduce((sum, coefficient) => sum * x + coefficient, 0)

/** Φ⁻¹: the x below which a standard normal draw falls with probability p. */
export const normalQuantile = (p: number): number => {
  if (p <= 0) return -Infinity
  if (p >= 1) return Infinity
  if (p > 1 - ACKLAM_LOW) return -normalQuantile(1 - p)
  if (p < ACKLAM_LOW) {
    const q = Math.sqrt(-2 * Math.log(p))
    return horner(ACKLAM_C, q) / horner(ACKLAM_D, q)
  }
  const q = p - 0.5
  const r = q * q
  return (horner(ACKLAM_A, r) * q) / horner(ACKLAM_B, r)
}

/* ── how good the best of N lucky tries looks ── */

/**
 * Expected maximum of N independent standard normal draws, the approximation
 * in Bailey, Borwein, López de Prado and Zhu (2014).
 */
export const expectedMaximum = (trials: number) =>
  trials <= 1
    ? 0
    : -(1 - EULER_GAMMA) * normalQuantile(1 / trials) -
      EULER_GAMMA * normalQuantile(1 / (trials * Math.E))

/** Expected best annual Sharpe of N strategies with no edge, over this many years. */
export const luckySharpe = (trials: number, years: number) =>
  expectedMaximum(trials) / Math.sqrt(years)

/** Minimum backtest length, in years, so N lucky tries do not reach this Sharpe. */
export const minBacktestYears = (trials: number, sharpe: number) =>
  (expectedMaximum(trials) / sharpe) ** 2

/** How many lucky tries it takes for the best to reach this Sharpe over these years. */
export const trialsForSharpe = (years: number, sharpe: number) =>
  Math.exp(
    solveIncreasing(
      (logTrials) =>
        expectedMaximum(Math.exp(logTrials)) - sharpe * Math.sqrt(years),
      0,
      Math.log(1e12),
    ),
  )

/** Trial counts as the prose quotes them: units below 100, tens above. */
export const roundTrials = (trials: number) =>
  trials < 100 ? Math.round(trials) : Math.round(trials / 10) * 10

/* ── Sharpe ratio statistics (Bailey and López de Prado) ── */

const shapeTerm = (sharpe: number, skew: number, kurtosis: number) =>
  1 - skew * sharpe + ((kurtosis - 1) / 4) * sharpe ** 2

/** Standard error of a per-period Sharpe ratio measured on normal returns. */
export const sharpeStandardError = (sharpe: number, observations: number) =>
  Math.sqrt((1 + sharpe ** 2 / 2) / (observations - 1))

/** Probabilistic Sharpe ratio: the chance the true Sharpe beats the threshold. */
export const probabilisticSharpe = ({
  sharpe,
  threshold,
  observations,
  skew,
  kurtosis,
}: SharpeTest) =>
  normalCdf(
    ((sharpe - threshold) * Math.sqrt(observations - 1)) /
      Math.sqrt(shapeTerm(sharpe, skew, kurtosis)),
  )

/** The per-period Sharpe the best of N trials reaches by luck. */
export const deflationThreshold = ({
  trials,
  variance,
  periodsPerYear,
}: Pick<DeflationInput, 'trials' | 'variance' | 'periodsPerYear'>) =>
  Math.sqrt(variance / periodsPerYear) * expectedMaximum(trials)

/** Deflated Sharpe ratio: the probabilistic Sharpe measured against the luck of the search. */
export const deflatedSharpe = (input: DeflationInput) =>
  probabilisticSharpe({
    sharpe: input.sharpe / Math.sqrt(input.periodsPerYear),
    threshold: deflationThreshold(input),
    observations: input.observations,
    skew: input.skew,
    kurtosis: input.kurtosis,
  })

/** Minimum track record length, in observations. Infinity when the Sharpe does not beat the threshold. */
export const minTrackRecord = ({
  sharpe,
  threshold,
  alpha,
  skew,
  kurtosis,
  periodsPerYear,
}: TrackRecordInput) => {
  const perPeriod = sharpe / Math.sqrt(periodsPerYear)
  const gap = perPeriod - threshold / Math.sqrt(periodsPerYear)
  if (gap <= 0) return Infinity
  return (
    1 +
    shapeTerm(perPeriod, skew, kurtosis) *
      (normalQuantile(1 - alpha) / gap) ** 2
  )
}

export const minTrackYears = (input: TrackRecordInput) =>
  minTrackRecord(input) / input.periodsPerYear

/** Chance that at least one of N independent tests passes by luck. */
export const multipleTestP = (pValue: number, tests: number) =>
  -Math.expm1(tests * Math.log1p(-pValue))

/** Harvey and Liu's haircut with independent tests, on normal t-statistics. */
export const haircutSharpe = ({
  sharpe,
  observations,
  periodsPerYear,
  tests,
}: HaircutInput): Haircut => {
  const tStat = (sharpe / Math.sqrt(periodsPerYear)) * Math.sqrt(observations)
  const pSingle = 2 * upperTail(tStat)
  const pMultiple = multipleTestP(pSingle, tests)
  const tAdjusted = pMultiple >= 1 ? 0 : -normalQuantile(pMultiple / 2)
  return {
    tStat,
    pSingle,
    pMultiple,
    sharpe: Math.max(
      0,
      (tAdjusted / Math.sqrt(observations)) * Math.sqrt(periodsPerYear),
    ),
  }
}

export const combinations = (items: number, chosen: number) => {
  let count = 1
  for (let index = 1; index <= chosen; index++)
    count = (count * (items - chosen + index)) / index
  return Math.round(count)
}

/* ── the metrics lab ── */

export const equityPath = (returns: number[], start: number) =>
  returns.reduce(
    (path, value) => [...path, path[path.length - 1] * (1 + value)],
    [start],
  )

/** One sample of trades: the real edge plus normal noise, seeded by the sample number. */
export const sampleTrades = (input: MetricsInput, sample: number) => {
  const random = seeded(METRICS_SEED + sample * METRICS_SEED_STEP)
  return Array.from({ length: input.trades }, () =>
    Math.max(WORST_TRADE, input.edge + input.volatility * gaussian(random)),
  )
}

const sum = (values: number[]) =>
  values.reduce((total, value) => total + value, 0)

/** The usual report of a backtest, with no risk-free rate and a minimum acceptable return of zero. */
export const backtestMetrics = (
  returns: number[],
  tradesPerYear: number,
): BacktestMetrics => {
  const path = equityPath(returns, 1)
  const years = returns.length / tradesPerYear
  const average = mean(returns)
  const spread = deviation(returns)
  const downside = Math.sqrt(
    mean(returns.map((value) => Math.min(0, value) ** 2)),
  )
  const won = sum(returns.filter((value) => value > 0))
  const lost = -sum(returns.filter((value) => value < 0))
  const scale = Math.sqrt(tradesPerYear)
  return {
    cagr: years > 0 ? path[path.length - 1] ** (1 / years) - 1 : 0,
    volatility: spread * scale,
    sharpe: spread > 0 ? (average / spread) * scale : 0,
    sortino: downside > 0 ? (average / downside) * scale : Infinity,
    maxDrawdown: Math.abs(maxDrawdown(path).depth),
    profitFactor: lost > 0 ? won / lost : Infinity,
    expectancy: average,
    winRate:
      returns.length > 0
        ? returns.filter((value) => value > 0).length / returns.length
        : 0,
    trades: returns.length,
  }
}

/** Where the measured annual Sharpe falls nine times out of ten, for the true edge. */
export const sharpeBand = (input: MetricsInput): SharpeBand => {
  const perTrade = input.volatility > 0 ? input.edge / input.volatility : 0
  const half =
    normalQuantile(0.5 + SHARPE_BAND_COVERAGE / 2) *
    sharpeStandardError(perTrade, input.trades)
  const scale = Math.sqrt(METRICS_TRADES_PER_YEAR)
  return {
    trueSharpe: perTrade * scale,
    low: (perTrade - half) * scale,
    high: (perTrade + half) * scale,
  }
}

const metricsStats = (
  metrics: BacktestMetrics,
  band: SharpeBand,
): StatItem[] => [
  {
    id: 'cagr',
    label: 'Crecimiento anual compuesto',
    value: formatSignedPercent(metrics.cagr, 1),
    tone: signTone(metrics.cagr),
  },
  {
    id: 'volatilidad',
    label: 'Volatilidad anual',
    value: formatPercent(metrics.volatility, 1),
  },
  {
    id: 'sharpe',
    label: 'Sharpe medido',
    value: formatNumber(metrics.sharpe, 2),
    hint: `El real es ${formatNumber(band.trueSharpe, 2)}`,
    tone: 'accent',
  },
  {
    id: 'sortino',
    label: 'Sortino',
    value: formatRatio(metrics.sortino),
  },
  {
    id: 'caida',
    label: 'Caída máxima',
    value: formatPercent(metrics.maxDrawdown, 1),
  },
  {
    id: 'factor',
    label: 'Factor de beneficio',
    value: formatRatio(metrics.profitFactor),
  },
  {
    id: 'esperanza',
    label: 'Esperanza por operación',
    value: formatSignedPercent(metrics.expectancy, 2),
    tone: signTone(metrics.expectancy),
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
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
    reading: `Con una ventaja real de ${formatPercent(input.edge, 2)} por operación y una variación típica de ${formatPercent(input.volatility, 1)}, el Sharpe real es ${formatNumber(band.trueSharpe, 2)}. En ${formatNumber(input.trades)} operaciones, unos ${formatYearsFine(years)} de prueba, el Sharpe medido cae entre ${formatNumber(band.low, 2)} y ${formatNumber(band.high, 2)} nueve de cada diez veces. Esta muestra dio ${formatNumber(metrics.sharpe, 2)}.`,
    label: `Valor de una cuenta de ejemplo que empieza en ${formatNumber(METRICS_START)} y hace ${formatNumber(input.trades)} operaciones con una ventaja real de ${formatPercent(input.edge, 2)} cada una. Termina en ${formatNumber(path[path.length - 1], 1)}.`,
  }
}

export const metricsCaption = () =>
  `Datos de ejemplo. Cada operación usa toda la cuenta y rinde la ventaja real más un ruido normal con la variación elegida. Para pasar a años se suponen ${formatNumber(METRICS_TRADES_PER_YEAR)} operaciones al año y una tasa de referencia de cero.`

export const persistenceData = (): ChartDatum[] =>
  PERSISTENCE.map((item) => ({ label: item.label, share: item.share }))

/** The Quantopian persistence chart, with its description for assistive tech. */
export const persistenceView = () => ({
  data: persistenceData(),
  label: `Parte de la variación fuera de la muestra que explicó el valor del backtest. ${PERSISTENCE.map((item) => `${item.label}: ${formatPercent(item.share, item.share < 0.02 ? 1 : 0)}.`).join(' ')}`,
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

const annualSharpe = (returns: number[], periodsPerYear: number) => {
  const spread = deviation(returns)
  return spread > 0 ? (mean(returns) / spread) * Math.sqrt(periodsPerYear) : 0
}

const noiseReturns = (seed: number, months: number) => {
  const random = seeded(seed)
  return Array.from(
    { length: months },
    () => OVERFIT_MONTHLY_VOLATILITY * gaussian(random),
  )
}

/** N variants with no edge, the best chosen on the first years and followed after. */
const buildSearch = (
  trials: number,
  years: number,
  sample: number,
): NoiseSearch => {
  const months = years * MONTHS_PER_YEAR
  const base = OVERFIT_SEED + sample * OVERFIT_SEED_STEP
  let best = -Infinity
  let bestSeed = base
  for (let trial = 0; trial < trials; trial++) {
    const sharpe = annualSharpe(
      noiseReturns(base + trial, months),
      MONTHS_PER_YEAR,
    )
    if (sharpe > best) {
      best = sharpe
      bestSeed = base + trial
    }
  }
  const returns = noiseReturns(
    bestSeed,
    months + OVERFIT_TEST_YEARS * MONTHS_PER_YEAR,
  )
  return {
    inSample: best,
    outOfSample: annualSharpe(returns.slice(months), MONTHS_PER_YEAR),
    path: equityPath(returns, OVERFIT_START),
    months,
  }
}

const cachedSearch = remember(buildSearch)

export const noiseSearch = (trials: number, years: number, sample: number) =>
  cachedSearch(trials, years, sample)

/** The deflated Sharpe of an advertised result that came out of this search, on daily data. */
export const advertisedDeflation = (input: OverfitInput) =>
  deflatedSharpe({
    sharpe: input.reported,
    trials: input.trials,
    variance: 1 / input.years,
    observations: input.years * DAYS_PER_YEAR,
    skew: NORMAL_SKEW,
    kurtosis: NORMAL_KURTOSIS,
    periodsPerYear: DAYS_PER_YEAR,
  })

const variantsText = (trials: number) =>
  trials === 1 ? 'una sola variante' : `${formatNumber(trials)} variantes`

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
        label: 'Mejor Sharpe esperado por suerte',
        value: formatNumber(lucky, 2),
      },
      {
        id: 'elegida',
        label: 'La mejor de esta búsqueda',
        value: formatNumber(search.inSample, 2),
        tone: 'accent',
      },
      {
        id: 'despues',
        label: `La misma, en los ${formatNumber(OVERFIT_TEST_YEARS)} años siguientes`,
        value: formatNumber(search.outOfSample, 2),
        tone: signTone(search.outOfSample),
      },
      {
        id: 'deflactado',
        label: 'Sharpe deflactado del anuncio',
        value: formatPercent(deflated, 1),
        tone: passes ? 'good' : 'bad',
      },
    ],
    reading: `Con ${variantsText(input.trials)} sin ventaja y ${formatYears(input.years)} de datos, lo esperable es que la mejor muestre un Sharpe cercano a ${formatNumber(lucky, 2)} por pura suerte. En esta búsqueda la mejor mostró ${formatNumber(search.inSample, 2)} y, en los ${formatNumber(OVERFIT_TEST_YEARS)} años siguientes, ${formatNumber(search.outOfSample, 2)}. Un anuncio con un Sharpe de ${formatNumber(input.reported, 2)} que salió de una búsqueda así tiene un Sharpe deflactado de ${formatPercent(deflated, 1)}: ${passes ? 'pasa' : 'no pasa'} la prueba de ${formatPercent(DSR_CONFIDENCE, 0)}.`,
    label: `Valor mes a mes de una cuenta que sigue a la mejor de ${variantsText(input.trials)} sin ventaja, durante los ${formatYears(input.years)} en que se eligió y los ${formatNumber(OVERFIT_TEST_YEARS)} años siguientes.`,
  }
}

export const overfitCaption = () =>
  `Datos de ejemplo. Cada variante gana o pierde al azar cada mes, sin relación con las demás, con una volatilidad mensual de ${formatPercent(OVERFIT_MONTHLY_VOLATILITY, 0)} y ninguna ventaja. El mejor Sharpe esperado sale de la fórmula de Bailey y otros, y el deflactado, de la de Bailey y López de Prado, con datos diarios y rendimientos normales.`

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

export const scoreAnswer = (score: DrillScore, isRight: boolean) => ({
  right: score.right + (isRight ? 1 : 0),
  total: score.total + 1,
  streak: isRight ? score.streak + 1 : 0,
})

export const drillStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Caso',
    value: `${formatNumber(((turn - 1) % DATA_CASES.length) + 1)} de ${formatNumber(DATA_CASES.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${formatNumber(score.right)} de ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: FlawId | null) => {
  if (picked === null) return ''
  return picked === round.item.flaw
    ? `Correcto. ${round.item.explanation}`
    : `Es «${flawName(round.item.flaw)}». ${round.item.explanation}`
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

/** Colones to dollars and back at the bank's two prices. */
export const bankRoundTrip = () => 1 - BANK_RATES.buy / BANK_RATES.sell

export const turnoverCost = (
  input: TurnoverInput,
  mode: CurrencyMode,
): TurnoverCost => {
  const commissionShare =
    input.account > 0 ? input.commission / input.account : 0
  const perOrder = commissionShare + input.spread
  const roundTrip = 2 * perOrder
  const currencyYear = mode === 'colones' ? bankRoundTrip() : 0
  const commissionYear = 2 * input.trips * commissionShare
  const spreadYear = 2 * input.trips * input.spread
  const totalYear = commissionYear + spreadYear + currencyYear
  const room = input.edge - currencyYear
  return {
    perOrder,
    roundTrip,
    commissionYear,
    spreadYear,
    currencyYear,
    totalYear,
    net: input.edge - totalYear,
    breakEven: room <= 0 ? null : roundTrip > 0 ? room / roundTrip : Infinity,
    monthlyTurnover: input.trips / MONTHS_PER_YEAR,
  }
}

const breakEvenValue = (breakEven: number | null) =>
  breakEven === null
    ? 'Ninguna'
    : Number.isFinite(breakEven)
      ? formatNumber(breakEven, 1)
      : 'Sin límite'

const breakEvenSentence = (breakEven: number | null) =>
  breakEven === null
    ? ' Ni sin operar alcanza: el cambio de moneda ya se come la ventaja.'
    : Number.isFinite(breakEven)
      ? ` La ventaja alcanza para ${formatNumber(breakEven, 1)} vueltas al año, una rotación de ${formatPercent(breakEven / MONTHS_PER_YEAR, 0)} al mes; con más, el resultado queda negativo.`
      : ' Sin comisión ni diferencial, ninguna cantidad de vueltas se come la ventaja; en la realidad siempre hay alguno.'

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
        label: 'Costo por vuelta',
        value: formatPercent(cost.roundTrip, 2),
      },
      {
        id: 'anual',
        label: 'Costos al año',
        value: formatPercent(cost.totalYear, 1),
      },
      {
        id: 'neto',
        label: 'Resultado neto al año',
        value: formatSignedPercent(cost.net, 1),
        tone: signTone(cost.net),
      },
      {
        id: 'equilibrio',
        label: 'Vueltas para quedar en cero',
        value: breakEvenValue(cost.breakEven),
      },
    ],
    reading: `Cada vuelta cuesta ${formatPercent(cost.roundTrip, 2)} de lo invertido: dos órdenes con una comisión de ${formatDollars(input.commission, 2)} sobre ${formatDollars(input.account)} y ${formatPercent(input.spread, 2)} de diferencial y deslizamiento en cada una. Con ${formatNumber(input.trips)} vueltas al año, los costos suman ${formatPercent(cost.totalYear, 1)} y el resultado neto queda en ${formatSignedPercent(cost.net, 1)}, frente a una ventaja bruta de ${formatPercent(input.edge, 1)}.${mode === 'colones' ? ` De esos costos, ${formatPercent(cost.currencyYear, 1)} es el cambio de colones a dólares y de vuelta.` : ''}${breakEvenSentence(cost.breakEven)}`,
    label: `Resultado anual después de costos según las vueltas al año, de 0 a ${formatNumber(TURNOVER_MAX_TRIPS)}, frente a una ventaja bruta de ${formatPercent(input.edge, 1)}.`,
  }
}

export const turnoverCaption = () =>
  `Cálculo simple, sin interés compuesto. Cada vuelta compra y vende toda la cuenta. El cambio de colones usa los precios aproximados de compra y de venta del Banco Nacional y el Banco de Costa Rica el ${formatDate(BANK_RATES.date)}, según El Observador.`

export const costRows = (): CompareRow[] => [
  {
    id: 'banco',
    label: 'Colones a dólares y de vuelta, banco público',
    cells: {
      costo: `Cerca de ${formatPercent(bankRoundTrip(), 1)}`,
      como: `Ida y vuelta: el banco vendía a unos ${formatColones(BANK_RATES.sell)} y compraba a unos ${formatColones(BANK_RATES.buy)}.`,
      fecha: formatDate(BANK_RATES.date),
    },
  },
  {
    id: 'minimo',
    label: `Comisión mínima de ${formatDollars(IBKR_MIN_ORDER)} en IBKR`,
    cells: {
      costo: formatPercent(IBKR_MIN_ORDER / SMALL_ORDER, 0),
      como: `Por orden de ${formatDollars(SMALL_ORDER)}; el doble en ida y vuelta.`,
      fecha: formatDate(IBKR_DATE),
    },
  },
  {
    id: 'ivv',
    label: 'Diferencial de IVV',
    cells: {
      costo: formatPercent(ETF_SPREADS.ivv, 2),
      como: 'Mediana de 30 días.',
      fecha: formatDate(ETF_SPREADS.date),
    },
  },
  {
    id: 'ilf',
    label: 'Diferencial de ILF',
    cells: {
      costo: formatPercent(ETF_SPREADS.ilf, 2),
      como: 'Mediana de 30 días.',
      fecha: formatDate(ETF_SPREADS.date),
    },
  },
  {
    id: 'binance',
    label: 'Binance al contado, nivel inicial',
    cells: {
      costo: formatPercent(CRYPTO_TAKER.binance, 2),
      como: 'Por orden que toma liquidez.',
      fecha: formatDate(CRYPTO_TAKER.date),
    },
  },
  {
    id: 'kraken',
    label: 'Kraken Pro al contado, nivel inicial',
    cells: {
      costo: formatPercent(CRYPTO_TAKER.kraken, 2),
      como: 'Por orden que toma liquidez.',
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

/** One example record of trades in R, seeded by the story number. */
export const tradeHistory = (story: number) => {
  const random = seeded(BOOTSTRAP_SEED + story * BOOTSTRAP_SEED_STEP)
  const { trades, winRate, win, loss, cost } = BOOTSTRAP_HISTORY
  return Array.from(
    { length: trades },
    () => (random() < winRate ? win : loss) - cost,
  )
}

/** Deepest fall, total and longest losing run of a sequence of trades in R. */
export const tradePath = (trades: number[]): TradePath => {
  let equity = 0
  let peak = 0
  let drawdown = 0
  let run = 0
  let streak = 0
  for (const trade of trades) {
    equity += trade
    peak = Math.max(peak, equity)
    drawdown = Math.max(drawdown, peak - equity)
    run = trade < 0 ? run + 1 : 0
    streak = Math.max(streak, run)
  }
  return { drawdown, total: equity, streak }
}

const ascending = (values: number[]) => [...values].sort((a, b) => a - b)

const buildResamples = (story: number, mode: ResampleMode): ResampleResult => {
  const history = tradeHistory(story)
  const random = seeded(
    BOOTSTRAP_SEED * 31 +
      story * BOOTSTRAP_SEED_STEP +
      (mode === 'reponer' ? 1 : 0),
  )
  const paths = Array.from({ length: BOOTSTRAP_RESAMPLES }, () =>
    tradePath(
      mode === 'barajar'
        ? shuffle(history, random)
        : history.map(() => history[Math.floor(random() * history.length)]),
    ),
  )
  return {
    historical: tradePath(history),
    drawdowns: ascending(paths.map((path) => path.drawdown)),
    totals: ascending(paths.map((path) => path.total)),
    streaks: ascending(paths.map((path) => path.streak)),
  }
}

const cachedResamples = remember(buildResamples)

export const resampleTrades = (story: number, mode: ResampleMode) =>
  cachedResamples(story, mode)

/** Share of resamples whose deepest fall lands in each bin; the historical one is highlighted. */
export const drawdownHistogram = (result: ResampleResult): ChartDatum[] => {
  const top = Math.max(
    result.drawdowns[result.drawdowns.length - 1] ?? 0,
    result.historical.drawdown,
  )
  const bins = Math.max(1, Math.ceil(top / BOOTSTRAP_BIN))
  const inBin = (value: number, index: number) =>
    value >= index * BOOTSTRAP_BIN &&
    (value < (index + 1) * BOOTSTRAP_BIN || index === bins - 1)
  return Array.from({ length: bins }, (_, index) => ({
    tramo: `${formatNumber(index * BOOTSTRAP_BIN)}–${formatNumber((index + 1) * BOOTSTRAP_BIN)}R`,
    share:
      result.drawdowns.filter((value) => inBin(value, index)).length /
      result.drawdowns.length,
    fill: inBin(result.historical.drawdown, index)
      ? CHART_COLORS.signal
      : CHART_COLORS.muted,
  }))
}

const resampleSentence = (result: ResampleResult, mode: ResampleMode) =>
  mode === 'barajar'
    ? `Las mismas ${formatNumber(BOOTSTRAP_HISTORY.trades)} operaciones en otro orden terminan siempre en ${formatR(result.historical.total)}, pero su caída máxima va de ${formatR(quantile(result.drawdowns, 0.05))} a ${formatR(quantile(result.drawdowns, 0.95))} en 9 de cada 10 historias.`
    : `Sacando operaciones con reposición también cambia el total: en 9 de cada 10 historias quedó entre ${formatR(quantile(result.totals, 0.05))} y ${formatR(quantile(result.totals, 0.95))}, y la caída máxima entre ${formatR(quantile(result.drawdowns, 0.05))} y ${formatR(quantile(result.drawdowns, 0.95))}.`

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
        label: 'Caída máxima de la historia',
        value: formatR(result.historical.drawdown),
        tone: 'accent',
      },
      {
        id: 'mediana',
        label: 'Mediana de las remuestreadas',
        value: formatR(quantile(result.drawdowns, 0.5)),
      },
      {
        id: 'extrema',
        label: 'Una de cada 20 pasa de',
        value: formatR(quantile(result.drawdowns, 0.95)),
        tone: 'bad',
      },
      {
        id: 'peores',
        label: 'Historias con una caída mayor',
        value: formatPercent(deeper, 0),
      },
    ],
    reading: `${resampleSentence(result, mode)} La racha perdedora más larga tuvo una mediana de ${formatNumber(quantile(result.streaks, 0.5))} operaciones y llegó a ${formatNumber(quantile(result.streaks, 0.95))} o más en una de cada 20 historias. La historia original tuvo una caída de ${formatR(result.historical.drawdown)} y una racha de ${formatNumber(result.historical.streak)}.`,
    label: `Histograma de la caída máxima en ${formatNumber(BOOTSTRAP_RESAMPLES)} historias remuestreadas de ${formatNumber(BOOTSTRAP_HISTORY.trades)} operaciones. La barra resaltada contiene la caída de la historia original, ${formatR(result.historical.drawdown)}.`,
  }
}

export const bootstrapCaption = () =>
  `Datos de ejemplo: ${formatNumber(BOOTSTRAP_HISTORY.trades)} operaciones que ganan ${formatR(BOOTSTRAP_HISTORY.win, 0)} con una probabilidad de ${formatPercent(BOOTSTRAP_HISTORY.winRate, 0)} y, si no, pierden ${formatR(-BOOTSTRAP_HISTORY.loss, 0)}, con un costo de ${formatR(BOOTSTRAP_HISTORY.cost)} cada una, y ${formatNumber(BOOTSTRAP_RESAMPLES)} historias remuestreadas. La barra resaltada es la de la historia original. Remuestrear operaciones sueltas supone que no dependen unas de otras.`

/* ── the walk-forward diagram ── */

/** Position on the timeline, rounded so the style string stays short. */
const toPercent = (years: number) =>
  `${Math.round((years / WALK_SPAN) * 10000) / 100}%`

const segment = (
  row: string,
  kind: WindowKind,
  from: number,
  to: number,
): WindowSegment => ({
  id: `${row}-${kind}`,
  className: WALK_KINDS.find((item) => item.id === kind)?.className ?? '',
  style: { left: toPercent(from), width: toPercent(to - from) },
})

/** Five rolling windows that tune, drop a gap and test, then the final reserve. */
export const walkRows = (): WindowRow[] => [
  ...Array.from({ length: WALK_FOLDS }, (_, fold) => {
    const id = `ventana-${fold + 1}`
    const start = fold * WALK_TEST
    const trainEnd = start + WALK_TRAIN
    const testStart = trainEnd + WALK_GAP
    return {
      id,
      label: `Ventana ${formatNumber(fold + 1)}`,
      segments: [
        segment(id, 'entrenar', start, trainEnd),
        segment(id, 'descartar', trainEnd, testStart),
        segment(id, 'probar', testStart, testStart + WALK_TEST),
      ],
    }
  }),
  {
    id: 'reserva',
    label: 'Al final',
    segments: [
      segment(
        'reserva',
        'reserva',
        (WALK_FOLDS - 1) * WALK_TEST + WALK_TRAIN + WALK_GAP + WALK_TEST,
        WALK_SPAN,
      ),
    ],
  },
]

export const walkTicks = (): WindowTick[] =>
  Array.from({ length: WALK_SPAN / WALK_TICK_STEP + 1 }, (_, index) => {
    const year = index * WALK_TICK_STEP
    return {
      id: `anio-${year}`,
      label: formatNumber(year),
      style: { left: toPercent(year) },
    }
  })

export const walkLabel = () =>
  `Esquema de ${formatNumber(WALK_FOLDS)} ventanas sobre ${formatNumber(WALK_SPAN)} años de datos de ejemplo. Cada ventana afina la regla con ${formatNumber(WALK_TRAIN, 2)} años, descarta los ${formatNumber(WALK_GAP * MONTHS_PER_YEAR)} meses siguientes, prueba el año que sigue y avanza un año. El último año queda como reserva final.`

/** Everything the walk-forward figure draws, built on the server. */
export const walkDiagram = () => ({
  rows: walkRows(),
  ticks: walkTicks(),
  label: walkLabel(),
  caption: `Esquema con ${formatNumber(WALK_SPAN)} años de datos de ejemplo. Los meses descartados separan lo que se usó para afinar de lo que se usa para probar. La reserva final no se mira hasta terminar.`,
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

export const confidenceOf = (id: ConfidenceId): Confidence =>
  CONFIDENCE_OPTIONS.find((option) => option.value === id) ??
  CONFIDENCE_OPTIONS[1]

/** Smallest annual Sharpe a history of this length can show to be above zero; null if none can. */
export const provableSharpe = (
  years: number,
  shape: Omit<TrackRecordInput, 'sharpe' | 'threshold'>,
) => {
  const shortfall = (sharpe: number) =>
    years - minTrackYears({ ...shape, sharpe, threshold: 0 })
  const high = 10
  if (shortfall(high) < 0) return null
  return solveIncreasing(shortfall, 0.001, high)
}

export const trackRecord = (
  input: TrackInput,
  frequencyId: FrequencyId,
  confidenceId: ConfidenceId,
): TrackResult => {
  const frequency = frequencyOf(frequencyId)
  const confidence = confidenceOf(confidenceId)
  const shape = {
    alpha: confidence.alpha,
    skew: input.skew,
    kurtosis: input.kurtosis,
    periodsPerYear: frequency.periodsPerYear,
  }
  const observations = minTrackRecord({
    ...shape,
    sharpe: input.sharpe,
    threshold: 0,
  })
  return {
    observations,
    years: observations / frequency.periodsPerYear,
    probability: probabilisticSharpe({
      sharpe: input.sharpe / Math.sqrt(frequency.periodsPerYear),
      threshold: 0,
      observations: input.years * frequency.periodsPerYear,
      skew: input.skew,
      kurtosis: input.kurtosis,
    }),
    provable: provableSharpe(input.years, shape) ?? Infinity,
    frequency,
    confidence,
  }
}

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
    sharpe: `Usted: ${formatNumber(input.sharpe, 2)}`,
    years: result.years,
    fill: CHART_COLORS.signal,
  },
]

const provableText = (provable: number) =>
  Number.isFinite(provable) ? formatNumber(provable, 2) : 'Ninguno'

export const trackRecordLab = (
  input: TrackInput,
  frequencyId: FrequencyId,
  confidenceId: ConfidenceId,
): LabView => {
  const result = trackRecord(input, frequencyId, confidenceId)
  const needed = 1 - result.confidence.alpha
  const provable = Number.isFinite(result.provable)
    ? `en ese plazo, solo un Sharpe medido de ${formatNumber(result.provable, 2)} o más pasaría la prueba`
    : 'con esa forma de rendimientos, ningún Sharpe pasaría la prueba en ese plazo'

  return {
    data: trackBars(input, result),
    series: TRACK_SERIES,
    stats: [
      {
        id: 'necesario',
        label: 'Historial necesario',
        value: `${formatNumber(result.years, 1)} años`,
        tone: 'accent',
      },
      {
        id: 'observaciones',
        label: 'Observaciones necesarias',
        value: `${formatNumber(Math.ceil(result.observations))} ${result.frequency.unit}`,
      },
      {
        id: 'probabilidad',
        label: `Confianza con ${formatYears(input.years)}`,
        value: formatPercent(result.probability, 1),
        hint: `Hace falta ${formatPercent(needed, 0)}`,
        tone: result.probability >= needed ? 'good' : 'bad',
      },
      {
        id: 'demostrable',
        label: `Sharpe mínimo para pasar con ${formatYears(input.years)}`,
        value: provableText(result.provable),
      },
    ],
    reading: `Con datos ${result.frequency.adjective} y esa forma de rendimientos, un Sharpe anual de ${formatNumber(input.sharpe, 2)} necesita ${formatNumber(result.years, 1)} años de historial para descartar, con ${formatPercent(needed, 0)} de confianza, que el Sharpe real sea 0. Con ${formatYears(input.years)} de historial, la probabilidad de que sea mayor que 0 es de ${formatPercent(result.probability, 1)}; ${provable}.`,
    label: `Años de datos ${result.frequency.adjective} que hacen falta para demostrar, con ${formatPercent(needed, 0)} de confianza, que el Sharpe real es mayor que 0, para Sharpe anuales de ${TRACK_REFERENCE_SHARPES.map((sharpe) => formatNumber(sharpe, 2)).join(', ')} y el elegido, ${formatNumber(input.sharpe, 2)}, que necesita ${formatNumber(result.years, 1)} años.`,
  }
}

export const trackCaption = () =>
  'Supone que el Sharpe medido es el real y que la asimetría y la curtosis se estimaron con muchos datos; con menos de unas 30 observaciones, la aproximación pierde validez. Fórmula del historial mínimo de Bailey y López de Prado.'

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
