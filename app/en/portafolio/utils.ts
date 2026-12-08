import {
  BEHAVIOUR_FACTS,
  CONCENTRATION_FACTS,
  CORRELATION_BASE,
  COST_LEVELS,
  COST_PLAN,
  CREDIT_IN_DOLLARS,
  CRISIS_FACTS,
  DIAL_STEPS,
  DRIFT_AMOUNT,
  DRIFT_STARTS,
  ENTRY_AMOUNT,
  ENTRY_EXAMPLE,
  ENTRY_FACTS,
  EXCHANGE_FACTS,
  FIRST_YEAR,
  LAST_YEAR,
  LENS_AMOUNT,
  LENS_YEARS,
  LONG_RUN_FACTS,
  MIRROR_UNTESTED,
  MIX_EXAMPLE,
  PERIODS,
  ROP_FACTS,
  VOLUNTARY_FACTS,
} from '@/app/(es)/portafolio/constants'
import type {
  AllocationFacts,
  BalanceFacts,
  BehaviourFacts,
  BuilderView,
  ContributionFacts,
  CorrelationView,
  CurrencyInput,
  CurrencyView,
  DialView,
  DiversificationFacts,
  DriftInput,
  DriftRun,
  DriftView,
  EntryAssetId,
  EntryInput,
  EntryRecord,
  EntryRun,
  EntryView,
  EquityId,
  GoalsFacts,
  MirrorAnswers,
  MirrorDimension,
  MirrorLevel,
  MirrorQuestionView,
  MirrorReading,
  MixStats,
  PresetChip,
  RebalanceFacts,
  Weights,
} from '@/app/(es)/portafolio/types'
import {
  assetCorrelation,
  clamp,
  colonReturn,
  costBalance,
  dialWeights,
  driftRun,
  entryRecord,
  entryRun,
  last,
  lastStart,
  mirrorLevel,
  mirrorScore,
  mixReturns,
  mixStats,
  regainYear,
  rowsBetween,
  sameWeights,
  statsOfMix,
  toneOf,
  totalReturn,
} from '@/app/(es)/portafolio/utils'
import {
  ENTRY_ASSETS,
  EQUITY_OPTIONS,
  MIRROR_DIMENSIONS,
  MIRROR_HINTS,
  MIRROR_LEVELS,
  MIRROR_QUESTIONS,
  MIRROR_TEXTS,
  MIX_PRESETS,
  SHORT_LABELS,
} from '@/app/en/portafolio/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { SliderValue, StatItem } from '@/lib/controls/types'
import { firstValue } from '@/lib/controls/utils'
import { COURSE_REVIEWED } from '@/lib/course/constants'
import type { CompareRow } from '@/lib/course/types'
import { ANNUAL_RETURNS, ASSETS_EN } from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import { growthPath, mean } from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYear,
} from '@/lib/format-en/utils'

// The English text of the lesson. The return table, the mixes, the runs and
// the scores come from the Spanish route's utils, so both editions show the
// same numbers.

const LEVEL_ORDER: MirrorLevel[] = ['baja', 'media', 'alta']

/** "$10,000", unsigned: the sentence says which way it went. */
const usd = (value: number, digits = 0) =>
  formatDollars(Math.abs(value), digits)

const wholePercent = (points: number) => formatPercent(points / 100, 0)

/** Exchange rates carry cents: "₡597.34". */
const rateText = (colones: number) => `₡${formatNumber(colones, 2)}`

/** "2.1 points higher" or "2.1 points lower"; tiny gaps read as a tie. */
const pointsApart = (gap: number, more: string, less: string) =>
  Math.abs(gap) < 0.0005
    ? 'almost the same'
    : `${formatNumber(Math.abs(gap) * 100, 1)} points ${gap > 0 ? more : less}`

/* ── correlation chart ── */

/** One bar per asset: how closely its years tracked the S&P 500's. */
export const correlationBars = (): ChartDatum[] =>
  ASSETS_EN.filter((asset) => asset.key !== CORRELATION_BASE).map((asset) => ({
    activo: SHORT_LABELS[asset.key],
    correlacion: assetCorrelation(CORRELATION_BASE, asset.key),
  }))

export const correlationView = (): CorrelationView => {
  const bars = correlationBars()
  const values = bars
    .map((bar) => `${bar.activo} ${formatNumber(Number(bar.correlacion), 2)}`)
    .join(', ')

  return {
    bars,
    label: `Correlation of each asset’s yearly returns with those of the S&P 500, from ${FIRST_YEAR} to ${LAST_YEAR}: ${values}.`,
  }
}

/* ── slider helpers ── */

/** Sliders that hold whole percentages print them as "60%". */
export const percentText = (points: number) => wholePercent(points)

/* ── allocation builder ── */

/** One slider per asset, each bound to the handler that keeps the total at 100. */
export const weightFields = (
  weights: Weights,
  onChange: (key: AssetKey, value: number) => void,
) =>
  ASSETS_EN.map((asset) => ({
    id: asset.key,
    label: asset.label,
    min: 0,
    max: 100,
    step: 1,
    value: weights[asset.key],
    display: wholePercent(weights[asset.key]),
    onChange: (next: SliderValue) => onChange(asset.key, firstValue(next)),
  }))

export const presetChips = (
  weights: Weights,
  onPick: (weights: Weights) => void,
): PresetChip[] =>
  MIX_PRESETS.map((preset) => ({
    id: preset.id,
    label: preset.label,
    isActive: sameWeights(preset.weights, weights),
    onSelect: () => onPick(preset.weights),
  }))

const fallHint = ({ from, to }: MixStats['fall']) =>
  from === null || to === null
    ? 'No year-end close below a high'
    : from === to
      ? `In ${formatYear(from)}, using year-end closes`
      : `From ${formatYear(from)} to ${formatYear(to)}, using year-end closes`

const mixStatItems = (stats: MixStats): StatItem[] => [
  {
    id: 'anualizado',
    label: 'Annualised return',
    value: formatPercent(stats.annualised),
    hint: 'Nominal, in dollars',
  },
  {
    id: 'real',
    label: 'Real return',
    value: formatPercent(stats.real),
    hint: 'After US inflation',
    tone: toneOf(stats.real),
  },
  {
    id: 'volatilidad',
    label: 'Volatility',
    value: formatPercent(stats.volatility),
    hint: 'Deviation of the yearly returns',
  },
  {
    id: 'peor',
    label: 'Worst year',
    value: formatSignedPercent(stats.worst.value / 100),
    hint: formatYear(stats.worst.year),
    tone: toneOf(stats.worst.value),
  },
  {
    id: 'caida',
    label: 'Deepest fall',
    value: formatPercent(stats.fall.depth),
    hint: fallHint(stats.fall),
    tone: toneOf(stats.fall.depth),
  },
  {
    id: 'crecimiento',
    label: '$1 ended at',
    value: formatDollars(stats.growth, 2),
    hint: `From January ${FIRST_YEAR} to December ${LAST_YEAR}`,
  },
]

const mixReading = (weights: Weights, stats: MixStats) => {
  const alone = statsOfMix({ sp500: 100 })
  const summary = `From ${FIRST_YEAR} to ${LAST_YEAR} this mix returned ${formatPercent(stats.annualised)} a year in dollars, ${formatPercent(stats.real)} after US inflation. Its worst year was ${stats.worst.year}, at ${formatSignedPercent(stats.worst.value / 100)}, and it closed in the red in ${stats.negativeYears} of ${stats.years} years.`
  if (weights.sp500 === 100)
    return `${summary} This is the S&P 500 on its own, the benchmark the other mixes are compared against.`
  const returnGap = pointsApart(
    stats.annualised - alone.annualised,
    'higher',
    'lower',
  )
  const worstGap = pointsApart(
    (stats.worst.value - alone.worst.value) / 100,
    'shallower',
    'deeper',
  )
  return `${summary} Compared with the S&P 500 alone, its yearly return was ${returnGap} and its worst year was ${worstGap}.`
}

const describeWeights = (weights: Weights) =>
  ASSETS_EN.filter((asset) => weights[asset.key] > 0)
    .map((asset) => `${wholePercent(weights[asset.key])} ${asset.label}`)
    .join(', ')

/** Everything the allocation builder draws for a set of weights. */
export const buildMix = (weights: Weights): BuilderView => {
  const returns = mixReturns(weights)
  const stats = mixStats(returns)
  const prices = growthPath(ANNUAL_RETURNS.map((row) => row.cpi))

  return {
    slices: ASSETS_EN.filter((asset) => weights[asset.key] > 0).map(
      (asset) => ({
        id: asset.key,
        label: asset.label,
        value: weights[asset.key] / 100,
        color: asset.color,
      }),
    ),
    growth: growthPath(returns).map((value, index) => ({
      year: FIRST_YEAR - 1 + index,
      mezcla: value,
      inflacion: prices[index],
    })),
    stats: mixStatItems(stats),
    reading: mixReading(weights, stats),
    donutLabel: `How the mix is split: ${describeWeights(weights)}.`,
    chartLabel: `Growth of one dollar invested in the mix from the close of ${FIRST_YEAR - 1} to the close of ${LAST_YEAR}: it ended at ${usd(stats.growth, 2)}, against the ${usd(last(prices), 2)} needed to keep up with inflation.`,
  }
}

/* ── shares and bonds dial ── */

const equityLabel = (equity: EquityId) =>
  EQUITY_OPTIONS.find((option) => option.value === equity)?.label ?? equity

const dialName = (shares: number, equity: EquityId) =>
  shares <= 0
    ? 'US bonds only'
    : shares >= 100
      ? `the ${equityLabel(equity)} only`
      : `${wholePercent(shares)} in the ${equityLabel(equity)} and ${wholePercent(100 - shares)} in US bonds`

const worstText = ({ worst }: MixStats) =>
  `${formatSignedPercent(worst.value / 100)} in ${formatYear(worst.year)}`

/** The dial: every step of the shares slider, with the chosen one highlighted. */
export const buildDial = (sharesValue: number, equity: EquityId): DialView => {
  const shares = clamp(Math.round(sharesValue), 0, 100)
  const ladder = DIAL_STEPS.map((step) => ({
    step,
    stats: statsOfMix(dialWeights(step, equity)),
  }))
  const chosen = statsOfMix(dialWeights(shares, equity))
  const bonds = ladder[0].stats
  const stocks = last(ladder).stats
  const name = dialName(shares, equity)

  return {
    returns: ladder.map(({ step, stats }) => ({
      mezcla: wholePercent(step),
      rendimiento: stats.annualised,
      fill: step === shares ? CHART_COLORS.bull : CHART_COLORS.muted,
    })),
    falls: ladder.map(({ step, stats }) => ({
      mezcla: wholePercent(step),
      peor: stats.worst.value / 100,
      fill: step === shares ? CHART_COLORS.bear : CHART_COLORS.muted,
    })),
    stats: mixStatItems(chosen).filter((item) =>
      ['anualizado', 'real', 'peor', 'caida'].includes(item.id),
    ),
    reading: `With ${name}, the mix returned ${formatPercent(chosen.annualised)} a year from ${FIRST_YEAR} to ${LAST_YEAR}, and its worst year was ${worstText(chosen)}. At the extremes: bonds only, ${formatPercent(bonds.annualised)} a year and ${worstText(bonds)}; stocks only, ${formatPercent(stocks.annualised)} a year and ${worstText(stocks)}.`,
    returnsLabel: `Annualised return from ${FIRST_YEAR} to ${LAST_YEAR} by percentage in stocks: from ${formatPercent(bonds.annualised)} with bonds only to ${formatPercent(stocks.annualised)} with stocks only. The chosen mix, ${name}, returned ${formatPercent(chosen.annualised)}.`,
    fallsLabel: `Worst calendar year by percentage in stocks: from ${worstText(bonds)} with bonds only to ${worstText(stocks)} with stocks only. The chosen mix had ${worstText(chosen)}.`,
  }
}

/* ── currency lens ── */

const currencyReading = (
  dollars: number,
  rate: number,
  colones: number,
): string => {
  const earned = `In dollars, the portfolio ${dollars >= 0 ? 'gained' : 'lost'} ${formatPercent(Math.abs(dollars), 0)}.`
  if (Math.abs(rate) < 0.0005)
    return `${earned} The exchange rate did not move, so the result in colones is the same.`
  const moved = `The dollar ${rate < 0 ? 'fell' : 'rose'} ${formatPercent(Math.abs(rate), 0)} against the colón and, measured in colones, the result was ${formatSignedPercent(colones, 0)}.`
  const flipped =
    dollars * colones < 0 ? ' The exchange rate turned the result around.' : ''
  return `${earned} ${moved}${flipped}`
}

/** The real case behind the lens's starting values, in one sentence. */
const currencyCase = () => {
  const recent = totalReturn('sp500', LENS_YEARS.from, LENS_YEARS.to)
  return `The starting values replay a real case, rounded: the S&P 500 with dividends gained ${formatPercent(recent, 0)} in dollars from ${LENS_YEARS.from} to ${LENS_YEARS.to}, with dollars bought at ${rateText(EXCHANGE_FACTS.end2022)} at the close of 2022 and sold at ${rateText(EXCHANGE_FACTS.start2026)} on ${formatDate(EXCHANGE_FACTS.start2026Date)}.`
}

export const buildCurrencyLens = (input: CurrencyInput): CurrencyView => {
  const rate = input.buyRate > 0 ? input.sellRate / input.buyRate - 1 : 0
  const colones = colonReturn(input)

  return {
    bars: signFill(
      [
        { medida: 'In dollars', valor: input.dollarReturn },
        { medida: 'Exchange rate', valor: rate },
        { medida: 'In colones', valor: colones },
      ],
      'valor',
    ),
    chartLabel: `Three bars: the portfolio returned ${formatSignedPercent(input.dollarReturn)} in dollars, the dollar moved ${formatSignedPercent(rate)} against the colón, and the result in colones was ${formatSignedPercent(colones)}.`,
    stats: [
      {
        id: 'dolares',
        label: 'In dollars',
        value: formatSignedPercent(input.dollarReturn),
        tone: toneOf(input.dollarReturn),
      },
      {
        id: 'tipo',
        label: 'The dollar against the colón',
        value: formatSignedPercent(rate),
        hint: 'Between the purchase and the sale',
      },
      {
        id: 'colones',
        label: 'In colones',
        value: formatSignedPercent(colones),
        tone: toneOf(colones),
      },
      {
        id: 'saldo',
        label: `${formatColones(LENS_AMOUNT)} ended at`,
        value: formatColones(LENS_AMOUNT * (1 + colones)),
      },
    ],
    reading: currencyReading(input.dollarReturn, rate, colones),
    caseNote: currencyCase(),
  }
}

/* ── rebalancing ── */

const driftReading = (target: number, run: DriftRun) => {
  const drifted = `Left alone, the mix that started in ${formatYear(run.start)} with ${wholePercent(target)} in stocks closed ${LAST_YEAR} with ${formatPercent(run.finalWeight, 0)}.`
  const money = `The ${usd(DRIFT_AMOUNT)} reached ${usd(run.untouched.growth * DRIFT_AMOUNT)} left alone and ${usd(run.rebalanced.growth * DRIFT_AMOUNT)} rebalanced every January.`
  const risk = `The worst year was ${worstText(run.untouched)} when left alone and ${worstText(run.rebalanced)} when rebalanced.`
  return `${drifted} ${money} ${risk}`
}

export const buildDrift = (input: DriftInput): DriftView => {
  const run = driftRun(input)
  const target = wholePercent(input.target)

  return {
    weights: run.weights,
    balances: run.balances,
    stats: [
      {
        id: 'peso-final',
        label: 'Stocks at the end, left alone',
        value: formatPercent(run.finalWeight, 0),
        hint: `Started at ${target}`,
        tone: 'accent',
      },
      {
        id: 'peso-maximo',
        label: 'Highest weight they reached',
        value: formatPercent(run.peakWeight.value, 0),
        hint: `At the close of ${formatYear(run.peakWeight.year)}`,
      },
      {
        id: 'saldo-libre',
        label: 'Final balance, left alone',
        value: formatDollars(run.untouched.growth * DRIFT_AMOUNT),
        hint: `${formatPercent(run.untouched.annualised)} a year`,
      },
      {
        id: 'saldo-rebalanceado',
        label: 'Final balance, rebalanced',
        value: formatDollars(run.rebalanced.growth * DRIFT_AMOUNT),
        hint: `${formatPercent(run.rebalanced.annualised)} a year`,
      },
      {
        id: 'peor-libre',
        label: 'Worst year, left alone',
        value: formatSignedPercent(run.untouched.worst.value / 100),
        hint: formatYear(run.untouched.worst.year),
        tone: toneOf(run.untouched.worst.value),
      },
      {
        id: 'peor-rebalanceado',
        label: 'Worst year, rebalanced',
        value: formatSignedPercent(run.rebalanced.worst.value / 100),
        hint: formatYear(run.rebalanced.worst.year),
        tone: toneOf(run.rebalanced.worst.value),
      },
    ],
    reading: driftReading(input.target, run),
    setup: `${usd(DRIFT_AMOUNT)} split at the start of the chosen year between a stock index and US bonds. The rebalanced mix goes back to its allocation every January; the calculation does not deduct costs or taxes on selling.`,
    weightsLabel: `Weight of stocks at the close of each year in a mix nobody touched since ${formatYear(run.start)}: it went from ${target} to ${formatPercent(run.finalWeight, 0)}, against the flat line of the rebalanced mix.`,
    balancesLabel: `Dollar balance of the two mixes at the close of ${LAST_YEAR}: ${usd(run.untouched.growth * DRIFT_AMOUNT)} left alone and ${usd(run.rebalanced.growth * DRIFT_AMOUNT)} rebalanced every January.`,
  }
}

/* ── lump sum or instalments ── */

const entryAssetLabel = (asset: EntryAssetId) =>
  ENTRY_ASSETS.find((option) => option.value === asset)?.label ?? asset

const entryReading = (
  input: EntryInput,
  run: EntryRun,
  record: EntryRecord,
) => {
  const winner =
    run.edge > 0
      ? `The lump sum finished ${formatPercent(run.edge)} ahead: in the years when part of the money was waiting, the index returned more than Treasury bills.`
      : `Investing in instalments finished ${formatPercent(1 / (1 + run.edge) - 1)} ahead: in the years when part of the money was waiting, the index returned less than Treasury bills.`
  const tally = `With this index and ${input.parts} parts, the lump sum won in ${record.lumpWins} of ${record.starts} possible start years (${formatPercent(record.lumpWins / record.starts, 0)}).`
  return `Someone who put the full ${usd(ENTRY_AMOUNT)} into the ${entryAssetLabel(input.asset)} in January ${input.start} had ${usd(run.lump)} at the close of ${run.decisionYear}. Someone who went in with ${input.parts} yearly instalments had ${usd(run.split)}. ${winner} ${tally}`
}

/** The study the simulator is set beside, in one sentence. */
const entryEvidence = () =>
  `In the Vanguard study with the MSCI World from ${ENTRY_FACTS.from} to ${ENTRY_FACTS.to}, investing all at once beat going in with three monthly parts in ${formatPercent(ENTRY_FACTS.lumpWins, 0)} of ${formatNumber(ENTRY_FACTS.windows)} one-year periods.`

export const buildEntry = (input: EntryInput): EntryView => {
  const parts = Math.max(1, Math.round(input.parts))
  const start = clamp(Math.round(input.start), FIRST_YEAR, lastStart(parts))
  const settled = { asset: input.asset, start, parts }
  const run = entryRun(settled)
  const record = entryRecord(input.asset, parts)
  const gap = run.lump - run.split

  return {
    path: run.path,
    bars: record.bars,
    stats: [
      {
        id: 'unico',
        label: 'Lump sum',
        value: formatDollars(run.lump),
        hint: `At the close of ${formatYear(run.decisionYear)}`,
      },
      {
        id: 'partes',
        label: 'In instalments',
        value: formatDollars(run.split),
        hint: `${parts} contributions, one each January`,
      },
      {
        id: 'diferencia',
        label:
          gap >= 0
            ? 'Lump-sum advantage'
            : 'Advantage of investing in instalments',
        value: formatDollars(Math.abs(gap)),
        tone: 'accent',
      },
      {
        id: 'marcador',
        label: 'Start years the lump sum won',
        value: `${record.lumpWins} of ${record.starts}`,
        hint: `${formatPercent(record.lumpWins / record.starts, 0)} of start years`,
      },
    ],
    reading: entryReading(settled, run, record),
    setup: `${usd(ENTRY_AMOUNT)} available in January of the start year. The part that waits earns the average Treasury bill rate, and each January an equal share of what is left goes in. The parts are yearly because the table is yearly.`,
    evidence: entryEvidence(),
    pathLabel: `Balance of ${usd(ENTRY_AMOUNT)} invested in the ${entryAssetLabel(input.asset)} from January ${start}: all at once it reached ${usd(run.lump)} at the close of ${run.decisionYear}; in ${parts} yearly parts, ${usd(run.split)}.`,
    barsLabel: `Lump-sum advantage over going in with ${parts} yearly parts, for each start year from ${FIRST_YEAR}: it won in ${record.lumpWins} of ${record.starts}. Its biggest advantage was ${formatSignedPercent(record.bestEdge.value, 0)} starting in ${record.bestEdge.year}, and its biggest disadvantage was ${formatSignedPercent(record.worstEdge.value, 0)} starting in ${record.worstEdge.year}.`,
  }
}

/* ── risk mirror ── */

const questionsOf = (dimension: MirrorDimension) =>
  MIRROR_QUESTIONS.filter((question) => question.dimension === dimension)

const answeredIn = (answers: MirrorAnswers, dimension: MirrorDimension) =>
  questionsOf(dimension).filter((question) => question.id in answers).length

const mirrorStat = (
  answers: MirrorAnswers,
  dimension: MirrorDimension,
): StatItem => {
  const total = questionsOf(dimension).length
  const answered = answeredIn(answers, dimension)
  return answered < total
    ? {
        id: dimension,
        label: MIRROR_DIMENSIONS[dimension],
        value: `${answered} of ${total}`,
        hint: 'Answers given',
      }
    : {
        id: dimension,
        label: MIRROR_DIMENSIONS[dimension],
        value: MIRROR_LEVELS[mirrorLevel(mirrorScore(answers, dimension))],
        hint: MIRROR_HINTS[dimension],
      }
}

const mirrorText = (capacity: MirrorLevel, tolerance: MirrorLevel) => {
  const gap = LEVEL_ORDER.indexOf(capacity) - LEVEL_ORDER.indexOf(tolerance)
  if (gap < 0) return MIRROR_TEXTS.capacityShort
  if (gap > 0) return MIRROR_TEXTS.willingnessShort
  if (capacity === 'baja') return MIRROR_TEXTS.bothLow
  return capacity === 'media' ? MIRROR_TEXTS.bothMedium : MIRROR_TEXTS.bothHigh
}

/** Describes the trade-off the answers express. It never suggests a mix. */
export const readMirror = (answers: MirrorAnswers): MirrorReading => {
  const hasAnswers = Object.keys(answers).length > 0
  const isComplete = MIRROR_QUESTIONS.every(
    (question) => question.id in answers,
  )
  const stats = [
    mirrorStat(answers, 'capacidad'),
    mirrorStat(answers, 'tolerancia'),
  ]
  if (!isComplete)
    return { isComplete, hasAnswers, stats, text: MIRROR_TEXTS.pending }

  const capacity = mirrorLevel(mirrorScore(answers, 'capacidad'))
  const tolerance = mirrorLevel(mirrorScore(answers, 'tolerancia'))
  const lower =
    LEVEL_ORDER.indexOf(capacity) <= LEVEL_ORDER.indexOf(tolerance)
      ? capacity
      : tolerance
  const untested =
    answers[MIRROR_UNTESTED.question] === MIRROR_UNTESTED.option
      ? MIRROR_TEXTS.untested
      : ''

  return {
    isComplete,
    hasAnswers,
    stats: [
      ...stats,
      {
        id: 'manda',
        label: 'The measure that rules',
        value: MIRROR_LEVELS[lower],
        hint: 'The lower of the two',
        tone: 'accent',
      },
    ],
    text: `${mirrorText(capacity, tolerance)}${untested}`,
  }
}

export const buildMirrorQuestions = (
  answers: MirrorAnswers,
  onPick: (questionId: string, optionId: string) => void,
): MirrorQuestionView[] =>
  MIRROR_QUESTIONS.map((question, index) => ({
    id: question.id,
    number: index + 1,
    prompt: question.prompt,
    options: question.options.map((option) => ({
      id: option.id,
      label: option.label,
      isActive: answers[question.id] === option.id,
      onSelect: () => onPick(question.id, option.id),
    })),
  }))

/* ── what a yearly cost takes ── */

/** Final balance of the same lump sum under each yearly cost. */
export const costRows = (): CompareRow[] =>
  COST_LEVELS.map((fee) => ({
    id: `costo-${fee}`,
    label: `${formatPercent(fee, Number.isInteger(fee * 100) ? 0 : 1)} a year`,
    cells: {
      saldo: usd(costBalance(fee)),
      merma: `${formatPercent(1 - costBalance(fee) / costBalance(0), 0)} less`,
    },
  }))

/* ── figures for the prose, formatted once so text and charts agree ── */

const yearReturn = (key: AssetKey, year: number) =>
  formatSignedPercent(totalReturn(key, year, year))

export const goalsFacts = (): GoalsFacts => ({
  crisisFall: formatPercent(CRISIS_FACTS.fall),
  crisisMonths: formatNumber(CRISIS_FACTS.monthsToRecover),
})

export const allocationFacts = (): AllocationFacts => {
  const shares = statsOfMix({ sp500: 100 })
  const bonds = statsOfMix({ usAgg: 100 })
  const bills = statsOfMix({ tbill: 100 })
  const emerging = statsOfMix({ em: 100 })
  const mix = statsOfMix(dialWeights(MIX_EXAMPLE.shares, MIX_EXAMPLE.equity))
  const { lostDecade } = PERIODS

  return {
    firstYear: formatYear(FIRST_YEAR),
    lastYear: formatYear(LAST_YEAR),
    sharesReturn: formatPercent(shares.annualised),
    sharesReal: formatPercent(shares.real),
    sharesWorst: formatSignedPercent(shares.worst.value / 100),
    sharesWorstYear: formatYear(shares.worst.year),
    bondsReturn: formatPercent(bonds.annualised),
    bondsReal: formatPercent(bonds.real),
    bondsWorst: formatSignedPercent(bonds.worst.value / 100),
    bondsWorstYear: formatYear(bonds.worst.year),
    billsReal: formatPercent(bills.real),
    mixShares: wholePercent(MIX_EXAMPLE.shares),
    mixBonds: wholePercent(100 - MIX_EXAMPLE.shares),
    mixReturn: formatPercent(mix.annualised),
    mixWorst: formatSignedPercent(mix.worst.value / 100),
    mixWorstYear: formatYear(mix.worst.year),
    emergingAverage: formatPercent(
      mean(ANNUAL_RETURNS.map((row) => row.em)) / 100,
    ),
    emergingReturn: formatPercent(emerging.annualised),
    lostDecadeFrom: formatYear(lostDecade.from),
    lostDecadeTo: formatYear(lostDecade.to),
    sharesLostDecade: formatSignedPercent(
      totalReturn('sp500', lostDecade.from, lostDecade.to),
    ),
    longFrom: formatYear(LONG_RUN_FACTS.from),
    longTo: formatYear(LONG_RUN_FACTS.to),
    longShares: usd(LONG_RUN_FACTS.shares),
    longBonds: usd(LONG_RUN_FACTS.bonds),
    longBills: usd(LONG_RUN_FACTS.bills),
    longInflation: formatPercent(LONG_RUN_FACTS.inflation),
  }
}

export const diversificationFacts = (): DiversificationFacts => {
  const { boom, bust, bothFell } = PERIODS
  const regained = regainYear('nasdaq100', boom.to)
  const correlationWith = (key: AssetKey) =>
    formatNumber(assetCorrelation(CORRELATION_BASE, key), 2)

  return {
    firstYear: formatYear(FIRST_YEAR),
    lastYear: formatYear(LAST_YEAR),
    correlationWorld: correlationWith('world'),
    correlationEmerging: correlationWith('em'),
    correlationBonds: correlationWith('usAgg'),
    usShare: formatPercent(LONG_RUN_FACTS.usShareOfWorld, 0),
    winners: formatPercent(CONCENTRATION_FACTS.winners, 0),
    winnersFrom: formatYear(CONCENTRATION_FACTS.from),
    winnersTo: formatYear(CONCENTRATION_FACTS.to),
    bothFellYear: formatYear(bothFell),
    sharesBothFell: yearReturn('sp500', bothFell),
    bondsBothFell: yearReturn('usAgg', bothFell),
    boomFrom: formatYear(boom.from),
    boomTo: formatYear(boom.to),
    nasdaqBoom: formatPercent(
      statsOfMix({ nasdaq100: 100 }, rowsBetween(boom.from, boom.to))
        .annualised,
    ),
    bustTo: formatYear(bust.to),
    nasdaqBust: formatPercent(
      Math.abs(totalReturn('nasdaq100', bust.from, bust.to)),
    ),
    nasdaqRegained:
      regained === null
        ? `after ${formatYear(LAST_YEAR)}`
        : `at the close of ${formatYear(regained)}`,
  }
}

export const balanceFacts = (): BalanceFacts => {
  const recent = totalReturn('sp500', LENS_YEARS.from, LENS_YEARS.to)

  return {
    ropContribution: formatPercent(ROP_FACTS.contribution, 2),
    ropWorker: formatPercent(ROP_FACTS.workerShare, 0),
    ropEmployer: formatPercent(ROP_FACTS.employerShare, 2),
    ropFee: formatPercent(ROP_FACTS.fee, 2),
    ropTenYears: formatPercent(ROP_FACTS.tenYearReturn, 2),
    ropAsOf: formatDate(ROP_FACTS.returnAsOf),
    popularAbroad: formatPercent(ROP_FACTS.popularAbroad, 2),
    popularLocal: formatPercent(ROP_FACTS.popularLocalPublic, 2),
    voluntaryFee: formatPercent(ROP_FACTS.voluntaryFee),
    voluntaryExempt: formatPercent(VOLUNTARY_FACTS.exemptShare, 0),
    voluntaryAge: formatNumber(VOLUNTARY_FACTS.withdrawalAge),
    voluntaryMonths: formatNumber(VOLUNTARY_FACTS.minimumMonths),
    ratePeak: rateText(EXCHANGE_FACTS.peak),
    ratePeakDate: formatDate(EXCHANGE_FACTS.peakDate),
    rateEnd2022: rateText(EXCHANGE_FACTS.end2022),
    rateStart2026: rateText(EXCHANGE_FACTS.start2026),
    rateStart2026Date: formatDate(EXCHANGE_FACTS.start2026Date),
    rateRecent: rateText(EXCHANGE_FACTS.recent),
    rateRecentDate: formatDate(EXCHANGE_FACTS.recentDate),
    rateFallFromPeak: formatPercent(
      1 - EXCHANGE_FACTS.recent / EXCHANGE_FACTS.peak,
    ),
    rate2018From: rateText(EXCHANGE_FACTS.start2018),
    rate2018To: rateText(EXCHANGE_FACTS.end2018),
    rate2018Rise: formatPercent(EXCHANGE_FACTS.rise2018, 0),
    creditInDollars: formatPercent(CREDIT_IN_DOLLARS, 0),
    lensFrom: formatYear(LENS_YEARS.from),
    lensTo: formatYear(LENS_YEARS.to),
    sharesRecent: formatPercent(recent, 0),
    sharesRecentInColones: formatPercent(
      colonReturn({
        dollarReturn: recent,
        buyRate: EXCHANGE_FACTS.end2022,
        sellRate: EXCHANGE_FACTS.start2026,
      }),
      0,
    ),
    reviewed: formatDate(COURSE_REVIEWED),
  }
}

export const contributionFacts = (): ContributionFacts => {
  const example = entryRecord(ENTRY_EXAMPLE.asset, ENTRY_EXAMPLE.parts)
  const emerging = entryRecord('em', ENTRY_EXAMPLE.parts)

  return {
    studyFrom: formatYear(ENTRY_FACTS.from),
    studyTo: formatYear(ENTRY_FACTS.to),
    windows: formatNumber(ENTRY_FACTS.windows),
    lumpWins: formatPercent(ENTRY_FACTS.lumpWins, 0),
    lumpWinsOverBills: formatPercent(ENTRY_FACTS.lumpWinsOverBills, 0),
    sixMonthsFrom: formatYear(ENTRY_FACTS.sixMonthsFrom),
    lumpWinsSixMonths: formatPercent(ENTRY_FACTS.lumpWinsSixMonthsUs),
    splitBeatsCash: formatPercent(ENTRY_FACTS.splitBeatsCash, 0),
    parts: formatNumber(ENTRY_EXAMPLE.parts),
    exampleWins: formatNumber(example.lumpWins),
    exampleStarts: formatNumber(example.starts),
    emergingWins: formatNumber(emerging.lumpWins),
    emergingStarts: formatNumber(emerging.starts),
  }
}

export const rebalanceFacts = (): RebalanceFacts => {
  const base = { target: MIX_EXAMPLE.shares, equity: MIX_EXAMPLE.equity }
  const first = driftRun({ ...base, start: DRIFT_STARTS.first })
  const later = driftRun({ ...base, start: DRIFT_STARTS.later })
  const money = (stats: MixStats) => usd(stats.growth * DRIFT_AMOUNT)

  return {
    amount: usd(DRIFT_AMOUNT),
    shares: wholePercent(MIX_EXAMPLE.shares),
    bonds: wholePercent(100 - MIX_EXAMPLE.shares),
    lastYear: formatYear(LAST_YEAR),
    first: formatYear(DRIFT_STARTS.first),
    firstWeight: formatPercent(first.finalWeight, 0),
    firstUntouched: money(first.untouched),
    firstRebalanced: money(first.rebalanced),
    firstUntouchedWorst: worstText(first.untouched),
    firstRebalancedWorst: worstText(first.rebalanced),
    later: formatYear(DRIFT_STARTS.later),
    laterLowWeight: formatPercent(later.lowWeight.value, 0),
    laterLowYear: formatYear(later.lowWeight.year),
    laterWeight: formatPercent(later.finalWeight, 0),
    laterUntouched: money(later.untouched),
    laterRebalanced: money(later.rebalanced),
    laterUntouchedWorst: worstText(later.untouched),
    laterRebalancedWorst: worstText(later.rebalanced),
  }
}

export const behaviourFacts = (): BehaviourFacts => ({
  funds: formatNumber(BEHAVIOUR_FACTS.funds),
  investorReturn: formatPercent(BEHAVIOUR_FACTS.investorReturn),
  fundReturn: formatPercent(BEHAVIOUR_FACTS.fundReturn),
  gapPoints: formatNumber(BEHAVIOUR_FACTS.gap * 100, 1),
  calmGapPoints: formatNumber(BEHAVIOUR_FACTS.calmGap * 100, 1),
  wildGapPoints: formatNumber(BEHAVIOUR_FACTS.wildGap * 100),
  bestDays: formatNumber(BEHAVIOUR_FACTS.bestDays),
  bestDaysNearWorst: formatNumber(BEHAVIOUR_FACTS.bestDaysNearWorst),
  nearDays: formatNumber(BEHAVIOUR_FACTS.nearDays),
  costAmount: usd(COST_PLAN.initial),
  costRate: formatPercent(COST_PLAN.rate, 0),
  costYears: formatNumber(COST_PLAN.years),
  crisisMonths: formatNumber(CRISIS_FACTS.monthsToRecover),
})
