import {
  BANK_RATES,
  BEHAVIOUR_GAP,
  CENTURY_MIX,
  ESTATE_THRESHOLD,
  KMLM_DISTRIBUTION,
  LIVE_RECORD,
  MAN_DISPERSION_POINTS,
  MTUM_YEARS,
  MTUM_YTD_DATE,
  RANKER_ASSETS,
  SG_TREND_2026_DATE,
  SG_TREND_H1_2025,
  SG_TREND_H1_2025_DATE,
  SG_TREND_NOVEMBER_2026,
  VOLATILITY_PHASES,
  VOLATILITY_START,
} from '@/app/(es)/tendencia-y-momentum/constants'
import type {
  BreakoutFieldId,
  BreakoutRun,
  BreakoutSeriesId,
  BreakoutSummary,
  BreakoutView,
  Fund,
  FundId,
  LookbackId,
  MixStats,
  MomentumRuleId,
  PathStats,
  PeriodResult,
  RankedAsset,
  RankerView,
  VolatilityFieldId,
  VolatilityView,
} from '@/app/(es)/tendencia-y-momentum/types'
import {
  drawdownPath,
  fieldOf,
  holdChange,
  holds,
  mtumValue,
  pathStats,
  periodData,
  rankAssets,
  roundTo,
  runBreakout,
  runVolatility,
  slice,
  tradeMarkers,
} from '@/app/(es)/tendencia-y-momentum/utils'
import {
  BREAKOUT_FIELDS,
  BREAKOUT_SERIES,
  CRASH_MONTHS,
  FUNDS,
  LOOKBACKS,
  MOMENTUM_RULES,
  VOLATILITY_FIELDS,
} from '@/app/en/tendencia-y-momentum/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import { signFill } from '@/lib/charts/utils'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import { mean } from '@/lib/finance/utils'
import {
  formatDate,
  formatDollars,
  formatMultiple,
  formatNumber,
  formatPercent,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import type { Scenario } from '@/lib/market/types'

// The English text of the lesson. Price series, trades, rankings and account
// paths come from the Spanish route's utils, so both editions draw the same
// charts.

/* ── shared helpers ── */

const percent = (value: number, digits = 1) =>
  formatPercent(roundTo(value, digits + 2), digits)

const signed = (value: number, digits = 1) =>
  formatSignedPercent(roundTo(value, digits + 2), digits)

const plural = (count: number, one: string, many: string) =>
  `${formatNumber(count)} ${count === 1 ? one : many}`

/** "a, b and c". */
const listOf = (items: string[]) =>
  items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

/** 1 → "1st", 2 → "2nd", 4 → "4th". */
const ordinal = (value: number) => {
  const tens = value % 100
  const suffix =
    tens >= 11 && tens <= 13
      ? 'th'
      : value % 10 === 1
        ? 'st'
        : value % 10 === 2
          ? 'nd'
          : value % 10 === 3
            ? 'rd'
            : 'th'
  return `${formatNumber(value)}${suffix}`
}

/** "about " for a figure from a secondary source or given rounded. */
const about = (period: PeriodResult) => (period.isApproximate ? 'about ' : '')

const periodList = (periods: PeriodResult[]) =>
  periods.map(
    (period) =>
      `${period.label}: ${about(period)}${signed(period.value, period.digits ?? 2)}`,
  )

/* ── momentum ranker ── */

const findLookback = (id: LookbackId) =>
  LOOKBACKS.find((option) => option.value === id) ?? LOOKBACKS[0]

const findRule = (id: MomentumRuleId) =>
  MOMENTUM_RULES.find((rule) => rule.value === id) ?? MOMENTUM_RULES[0]

const labelsOf = (assets: RankedAsset[]) =>
  listOf(assets.map((asset) => asset.label))

/** Small counts read better in words. */
const COUNT_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six']

const countWord = (count: number) => COUNT_WORDS[count] ?? formatNumber(count)

const seriesReading = (ranked: RankedAsset[], months: string) => {
  const rising = ranked.filter((asset) => asset.bySeries)
  const top = ranked.filter((asset) => asset.byCross)
  if (rising.length === 0)
    return `Over the last ${months}, all six assets fell. The rule that compares each asset with its own past buys none of them and leaves the account in cash. The rule that compares the assets with each other would still buy ${labelsOf(top)}, the two that fell the least.`
  const count =
    rising.length === 1
      ? `Of the six assets, only ${labelsOf(rising)} rose`
      : rising.length === ranked.length
        ? 'All six assets rose'
        : `Of the six assets, ${countWord(rising.length)} rose: ${labelsOf(rising)}`
  const cash = 1 - rising.length * slice('serie')
  const buys =
    rising.length === 1
      ? 'buys it with a sixth of the account'
      : 'buys them with a sixth of the account each'

  return `${count}. The rule that compares each asset with its own past ${buys}${cash > 0 ? ` and leaves ${percent(cash, 0)} in cash` : ''}. The rule that compares the assets with each other would buy ${labelsOf(top)}.`
}

const crossReading = (ranked: RankedAsset[], months: string) => {
  const rising = ranked.filter((asset) => asset.bySeries)
  const top = ranked.filter((asset) => asset.byCross)
  const falling = top.filter((asset) => asset.change <= 0)
  const opening = `The rule that compares the assets with each other buys ${labelsOf(top)}, the top two in the ranking, with half the account each.`
  if (falling.length === top.length)
    return `${opening} Both fell over the last ${months}: the rule buys the ones that fell the least. The rule that compares each asset with its own past would leave the whole account in cash.`
  if (falling.length > 0)
    return `${opening} ${labelsOf(falling)} fell ${percent(-falling[0].change)} and still gets in, because it ranked among the first. The rule that compares each asset with its own past would buy only ${labelsOf(rising)}.`

  return `${opening} Both rose over the last ${months}. The rule that compares each asset with its own past would buy ${labelsOf(rising)}.`
}

const rankerStats = (held: RankedAsset[], rule: MomentumRuleId): StatItem[] => {
  const invested = held.length * slice(rule)
  const average = held.length ? mean(held.map((asset) => asset.change)) : null
  const worst = held.length
    ? Math.min(...held.map((asset) => asset.change))
    : null

  return [
    {
      id: 'compra',
      label: 'Assets it buys',
      value: `${formatNumber(held.length)} of ${formatNumber(RANKER_ASSETS.length)}`,
    },
    {
      id: 'invertido',
      label: 'Share of the account invested',
      value: percent(invested, 0),
      hint:
        invested < 1
          ? `${percent(1 - invested, 0)} in cash`
          : 'Nothing in cash',
    },
    {
      id: 'promedio',
      label: 'Average of what it buys',
      value: average === null ? '—' : signed(average),
      hint: average === null ? 'Buys nothing' : 'Return over the period',
      tone: average === null ? 'default' : average >= 0 ? 'good' : 'bad',
    },
    {
      id: 'peor',
      label: 'Worst of what it buys',
      value: worst === null ? '—' : signed(worst),
      tone: worst === null ? 'default' : worst >= 0 ? 'good' : 'bad',
    },
  ]
}

/** Both momentum rules on the same six assets, seen through the chosen one. */
export const rankerView = (
  lookback: LookbackId,
  rule: MomentumRuleId,
): RankerView => {
  const ranked = rankAssets(lookback)
  const months = findLookback(lookback).label
  const held = ranked.filter((asset) => holds(asset, rule))

  return {
    data: ranked.map((asset) => ({
      activo: asset.label,
      cambio: asset.change,
      fill: holds(asset, rule) ? CHART_COLORS.signal : CHART_COLORS.muted,
    })),
    columns: [
      { id: 'cambio', label: `Return over ${months}` },
      { id: 'serie', label: 'Against its own past' },
      { id: 'transversal', label: 'Against the others' },
    ],
    rows: ranked.map((asset) => ({
      id: asset.id,
      label: `Asset ${asset.label}`,
      cells: {
        cambio: signed(asset.change),
        serie: asset.bySeries ? 'Buys' : 'Does not buy',
        transversal: `${asset.byCross ? 'Buys' : 'Does not buy'} (${ordinal(asset.rank)})`,
      },
    })),
    stats: rankerStats(held, rule),
    reading:
      rule === 'serie'
        ? seriesReading(ranked, months)
        : crossReading(ranked, months),
    label: `Bar chart with the return of six example assets over the last ${months}, from highest to lowest: ${ranked.map((asset) => `${asset.label}, ${signed(asset.change)}`).join('; ')}. The rule ${findRule(rule).name} ${held.length ? `buys ${labelsOf(held)}` : 'buys none of them'}.`,
  }
}

/* ── breakout simulator ── */

const breakoutViews = new Map<string, BreakoutView>()

const findBreakoutSeries = (id: BreakoutSeriesId) =>
  BREAKOUT_SERIES.find((series) => series.value === id) ?? BREAKOUT_SERIES[0]

const tallyClause = ({ trades, wins }: BreakoutSummary) => {
  if (trades === 1) return `made a single trade and ${wins ? 'won' : 'lost'} it`
  if (wins === 0) return `lost on all ${formatNumber(trades)} of its trades`
  if (wins === trades) return `won on all ${formatNumber(trades)} of its trades`
  return `got ${formatNumber(wins)} of ${formatNumber(trades)} trades right`
}

const resultClause = (growth: number) => {
  if (roundTo(growth, 3) === 0) return 'broke even'
  return growth > 0 ? `gained ${percent(growth)}` : `lost ${percent(-growth)}`
}

const breakoutReading = (run: BreakoutRun, hold: number) => {
  const { summary, trades } = run
  if (summary.trades === 0)
    return 'With this entry channel, the price never closed above the ceiling and the rule did not trade.'
  const despite = summary.winRate < 0.5 && summary.growth > 0 ? 'still ' : ''
  const ratio =
    summary.payoff === null
      ? ''
      : ` The average gain was ${formatNumber(summary.payoff, 1)} times the average loss.`
  const versus =
    summary.growth >= hold
      ? 'the rule stayed out of the falls.'
      : summary.growth > 0
        ? 'the rule got into each rise late and gave back part of it before exiting.'
        : 'with no long rises, each false signal left a small loss and there were no big gains to pay for them.'
  const openNote = trades[trades.length - 1]?.isOpen
    ? ' The last buy is still open and is valued at the close of the last session.'
    : ''

  return `The rule ${tallyClause(summary)} and ${despite}${resultClause(summary.growth)} in total, before costs.${ratio} Buying and holding gave ${signed(hold)}: ${versus}${openNote}`
}

const payoffHint = (summary: BreakoutSummary) => {
  if (summary.trades === 0) return 'No trades'
  if (summary.wins === 0) return 'No trade won'
  if (summary.wins === summary.trades) return 'No trade lost'
  return `${signed(summary.avgWin)} against ${signed(-summary.avgLoss)}`
}

const breakoutStats = (summary: BreakoutSummary, hold: number): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Win rate',
    value: summary.trades ? percent(summary.winRate, 0) : '—',
    hint: `${formatNumber(summary.wins)} of ${plural(summary.trades, 'trade', 'trades')}`,
  },
  {
    id: 'proporcion',
    label: 'Average gain ÷ average loss',
    value: summary.payoff === null ? '—' : formatMultiple(summary.payoff),
    hint: payoffHint(summary),
  },
  {
    id: 'resultado',
    label: 'Result of the rule',
    value: signed(summary.growth),
    hint: 'Compounded, before costs',
    tone: summary.growth >= 0 ? 'good' : 'bad',
  },
  {
    id: 'mantener',
    label: 'Buy and hold',
    value: signed(hold),
    hint: 'From the first open to the last close',
  },
]

/** Chart, trades and figures for one series and one pair of channels. */
export const breakoutView = (
  id: BreakoutSeriesId,
  entry: number,
  exit: number,
): BreakoutView => {
  const key = `${id}-${entry}-${exit}`
  const cached = breakoutViews.get(key)
  if (cached) return cached
  const series = findBreakoutSeries(id)
  const run = runBreakout(id, entry, exit)
  const hold = holdChange(id)
  const scenario: Scenario = {
    bars: run.bars,
    lines: [
      {
        label: `Ceiling: highest close of the previous ${formatNumber(entry)} sessions`,
        tone: 'alt',
        values: run.ceiling,
      },
      {
        label: `Floor: lowest close of the previous ${formatNumber(exit)} sessions`,
        tone: 'neutral',
        values: run.floor,
        dashed: true,
      },
    ],
    markers: run.trades.flatMap(tradeMarkers),
  }
  const view: BreakoutView = {
    scenario,
    tradeData: signFill(
      run.trades.map((trade, index) => ({
        operacion: formatNumber(index + 1),
        resultado: trade.change,
      })),
      'resultado',
    ),
    stats: breakoutStats(run.summary, hold),
    reading: breakoutReading(run, hold),
    label: `Candlestick chart of an example series ${series.label.toLowerCase()}, ${formatNumber(run.bars.length)} sessions long, with the ceiling of the ${formatNumber(entry)}-session channel, the ${formatNumber(exit)}-session floor and the rule’s buys and sells: ${plural(run.summary.trades, 'trade', 'trades')}, ${formatNumber(run.summary.wins)} at a gain.`,
    tradeLabel: run.trades.length
      ? `Bar chart with the result of each trade, in order: ${run.trades.map((trade) => signed(trade.change)).join('; ')}.`
      : 'Empty bar chart: the rule made no trades.',
    description: series.description,
  }
  breakoutViews.set(key, view)
  return view
}

/** Results at the initial channels, for the prose around the simulator. */
export const breakoutFacts = () => {
  const entry = fieldOf<BreakoutFieldId>(BREAKOUT_FIELDS, 'entry').initial
  const exit = fieldOf<BreakoutFieldId>(BREAKOUT_FIELDS, 'exit').initial
  const trend = runBreakout('tendencia', entry, exit).summary
  const range = runBreakout('rango', entry, exit).summary

  return {
    entry: formatNumber(entry),
    exit: formatNumber(exit),
    trendTally: tallyClause(trend),
    trendResult: resultClause(trend.growth),
    trendPayoff: trend.payoff === null ? '—' : formatNumber(trend.payoff, 1),
    trendHold: signed(holdChange('tendencia')),
    rangeTally: tallyClause(range),
    rangeResult: resultClause(range.growth),
    rangeHold: signed(holdChange('rango')),
  }
}

/* ── volatility lab ── */

const volatilityReading = (
  target: number,
  window: number,
  fixed: PathStats,
  scaled: PathStats,
  weights: number[],
) => {
  const outcome =
    scaled.growth < fixed.growth
      ? 'less risk, in exchange for less gain.'
      : 'less risk, and in this example without giving up gain.'

  return `With a target of ${percent(target, 0)} a year and a window of ${formatNumber(window)} sessions, the maximum drawdown was ${percent(scaled.drawdown)}, against ${percent(fixed.drawdown)} with the whole account invested, and annual volatility was ${percent(scaled.volatility)} against ${percent(fixed.volatility)}. The result was ${signed(scaled.growth)} against ${signed(fixed.growth)}: ${outcome} On average ${percent(mean(weights), 0)} of the account stayed invested, and at the worst of the turbulence, ${percent(Math.min(...weights), 0)}.`
}

/** Both accounts, their falls and the headline figures, for the lab. */
export const volatilityView = (
  target: number,
  window: number,
): VolatilityView => {
  const run = runVolatility(target, window)
  const fixed = pathStats(run.fixed)
  const scaled = pathStats(run.scaled)
  const fixedFall = drawdownPath(run.fixed)
  const scaledFall = drawdownPath(run.scaled)
  const last = run.fixed.length - 1

  return {
    equity: run.fixed.map((value, session) => ({
      sesion: session,
      fijo: value,
      escalado: run.scaled[session],
    })),
    drawdown: fixedFall.map((value, session) => ({
      sesion: session,
      fijo: value,
      escalado: scaledFall[session],
    })),
    stats: [
      {
        id: 'caida',
        label: 'Maximum drawdown',
        value: percent(scaled.drawdown),
        hint: `Fixed size: ${percent(fixed.drawdown)}`,
      },
      {
        id: 'volatilidad',
        label: 'Annual volatility',
        value: percent(scaled.volatility),
        hint: `Fixed size: ${percent(fixed.volatility)}`,
      },
      {
        id: 'resultado',
        label: 'Result for the period',
        value: signed(scaled.growth),
        hint: `Fixed size: ${signed(fixed.growth)}`,
        tone: scaled.growth >= 0 ? 'good' : 'bad',
      },
      {
        id: 'invertido',
        label: 'Share invested, on average',
        value: percent(mean(run.weights), 0),
        hint: `Minimum: ${percent(Math.min(...run.weights), 0)}`,
      },
    ],
    reading: volatilityReading(target, window, fixed, scaled, run.weights),
    equityLabel: `Line chart with the value of a ${formatDollars(VOLATILITY_START)} account over ${formatNumber(last)} example sessions. With the whole account invested it ended at ${formatDollars(run.fixed[last])}; with the size set by volatility, at ${formatDollars(run.scaled[last])}.`,
    drawdownLabel: `Line chart with the fall from the previous high, session by session. The worst was ${percent(fixed.drawdown)} with the whole account invested and ${percent(scaled.drawdown)} with the size set by volatility.`,
  }
}

/** Describes the example series from its phases, so caption and data agree. */
export const volatilityCaption = () => {
  const [calm, fall, rebound] = VOLATILITY_PHASES
  const sessions = VOLATILITY_PHASES.reduce(
    (total, phase) => total + phase.sessions,
    0,
  )

  return `Example data: ${formatNumber(sessions)} sessions of returns generated at random with a fixed seed. First, some ${formatNumber(calm.sessions)} calm sessions, with volatility of ${percent(calm.vol, 0)} a year; then a fall of ${formatNumber(fall.sessions)} sessions with volatility of ${percent(fall.vol, 0)}, a rebound of ${formatNumber(rebound.sessions)} sessions with ${percent(rebound.vol, 0)} and calm again. It is not the history of any market.`
}

/** The same target with the shortest and the longest window, for the prose. */
export const volatilityFacts = () => {
  const target = fieldOf<VolatilityFieldId>(VOLATILITY_FIELDS, 'target')
  const window = fieldOf<VolatilityFieldId>(VOLATILITY_FIELDS, 'window')
  const short = runVolatility(target.initial, window.initial)
  const long = pathStats(runVolatility(target.initial, window.max).scaled)

  return {
    target: percent(target.initial, 0),
    window: formatNumber(window.initial),
    longWindow: formatNumber(window.max),
    fixedDrawdown: percent(pathStats(short.fixed).drawdown),
    shortDrawdown: percent(pathStats(short.scaled).drawdown),
    longDrawdown: percent(long.drawdown),
  }
}

/* ── the long record ── */

const CENTURY_METRICS: {
  id: keyof MixStats
  label: string
  format: (value: number) => string
}[] = [
  {
    id: 'growth',
    label: 'Annual return',
    format: (value) => percent(value),
  },
  {
    id: 'volatility',
    label: 'Annual volatility',
    format: (value) => percent(value),
  },
  {
    id: 'drawdown',
    label: 'Maximum drawdown',
    format: (value) => percent(value),
  },
  {
    id: 'sharpe',
    label: 'Sharpe ratio',
    format: (value) => formatNumber(value, 2),
  },
]

/** A 60/40 portfolio with and without a fifth in trend, 1880–2013. */
export const centuryRows = (): CompareRow[] =>
  CENTURY_METRICS.map((metric) => ({
    id: metric.id,
    label: metric.label,
    cells: {
      clasica: metric.format(CENTURY_MIX.classic[metric.id]),
      mezcla: metric.format(CENTURY_MIX.withTrend[metric.id]),
    },
  }))

export const liveRecordLabel = () =>
  `Bar chart with the annual result of two indexes of managed futures funds: ${periodList(LIVE_RECORD).join('; ')}. 2008 is the Barclay CTA Index; the other years, the SG Trend Index, and 2026 runs to ${formatDate(SG_TREND_2026_DATE)}.`

/** A year of the live record as the prose quotes it, "about" included. */
const recordText = (id: string) => {
  const period = LIVE_RECORD.find((item) => item.id === id)
  return period
    ? `${about(period)}${percent(period.value, period.digits ?? 2)}`
    : ''
}

/** Live-record figures the prose quotes, taken from the same constants as the chart. */
export const liveFacts = () => ({
  year2008: recordText('2008'),
  year2022: recordText('2022'),
  year2024: recordText('2024'),
  year2025: recordText('2025'),
  year2026: recordText('2026'),
  date2026: formatDate(SG_TREND_2026_DATE),
  november2026: percent(-SG_TREND_NOVEMBER_2026, 2),
  firstHalf2025: percent(-SG_TREND_H1_2025, 2),
  firstHalf2025Date: formatDate(SG_TREND_H1_2025_DATE),
  /** The same fall with twice the exposure, ignoring costs and compounding. */
  doubledFirstHalf2025: percent(-SG_TREND_H1_2025 * 2, 0),
})

/* ── crashes ── */

export const crashData = () => periodData(CRASH_MONTHS)

export const crashLabel = () =>
  `Bar chart with the ${formatNumber(CRASH_MONTHS.length)} worst months of the portfolio that buys the winning stocks and sells the losers short, from 1927 to 2013, in date order: ${periodList(CRASH_MONTHS).join('; ')}.`

export const mtumLabel = () =>
  `Bar chart with MTUM’s annual return at net asset value: ${periodList(MTUM_YEARS).join('; ')}. 2026 runs to ${formatDate(MTUM_YTD_DATE)}.`

/** MTUM figures the prose quotes, from the same constants as the chart. */
export const mtumFacts = () => ({
  year2022: percent(-mtumValue('2022'), 2),
  year2024: percent(mtumValue('2024'), 2),
  year2025: percent(mtumValue('2025'), 2),
  year2026: percent(mtumValue('2026'), 2),
  date2026: formatDate(MTUM_YTD_DATE),
})

/* ── funds and Costa Rica ── */

const fundCells = (pick: (fund: Fund) => string) =>
  Object.fromEntries(FUNDS.map((fund) => [fund.id, pick(fund)]))

const feeText = (fund: Fund) =>
  fund.grossFee !== undefined && fund.waiverUntil
    ? `${percent(fund.fee, 2)} with a waiver promised at least until ${formatDate(fund.waiverUntil)}; without it, ${percent(fund.grossFee, 2)}`
    : percent(fund.fee, 2)

const assetsText = (fund: Fund) =>
  `${formatDollars(fund.assets / 1_000_000)} million as of ${formatDate(fund.assetsDate)}`

const yearText = (fund: Fund) => {
  if (fund.ytd !== null && fund.ytdDate)
    return `${signed(fund.ytd, 2)} as of ${formatDate(fund.ytdDate)}${fund.ytdNote ? ', with a somewhat ambiguous cut-off date' : ''}`
  if (fund.lastMonth !== undefined)
    return `Not obtained. In the last month to ${formatDate(fund.assetsDate)}: ${signed(fund.lastMonth, 2)}`
  return 'Not obtained'
}

/** One row per criterion, one column per fund. */
export const fundRows = (): CompareRow[] => [
  {
    id: 'tiene',
    label: 'What it holds',
    cells: fundCells((fund) => fund.holds),
  },
  { id: 'gasto', label: 'Annual expense', cells: fundCells(feeText) },
  { id: 'activos', label: 'Net assets', cells: fundCells(assetsText) },
  {
    id: 'inicio',
    label: 'Trading since',
    cells: fundCells((fund) =>
      fund.since ? formatDate(fund.since) : 'Not obtained',
    ),
  },
  { id: 'resultado', label: 'Result for 2026', cells: fundCells(yearText) },
]

const fundOf = (id: FundId) => FUNDS.find((fund) => fund.id === id) ?? FUNDS[0]

/** Fund figures the prose quotes, from the same constants as the table. */
export const fundFacts = () => {
  const managed = FUNDS.filter((fund) => fund.id !== 'mtum')
  const fees = managed.map((fund) => fund.fee)
  const kmlm = fundOf('kmlm')
  const cta = fundOf('cta')

  return {
    lowFee: percent(Math.min(...fees), 2),
    highFee: percent(Math.max(...fees), 2),
    mtumFee: percent(fundOf('mtum').fee, 2),
    kmlmYear: signed(kmlm.ytd ?? 0, 2),
    ctaYear: signed(cta.ytd ?? 0, 2),
    yearDate: formatDate(kmlm.ytdDate ?? kmlm.assetsDate),
    dispersion: formatNumber(MAN_DISPERSION_POINTS),
  }
}

const colones = (value: number) =>
  `₡${formatNumber(value, Number.isInteger(value) ? 0 : 2)}`

/** Exchange, estate-tax and behaviour figures for the Costa Rican callouts. */
export const costaRicaFacts = () => ({
  buy: colones(BANK_RATES.buy),
  sell: colones(BANK_RATES.sell),
  rateDate: formatDate(BANK_RATES.date),
  roundTrip: percent(1 - BANK_RATES.buy / BANK_RATES.sell),
  threshold: formatDollars(ESTATE_THRESHOLD),
  distribution: formatDollars(KMLM_DISTRIBUTION.amount, 2),
  distributionDate: formatDate(KMLM_DISTRIBUTION.exDate),
  calmGap: formatNumber(BEHAVIOUR_GAP.calm * 100, 1),
  wildGap: formatNumber(BEHAVIOUR_GAP.wild * 100),
})
