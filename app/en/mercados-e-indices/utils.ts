import {
  COMPARISON_COLUMNS,
  ENTRY_FIELDS,
  ENTRY_KEYS,
  NASDAQ100_FACTS,
  SLICE_COLORS,
  SP500_FACTS,
  SWATCHES,
  WORLD_FACTS,
} from '@/app/(es)/mercados-e-indices/constants'
import type {
  CapValues,
  CapWeightRow,
  CapWeightView,
  CompositionView,
  DrawdownView,
  DrillOption,
  DrillRound,
  EntryOutcome,
  EntryView,
  EquityKey,
  IndexChip,
  IndexId,
  IndexProfile,
  LegendItem,
  ReturnsView,
  TableView,
} from '@/app/(es)/mercados-e-indices/types'
import {
  capWeightRows,
  capWeightedReturn,
  clampEntryYear,
  deepestFall,
  partsTotal,
  realAnnualised,
  returnStats,
  settle,
  signTone,
  underwater,
} from '@/app/(es)/mercados-e-indices/utils'
import {
  BASIS_NOTES,
  COMPARISON_RULES,
  DRAWDOWN_COLUMNS,
  DRAWDOWN_EPISODES,
  DRILL_ROUNDS,
  ENTRY_SERIES,
  INDEX_PROFILES,
  LOCAL_MARKET,
  NO_RECOVERY_DATE,
  RETURN_SOURCES_BY_INDEX,
} from '@/app/en/mercados-e-indices/constants'
import type { DonutSlice } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { StatItem } from '@/lib/controls/types'
import {
  ANNUAL_RETURNS,
  ASSETS_EN,
  RETURNS_LAST_YEAR,
} from '@/lib/data/constants'
import { compound, growthPath, mean, recoveryGain } from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYears,
} from '@/lib/format-en/utils'
import { formatPublished } from '@/lib/sources/utils'

// The English text of the lesson. Returns, falls, weights and growth paths
// come from the Spanish route's utils, so both editions show the same figures.

/* ── shared ── */

const FIRST_YEAR = ANNUAL_RETURNS[0].year

const [ENTRY_FIELD] = ENTRY_FIELDS

/** "+18.1": a signed count of percentage points. */
const formatPoints = (value: number) => {
  const points = settle(value, 0.1)
  return `${points > 0 ? '+' : ''}${formatNumber(points, 1)}`
}

/** "added 19.0 percentage points" or "subtracted 9.1 …", by the sign. */
export const describePoints = (value: number) => {
  const points = settle(value, 0.1)
  const verb = points < 0 ? 'subtracted' : 'added'
  return `${verb} ${formatNumber(Math.abs(points), 1)} percentage points`
}

/** Joins names the way a sentence lists them: "A, B and C". */
export const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`

const findAsset = (key: EquityKey) =>
  ASSETS_EN.find((asset) => asset.key === key) ?? ASSETS_EN[0]

/** Calendar-year returns of one index, in percent, from `from` onwards. */
const yearlyRows = (key: EquityKey, from = FIRST_YEAR) =>
  ANNUAL_RETURNS.filter((row) => row.year >= from).map((row) => ({
    year: row.year,
    value: row[key],
  }))

/* ── the cap-weight lab ── */

const capReading = (
  rows: CapWeightRow[],
  top: CapWeightRow,
  indexReturn: number,
  average: number,
) => {
  const spread =
    Math.max(...rows.map((row) => row.weight)) -
    Math.min(...rows.map((row) => row.weight))
  const others = indexReturn - top.contribution

  if (spread < 1e-9)
    return `With all six the same size, each company counts equally and the index returned the same as the simple average: ${formatSignedPercent(average / 100)}.`

  return `The index returned ${formatSignedPercent(settle(indexReturn, 0.1) / 100)} for the year, and the simple average of the six companies was ${formatSignedPercent(average / 100)}. ${top.name} weighs ${formatPercent(top.weight)} and on its own ${describePoints(top.contribution)}. The other five together ${describePoints(others)}.`
}

/** Everything the cap-weight lab draws for the current market values. */
export const capWeightLab = (values: CapValues): CapWeightView => {
  const rows = capWeightRows(values)
  const indexReturn = capWeightedReturn(rows)
  const average = mean(rows.map((row) => row.yearReturn))
  const top = rows.reduce((best, row) =>
    row.weight > best.weight ? row : best,
  )

  return {
    slices: rows.map((row) => ({
      id: row.id,
      label: `${row.name} (${formatSignedPercent(row.yearReturn / 100, 0)})`,
      value: row.weight,
      color: row.color,
    })),
    stats: [
      {
        id: 'indice',
        label: 'Index return',
        value: formatSignedPercent(settle(indexReturn, 0.1) / 100),
        tone: signTone(settle(indexReturn, 0.1)),
        hint: 'Weighted by market cap',
      },
      {
        id: 'promedio',
        label: 'Simple average',
        value: formatSignedPercent(average / 100),
        hint: 'If all six weighed the same',
      },
      {
        id: 'mayor',
        label: 'Weight of the largest',
        value: formatPercent(top.weight),
        hint: top.name,
      },
      {
        id: 'aporte',
        label: 'Contribution of the largest',
        value: `${formatPoints(top.contribution)} pts`,
        tone: signTone(settle(top.contribution, 0.1)),
        hint: 'Percentage points of the index',
      },
    ],
    reading: capReading(rows, top, indexReturn, average),
    label: `Weight of each company in the example index. ${joinList(rows.map((row) => `${row.name} ${formatPercent(row.weight)}`))}.`,
  }
}

/* ── index composition ── */

export const findProfile = (id: IndexId) =>
  INDEX_PROFILES.find((profile) => profile.id === id) ?? INDEX_PROFILES[0]

export const indexName = (id: IndexId) => findProfile(id).name

/**
 * The named slices plus what is left. For a list of holdings the remainder is
 * split in two, so the ten largest lines can be told from everything else.
 */
export const profileSlices = (profile: IndexProfile): DonutSlice[] => {
  const named = partsTotal(profile)
  const isHoldings = profile.breakdown === 'empresas'
  const topTen = isHoldings ? (profile.topTen ?? named) : named

  return [
    ...profile.parts.map((part, index) => ({
      id: `parte-${index + 1}`,
      label: part.label,
      value: part.weight / 100,
      color: SLICE_COLORS[index % SLICE_COLORS.length],
    })),
    ...(topTen > named
      ? [
          {
            id: 'siguientes',
            label: `Holdings ${profile.parts.length + 1} to 10`,
            value: (topTen - named) / 100,
            color: SLICE_COLORS[profile.parts.length % SLICE_COLORS.length],
          },
        ]
      : []),
    {
      id: 'resto',
      label: isHoldings ? 'All the others' : 'Other countries',
      value: (100 - topTen) / 100,
      color: 'muted',
    },
  ]
}

const profileStats = (profile: IndexProfile): StatItem[] => [
  {
    id: 'acciones',
    label: 'Stocks',
    value: formatNumber(profile.stocks),
    hint: profile.stocksHint,
  },
  {
    id: 'mercados',
    label: 'Markets',
    value: formatNumber(profile.markets),
    hint: profile.marketsHint,
  },
  ...(profile.topTen === null
    ? []
    : [
        {
          id: 'diez',
          label: 'Ten largest lines',
          value: formatPercent(profile.topTen / 100),
          hint: 'Of the index',
        },
      ]),
  {
    id: 'mayor',
    label: 'Largest weight',
    value: formatPercent(profile.parts[0].weight / 100),
    hint: profile.parts[0].label,
  },
]

/** What the composition explorer shows for one index. */
export const compositionExplorer = (id: IndexId): CompositionView => {
  const profile = findProfile(id)
  const slices = profileSlices(profile)
  const subject = profile.breakdown === 'paises' ? 'by country' : 'by company'

  return {
    slices,
    stats: profileStats(profile),
    reading: `${profile.note} Weights as of ${formatDate(profile.asOf)}.`,
    label: `Breakdown of the ${profile.name} ${subject}. ${joinList(slices.map((slice) => `${slice.label} ${formatPercent(slice.value)}`))}.`,
    source: profile.source,
  }
}

export const buildIndexChips = (
  activeId: IndexId,
  onSelect: (id: IndexId) => void,
): IndexChip[] =>
  INDEX_PROFILES.map((profile) => ({
    id: profile.id,
    name: profile.name,
    isActive: profile.id === activeId,
    onSelect: () => onSelect(profile.id),
  }))

/* ── which index holds this? ── */

/** Round `turn` of the drill; after the last one the series starts over. */
export const drillRound = (turn: number): DrillRound =>
  DRILL_ROUNDS[(turn - 1) % DRILL_ROUNDS.length]

export const drillProgress = (turn: number) =>
  `Round ${formatNumber(((turn - 1) % DRILL_ROUNDS.length) + 1)} of ${formatNumber(DRILL_ROUNDS.length)}`

export const buildDrillOptions = (
  round: DrillRound,
  picked: IndexId | null,
  onPick: (id: IndexId) => void,
): DrillOption[] =>
  round.options.map((id) => ({
    id,
    name: indexName(id),
    state:
      picked === null
        ? 'idle'
        : id === round.answer
          ? 'correct'
          : id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(id),
  }))

export const drillStats = (
  right: number,
  total: number,
  streak: number,
): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${formatNumber(right)} of ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: IndexId | null) => {
  if (picked === null) return ''
  return picked === round.answer
    ? `Correct: the ${indexName(round.answer)}. ${round.explanation}`
    : `It was the ${indexName(round.answer)}. ${round.explanation}`
}

/* ── the historical record ── */

/** One bar per calendar year, green or red by sign, with its summary. */
export const returnsExplorer = (key: EquityKey): ReturnsView => {
  const asset = findAsset(key)
  const stats = returnStats(key)

  return {
    data: signFill(
      yearlyRows(key).map((row) => ({
        year: row.year,
        value: row.value / 100,
      })),
      'value',
    ),
    series: [{ key: 'value', label: asset.label, color: asset.color }],
    stats: [
      {
        id: 'anual',
        label: 'Compound annual return',
        value: formatPercent(stats.rate),
        hint: `${FIRST_YEAR} to ${RETURNS_LAST_YEAR}`,
      },
      {
        id: 'mejor',
        label: 'Best year',
        value: formatSignedPercent(stats.best.value / 100),
        tone: 'good',
        hint: String(stats.best.year),
      },
      {
        id: 'peor',
        label: 'Worst year',
        value: formatSignedPercent(stats.worst.value / 100),
        tone: 'bad',
        hint: String(stats.worst.year),
      },
      {
        id: 'negativos',
        label: 'Years in the red',
        value: `${formatNumber(stats.negatives)} of ${formatNumber(stats.years)}`,
        hint: 'Calendar years',
      },
    ],
    reading: `Between ${FIRST_YEAR} and ${RETURNS_LAST_YEAR}, $1 in the ${asset.label} grew to ${formatDollars(stats.growth, 2)}: ${formatPercent(stats.rate)} a year, compounded. The years ranged from ${formatSignedPercent(stats.worst.value / 100)} in ${stats.worst.year} to ${formatSignedPercent(stats.best.value / 100)} in ${stats.best.year}, and ${formatNumber(stats.negatives)} of the ${formatNumber(stats.years)} closed in the red. ${BASIS_NOTES[key]}`,
    label: `Return in each calendar year of the ${asset.label}, from ${FIRST_YEAR} to ${RETURNS_LAST_YEAR}. The best was ${stats.best.year} and the worst ${stats.worst.year}.`,
    sources: RETURN_SOURCES_BY_INDEX[key],
  }
}

/** How far below its earlier high the index closed each year. */
export const drawdownExplorer = (key: EquityKey): DrawdownView => {
  const asset = findAsset(key)
  const fall = deepestFall(key)
  const depths = underwater(fall.path).slice(1)
  const below = depths.filter((depth) => depth < 0).length
  const recovery =
    fall.recoveryYear === null
      ? `At the end of ${RETURNS_LAST_YEAR} it had not regained its ${fall.peakYear} high.`
      : `It regained its ${fall.peakYear} high at the end of ${fall.recoveryYear}, ${formatYears(fall.recoveryYear - fall.peakYear)} later.`

  return {
    data: depths.map((depth, index) => ({
      year: FIRST_YEAR + index,
      value: depth,
    })),
    series: [{ key: 'value', label: asset.label, color: 'bear' }],
    stats: [
      {
        id: 'caida',
        label: 'Deepest fall',
        value: formatPercent(fall.depth),
        tone: 'bad',
        hint: `End of ${fall.peakYear} to end of ${fall.troughYear}`,
      },
      {
        id: 'subida',
        label: 'Rise needed to get back',
        value: formatSignedPercent(recoveryGain(-fall.depth)),
        hint: 'From the lowest point',
      },
      {
        id: 'recuperacion',
        label: 'Back at the high',
        value:
          fall.recoveryYear === null ? 'Pending' : String(fall.recoveryYear),
        hint:
          fall.recoveryYear === null
            ? `At the end of ${RETURNS_LAST_YEAR}`
            : `${formatYears(fall.recoveryYear - fall.peakYear)} later`,
      },
      {
        id: 'debajo',
        label: 'Closes below a high',
        value: `${formatNumber(below)} of ${formatNumber(depths.length)}`,
        hint: 'Calendar years',
      },
    ],
    reading: `With year-end closes, the deepest fall of the ${asset.label} between ${FIRST_YEAR} and ${RETURNS_LAST_YEAR} was ${formatPercent(-fall.depth)}, from the end of ${fall.peakYear} to the end of ${fall.troughYear}. ${recovery} ${BASIS_NOTES[key]}`,
    label: `Distance of the ${asset.label} from its earlier high at the end of each year, from ${FIRST_YEAR} to ${RETURNS_LAST_YEAR}. The deepest was at the end of ${fall.troughYear}.`,
    sources: RETURN_SOURCES_BY_INDEX[key],
  }
}

/** Depth of a sourced episode, as a negative fraction. */
const episodeDepth = (id: string) =>
  (DRAWDOWN_EPISODES.find((episode) => episode.id === id)?.depth ?? 0) / 100

/** The falls the sources measured, as rows of a comparison table. */
export const drawdownTable = (): TableView => ({
  columns: DRAWDOWN_COLUMNS,
  rows: DRAWDOWN_EPISODES.map((episode) => ({
    id: episode.id,
    label: episode.label,
    cells: {
      base: episode.basis,
      tramo: episode.span,
      caida: formatPercent(episode.depth / 100),
      recuperacion: episode.recovery ?? NO_RECOVERY_DATE,
    },
  })),
})

/* ── the entry-year lab ── */

/** What one dollar became in each index, best first. */
export const entryOutcomes = (start: number): EntryOutcome[] =>
  ENTRY_KEYS.map((key) => {
    const stats = returnStats(key, start)
    const series = ENTRY_SERIES.find((item) => item.key === key)
    return {
      key,
      label: series?.label ?? findAsset(key).label,
      final: stats.growth,
      rate: stats.rate,
    }
  }).sort((a, b) => b.final - a.final)

/** What changed with entry one year later (or earlier, at the slider's end). */
export const entryNeighbour = (start: number, outcomes: EntryOutcome[]) => {
  const isLast = start >= ENTRY_FIELD.max
  const other = isLast ? start - 1 : start + 1
  const lead = `With entry ${isLast ? 'one year earlier' : 'one year later'}, in ${other},`
  const others = entryOutcomes(other)
  const sameOrder = others.every(
    (outcome, index) => outcome.key === outcomes[index].key,
  )
  if (!sameOrder)
    return `${lead} the order became ${joinList(others.map((outcome) => outcome.label))}.`

  const [leader] = outcomes
  const now = formatPercent(leader.rate)
  const then = formatPercent(others[0].rate)
  return now === then
    ? `${lead} the order did not change and the ${leader.label} also returned ${then} a year.`
    : `${lead} the order did not change and the ${leader.label} returned ${then} a year, instead of ${now}.`
}

/**
 * The Nasdaq-100 series leaves out dividends. When a total-return index beat
 * it by less than the dividend yield of the QQQ fund, the data cannot say
 * which of the two returned more.
 */
export const dividendCaveat = (outcomes: EntryOutcome[]) => {
  const nasdaq = outcomes.find((outcome) => outcome.key === 'nasdaq100')
  if (nasdaq === undefined) return ''
  const rival = outcomes.find(
    (outcome) =>
      outcome.key !== 'nasdaq100' &&
      outcome.rate > nasdaq.rate &&
      (outcome.rate - nasdaq.rate) * 100 < NASDAQ100_FACTS.qqqDividendYield,
  )
  if (rival === undefined) return ''

  const gap = (rival.rate - nasdaq.rate) * 100
  return `The ${rival.label} ended above the Nasdaq-100 by ${formatNumber(gap, gap < 0.1 ? 2 : 1)} percentage points a year, less than the ${formatPercent(NASDAQ100_FACTS.qqqDividendYield / 100, 2)} the QQQ fund paid in dividends in ${formatPublished(NASDAQ100_FACTS.qqqDividendYieldAsOf, 'en')}. Because this Nasdaq-100 series does not count dividends, these data cannot tell which of the two returned more.`
}

/** Growth of one dollar in three indexes from the start of `year`. */
export const entryYearLab = (year: number): EntryView => {
  const start = clampEntryYear(year)
  const outcomes = entryOutcomes(start)
  const paths = ENTRY_KEYS.map((key) =>
    growthPath(yearlyRows(key, start).map((row) => row.value)),
  )
  const years = RETURNS_LAST_YEAR - start + 1

  return {
    // The first point is the close of the year before the entry year.
    data: paths[0].map((_, index) => ({
      year: start - 1 + index,
      ...Object.fromEntries(
        ENTRY_KEYS.map((key, position) => [key, paths[position][index]]),
      ),
    })),
    stats: [
      ...ENTRY_KEYS.map((key) => {
        const outcome = outcomes.find((item) => item.key === key) ?? outcomes[0]
        return {
          id: key,
          label: outcome.label,
          value: formatDollars(outcome.final, 2),
          hint: `${formatPercent(outcome.rate)} a year`,
        }
      }),
      {
        id: 'periodo',
        label: 'Period',
        value: formatYears(years),
        hint: `Start of ${start} to end of ${RETURNS_LAST_YEAR}`,
      },
    ],
    reading: [
      `$1 put into each index at the start of ${start} was worth, at the end of ${RETURNS_LAST_YEAR}, ${joinList(outcomes.map((outcome) => `${formatDollars(outcome.final, 2)} in the ${outcome.label}`))}.`,
      dividendCaveat(outcomes),
      entryNeighbour(start, outcomes),
    ]
      .filter(Boolean)
      .join(' '),
    label: `Growth of $1 in ${joinList(outcomes.map((outcome) => `the ${outcome.label}`))} from the start of ${start} to the end of ${RETURNS_LAST_YEAR}.`,
  }
}

export const entryLegend = (): LegendItem[] =>
  ENTRY_SERIES.map((series) => ({
    id: series.key,
    label: series.label,
    swatch: SWATCHES[series.color],
  }))

/* ── the S&P 500 and the Nasdaq-100 side by side ── */

export const indexComparison = (): TableView => {
  const sp500 = returnStats('sp500')
  const nasdaq100 = returnStats('nasdaq100')
  const period = `${FIRST_YEAR} to ${RETURNS_LAST_YEAR}`

  return {
    columns: COMPARISON_COLUMNS,
    rows: [
      ...COMPARISON_RULES,
      {
        id: 'diez',
        label: 'Weight of the ten largest',
        cells: {
          sp500: `${formatPercent(SP500_FACTS.topTenWeight / 100)} (${formatDate(SP500_FACTS.asOf)})`,
          nasdaq100: `${formatPercent(NASDAQ100_FACTS.topTenWeight / 100)} (${formatDate(NASDAQ100_FACTS.asOf)})`,
        },
      },
      {
        id: 'desviacion',
        label: `Annual standard deviation, ${period}`,
        cells: {
          sp500: formatPercent(sp500.deviation / 100),
          nasdaq100: `${formatPercent(nasdaq100.deviation / 100)} (price only)`,
        },
      },
      {
        id: 'peor',
        label: 'Worst calendar year',
        cells: {
          sp500: `${formatSignedPercent(sp500.worst.value / 100)} (${sp500.worst.year})`,
          nasdaq100: `${formatSignedPercent(nasdaq100.worst.value / 100)} (${nasdaq100.worst.year}, price only)`,
        },
      },
      {
        id: 'mejor',
        label: 'Best calendar year',
        cells: {
          sp500: `${formatSignedPercent(sp500.best.value / 100)} (${sp500.best.year})`,
          nasdaq100: `${formatSignedPercent(nasdaq100.best.value / 100)} (${nasdaq100.best.year}, price only)`,
        },
      },
    ],
  }
}

/* ── figures for the prose, formatted once ── */

export const localMarketFacts = () => ({
  month: LOCAL_MARKET.month,
  total: `₡${formatNumber(LOCAL_MARKET.totalMillions / 1_000_000, 3)} trillion`,
  publicShare: formatPercent(LOCAL_MARKET.publicShare),
  equity: `₡${formatNumber(LOCAL_MARKET.equityMillions)} million`,
  /** Colones of shares for every 100,000 colones traded. */
  equityPerHundredThousand: formatColones(
    (LOCAL_MARKET.equityMillions / LOCAL_MARKET.totalMillions) * 100_000,
  ),
  hundredThousand: formatColones(100_000),
})

export const sp500Facts = () => ({
  asOf: formatDate(SP500_FACTS.asOf),
  lines: formatNumber(SP500_FACTS.lines),
  topTen: formatPercent(SP500_FACTS.topTenWeight / 100),
  tech: formatPercent(SP500_FACTS.techWeight / 100),
  minimumCap: `$${formatNumber(SP500_FACTS.minimumCapMillions / 1000, 1)} billion`,
  minimumCapSince: formatDate(SP500_FACTS.minimumCapSince),
  seasoningMonths: formatNumber(SP500_FACTS.seasoningMonths),
  rulesConfirmed: formatDate(SP500_FACTS.rulesConfirmed),
  indexValue: `$${formatNumber(SP500_FACTS.indexValue, 1)} trillion`,
  indexValueAsOf: formatDate(SP500_FACTS.indexValueAsOf),
  concentrationAsOf: formatDate(SP500_FACTS.concentrationAsOf),
  topTenAugust: formatPercent(SP500_FACTS.topTenAugust / 100),
  topTwentyAugust: formatPercent(SP500_FACTS.topTwentyAugust / 100),
  topFiftyAugust: formatPercent(SP500_FACTS.topFiftyAugust / 100),
})

export const nasdaqFacts = () => {
  const sp500 = returnStats('sp500')
  const nasdaq100 = returnStats('nasdaq100')

  return {
    asOf: formatDate(NASDAQ100_FACTS.asOf),
    topTen: formatPercent(NASDAQ100_FACTS.topTenWeight / 100),
    sp500TopTen: formatPercent(SP500_FACTS.topTenWeight / 100),
    topTenGap: formatNumber(
      NASDAQ100_FACTS.topTenWeight - SP500_FACTS.topTenWeight,
      1,
    ),
    costcoRank: formatNumber(NASDAQ100_FACTS.costcoRank),
    specialRebalance: formatDate(NASDAQ100_FACTS.specialRebalance),
    fastEntrySince: formatDate(NASDAQ100_FACTS.fastEntrySince),
    fastEntryRank: formatNumber(NASDAQ100_FACTS.fastEntryRank),
    fastEntryTradingDays: formatNumber(NASDAQ100_FACTS.fastEntryTradingDays),
    spacexEntry: formatDate(NASDAQ100_FACTS.spacexEntry),
    spacexValue: `$${formatNumber(NASDAQ100_FACTS.spacexValue, 1)} trillion`,
    spacexStartWeight: formatPercent(
      NASDAQ100_FACTS.spacexStartWeight / 100,
      0,
    ),
    period: `${FIRST_YEAR} and ${RETURNS_LAST_YEAR}`,
    deviation: formatPercent(nasdaq100.deviation / 100),
    sp500Deviation: formatPercent(sp500.deviation / 100),
  }
}

export const worldFacts = () => {
  const acwi = findProfile('acwi')
  const ftseGlobal = findProfile('ftse-global')

  return {
    asOf: formatDate(WORLD_FACTS.asOf),
    acwiCoverage: formatPercent(WORLD_FACTS.acwiCoverage / 100, 0),
    acwiStocks: formatNumber(acwi.stocks),
    ftseGlobalStocks: formatNumber(ftseGlobal.stocks),
    ftseGlobalMarkets: formatNumber(ftseGlobal.markets),
    usInAcwi: formatPercent(WORLD_FACTS.usInAcwi / 100),
    usInFtseGlobal: formatPercent(WORLD_FACTS.usInFtseGlobal / 100),
    acwiTopTen: formatPercent(WORLD_FACTS.acwiTopTen / 100),
    developedShare: formatPercent(
      WORLD_FACTS.worldValue / WORLD_FACTS.acwiValue,
    ),
    emergingShare: formatPercent(
      WORLD_FACTS.emergingValue / WORLD_FACTS.acwiValue,
    ),
    koreaInMsciEmerging: formatPercent(WORLD_FACTS.koreaInMsciEmerging / 100),
    koreaInFtseDeveloped: formatPercent(WORLD_FACTS.koreaInFtseDeveloped / 100),
    greeceFtseMove: formatDate(WORLD_FACTS.greeceFtseMove),
    taiwan: formatPercent(WORLD_FACTS.taiwanInMsciEmerging / 100),
    china: formatPercent(WORLD_FACTS.chinaInMsciEmerging / 100),
    topFour: formatPercent(WORLD_FACTS.topFourInMsciEmerging / 100),
    tsmc: formatPercent(WORLD_FACTS.tsmcInMsciEmerging / 100),
    brazil: formatPercent(WORLD_FACTS.brazilInMsciEmerging / 100),
  }
}

export const recordFacts = () => {
  const sp500 = returnStats('sp500')
  const sp500Fall = deepestFall('sp500')
  const lostDecade = compound(
    yearlyRows('sp500', 2000)
      .filter((row) => row.year <= 2009)
      .map((row) => row.value),
  )

  return {
    firstYear: String(FIRST_YEAR),
    lastYear: String(RETURNS_LAST_YEAR),
    years: formatNumber(sp500.years),
    sp500Rate: formatPercent(sp500.rate),
    sp500Real: formatPercent(realAnnualised('sp500')),
    sp500Final: formatDollars(sp500.growth, 2),
    sp500Best: formatSignedPercent(sp500.best.value / 100),
    sp500BestYear: String(sp500.best.year),
    sp500Worst: formatSignedPercent(sp500.worst.value / 100),
    sp500WorstLoss: formatPercent(-sp500.worst.value / 100),
    sp500WorstYear: String(sp500.worst.year),
    halfFall: formatPercent(0.5, 0),
    halfFallGain: formatPercent(recoveryGain(0.5), 0),
    sp500DecadeLoss: formatPercent(1 - lostDecade),
    sp500YearEndFall: formatPercent(-sp500Fall.depth),
    sp500FallFrom: String(sp500Fall.peakYear),
    sp500FallTo: String(sp500Fall.troughYear),
    sp500DailyFall: formatPercent(-episodeDepth('sp500-2007-diario')),
    sp500MonthlyFall: formatPercent(-episodeDepth('sp500-2007-mensual')),
    nasdaqMonthlyFall: formatPercent(-episodeDepth('nasdaq-2000')),
  }
}

/** Yearly compound rate of one index from the start of `from`, as a fraction. */
const rateFrom = (key: EquityKey, from = FIRST_YEAR) =>
  returnStats(key, from).rate

/** "3.2": the gap between two rates, in percentage points. */
const formatGap = (higher: number, lower: number) =>
  formatNumber(settle((higher - lower) * 100, 0.1), 1)

/** The rates the entry section compares, by entry year. */
export const entryFacts = () => ({
  firstYear: String(FIRST_YEAR),
  lastYear: String(RETURNS_LAST_YEAR),
  sp500Rate: formatPercent(rateFrom('sp500')),
  nasdaqRate: formatPercent(rateFrom('nasdaq100')),
  nasdaqLead: formatGap(rateFrom('nasdaq100'), rateFrom('sp500')),
  sp500From2000: formatPercent(rateFrom('sp500', 2000)),
  nasdaqFrom2000: formatPercent(rateFrom('nasdaq100', 2000)),
  sp500Lead2000: formatGap(
    rateFrom('sp500', 2000),
    rateFrom('nasdaq100', 2000),
  ),
  qqqYield: formatPercent(NASDAQ100_FACTS.qqqDividendYield / 100, 2),
  qqqYieldAsOf: formatPublished(NASDAQ100_FACTS.qqqDividendYieldAsOf, 'en'),
  sp500From2010: formatPercent(rateFrom('sp500', 2010)),
  nasdaqFrom2010: formatPercent(rateFrom('nasdaq100', 2010)),
  emFrom2010: formatPercent(rateFrom('em', 2010)),
  sp500From1999: formatPercent(rateFrom('sp500', 1999)),
  emFrom1999: formatPercent(rateFrom('em', 1999)),
})
