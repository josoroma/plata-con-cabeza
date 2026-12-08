import {
  BASIS_NOTES,
  COMPARISON_COLUMNS,
  COMPARISON_RULES,
  DRAWDOWN_COLUMNS,
  DRAWDOWN_EPISODES,
  DRILL_ROUNDS,
  ENTRY_FIELDS,
  ENTRY_KEYS,
  ENTRY_SERIES,
  INDEX_PROFILES,
  LOCAL_MARKET,
  NASDAQ100_FACTS,
  NO_RECOVERY_DATE,
  RETURN_SOURCES_BY_INDEX,
  SLICE_COLORS,
  SP500_FACTS,
  SWATCHES,
  TOY_COMPANIES,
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
import type { DonutSlice } from '@/lib/charts/types'
import { signFill } from '@/lib/charts/utils'
import type { StatItem, StatTone } from '@/lib/controls/types'
import { ANNUAL_RETURNS, ASSETS, RETURNS_LAST_YEAR } from '@/lib/data/constants'
import type { Drawdown } from '@/lib/finance/types'
import {
  annualised,
  compound,
  deviation,
  growthPath,
  maxDrawdown,
  mean,
  realRate,
  recoveryGain,
  weighted,
} from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYears,
} from '@/lib/format/utils'
import { formatPublished } from '@/lib/sources/utils'

/* ── shared ── */

const FIRST_YEAR = ANNUAL_RETURNS[0].year

const [ENTRY_FIELD] = ENTRY_FIELDS

export const signTone = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

/** Drops rounding dust so a value never prints as "−0,0". */
export const settle = (value: number, step: number) =>
  Math.abs(value) < step / 2 ? 0 : value

/** "+18,1": a signed count of percentage points. */
const formatPoints = (value: number) => {
  const points = settle(value, 0.1)
  return `${points > 0 ? '+' : ''}${formatNumber(points, 1)}`
}

/** "aportó 19,0 puntos porcentuales" or "restó 9,1 …", by the sign. */
export const describePoints = (value: number, plural = false) => {
  const points = settle(value, 0.1)
  const verb =
    points < 0
      ? plural
        ? 'restaron'
        : 'restó'
      : plural
        ? 'aportaron'
        : 'aportó'
  return `${verb} ${formatNumber(Math.abs(points), 1)} puntos porcentuales`
}

/** "$7,53" → "US$7,53", as the prose writes dollar amounts. */
const formatUsd = (value: number, digits = 0) =>
  `US${formatDollars(value, digits)}`

/** Joins names the way a sentence lists them: "A, B y C". */
export const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`

const findAsset = (key: EquityKey) =>
  ASSETS.find((asset) => asset.key === key) ?? ASSETS[0]

/** Calendar-year returns of one index, in percent, from `from` onwards. */
const yearlyRows = (key: EquityKey, from = FIRST_YEAR) =>
  ANNUAL_RETURNS.filter((row) => row.year >= from).map((row) => ({
    year: row.year,
    value: row[key],
  }))

/* ── the cap-weight lab ── */

/** Each company's share of the index and what it adds to the index return. */
export const capWeightRows = (values: CapValues): CapWeightRow[] => {
  const total = TOY_COMPANIES.reduce(
    (sum, company) => sum + values[company.id],
    0,
  )

  return TOY_COMPANIES.map((company) => {
    const weight = total > 0 ? values[company.id] / total : 0
    return { ...company, weight, contribution: weight * company.yearReturn }
  })
}

/** Return of the toy index for the year, in percent. */
export const capWeightedReturn = (rows: CapWeightRow[]) =>
  weighted(
    rows.map((row) => row.yearReturn),
    rows.map((row) => row.weight),
  )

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
    return `Con las seis del mismo tamaño, cada empresa cuenta igual y el índice rindió lo mismo que el promedio simple: ${formatSignedPercent(average / 100)}.`

  return `El índice rindió ${formatSignedPercent(settle(indexReturn, 0.1) / 100)} en el año, y el promedio simple de las seis empresas fue ${formatSignedPercent(average / 100)}. ${top.name} pesa ${formatPercent(top.weight)} y por sí sola ${describePoints(top.contribution)}. Las otras cinco juntas ${describePoints(others, true)}.`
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
        label: 'Rendimiento del índice',
        value: formatSignedPercent(settle(indexReturn, 0.1) / 100),
        tone: signTone(settle(indexReturn, 0.1)),
        hint: 'Ponderado por capitalización',
      },
      {
        id: 'promedio',
        label: 'Promedio simple',
        value: formatSignedPercent(average / 100),
        hint: 'Si las seis pesaran igual',
      },
      {
        id: 'mayor',
        label: 'Peso de la mayor',
        value: formatPercent(top.weight),
        hint: top.name,
      },
      {
        id: 'aporte',
        label: 'Aporte de la mayor',
        value: `${formatPoints(top.contribution)} pts`,
        tone: signTone(settle(top.contribution, 0.1)),
        hint: 'Puntos porcentuales del índice',
      },
    ],
    reading: capReading(rows, top, indexReturn, average),
    label: `Peso de cada empresa en el índice de ejemplo. ${joinList(rows.map((row) => `${row.name} ${formatPercent(row.weight)}`))}.`,
  }
}

/* ── index composition ── */

export const findProfile = (id: IndexId) =>
  INDEX_PROFILES.find((profile) => profile.id === id) ?? INDEX_PROFILES[0]

export const indexName = (id: IndexId) => findProfile(id).name

export const partsTotal = (profile: IndexProfile) =>
  profile.parts.reduce((sum, part) => sum + part.weight, 0)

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
            label: `Puestos ${profile.parts.length + 1} a 10`,
            value: (topTen - named) / 100,
            color: SLICE_COLORS[profile.parts.length % SLICE_COLORS.length],
          },
        ]
      : []),
    {
      id: 'resto',
      label: isHoldings ? 'Todas las demás' : 'Los demás países',
      value: (100 - topTen) / 100,
      color: 'muted',
    },
  ]
}

const profileStats = (profile: IndexProfile): StatItem[] => [
  {
    id: 'acciones',
    label: 'Acciones',
    value: formatNumber(profile.stocks),
    hint: profile.stocksHint,
  },
  {
    id: 'mercados',
    label: 'Mercados',
    value: formatNumber(profile.markets),
    hint: profile.marketsHint,
  },
  ...(profile.topTen === null
    ? []
    : [
        {
          id: 'diez',
          label: 'Diez mayores líneas',
          value: formatPercent(profile.topTen / 100),
          hint: 'Del índice',
        },
      ]),
  {
    id: 'mayor',
    label: 'Mayor peso',
    value: formatPercent(profile.parts[0].weight / 100),
    hint: profile.parts[0].label,
  },
]

/** What the composition explorer shows for one index. */
export const compositionExplorer = (id: IndexId): CompositionView => {
  const profile = findProfile(id)
  const slices = profileSlices(profile)
  const subject = profile.breakdown === 'paises' ? 'por país' : 'por empresa'

  return {
    slices,
    stats: profileStats(profile),
    reading: `${profile.note} Pesos al ${formatDate(profile.asOf)}.`,
    label: `Reparto del ${profile.name} ${subject}. ${joinList(slices.map((slice) => `${slice.label} ${formatPercent(slice.value)}`))}.`,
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
  `Ronda ${formatNumber(((turn - 1) % DRILL_ROUNDS.length) + 1)} de ${formatNumber(DRILL_ROUNDS.length)}`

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
    label: 'Aciertos',
    value: `${formatNumber(right)} de ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]

export const drillFeedback = (round: DrillRound, picked: IndexId | null) => {
  if (picked === null) return ''
  return picked === round.answer
    ? `Correcto: ${indexName(round.answer)}. ${round.explanation}`
    : `Era ${indexName(round.answer)}. ${round.explanation}`
}

/* ── the historical record ── */

/** Headline numbers of one index from `from` to the last bundled year. */
export const returnStats = (key: EquityKey, from = FIRST_YEAR) => {
  const rows = yearlyRows(key, from)
  const values = rows.map((row) => row.value)
  const growth = compound(values)

  return {
    years: rows.length,
    growth,
    /** Yearly compound rate, as a fraction. */
    rate: annualised(growth, rows.length),
    best: rows.reduce((top, row) => (row.value > top.value ? row : top)),
    worst: rows.reduce((low, row) => (row.value < low.value ? row : low)),
    negatives: values.filter((value) => value < 0).length,
    /** Standard deviation of the yearly returns, in percent. */
    deviation: deviation(values),
  }
}

/** Compound rate after US inflation, as a fraction. */
export const realAnnualised = (key: EquityKey, from = FIRST_YEAR) => {
  const prices = ANNUAL_RETURNS.filter((row) => row.year >= from).map(
    (row) => row.cpi,
  )
  const inflation = annualised(compound(prices), prices.length)
  return realRate(returnStats(key, from).rate, inflation)
}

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
        label: 'Rendimiento anual compuesto',
        value: formatPercent(stats.rate),
        hint: `${FIRST_YEAR} a ${RETURNS_LAST_YEAR}`,
      },
      {
        id: 'mejor',
        label: 'Mejor año',
        value: formatSignedPercent(stats.best.value / 100),
        tone: 'good',
        hint: String(stats.best.year),
      },
      {
        id: 'peor',
        label: 'Peor año',
        value: formatSignedPercent(stats.worst.value / 100),
        tone: 'bad',
        hint: String(stats.worst.year),
      },
      {
        id: 'negativos',
        label: 'Años en negativo',
        value: `${formatNumber(stats.negatives)} de ${formatNumber(stats.years)}`,
        hint: 'Años calendario',
      },
    ],
    reading: `Entre ${FIRST_YEAR} y ${RETURNS_LAST_YEAR}, US$1 en el ${asset.label} se convirtió en ${formatUsd(stats.growth, 2)}: ${formatPercent(stats.rate)} anual compuesto. Los años fueron desde ${formatSignedPercent(stats.worst.value / 100)} en ${stats.worst.year} hasta ${formatSignedPercent(stats.best.value / 100)} en ${stats.best.year}, y ${formatNumber(stats.negatives)} de los ${formatNumber(stats.years)} cerraron en negativo. ${BASIS_NOTES[key]}`,
    label: `Rendimiento de cada año calendario del ${asset.label}, de ${FIRST_YEAR} a ${RETURNS_LAST_YEAR}. El mejor fue ${stats.best.year} y el peor ${stats.worst.year}.`,
    sources: RETURN_SOURCES_BY_INDEX[key],
  }
}

/** Distance of each point of a path from its running high, as a fraction. */
export const underwater = (path: number[]) => {
  let high = 0
  return path.map((value) => {
    high = Math.max(high, value)
    return high > 0 ? value / high - 1 : 0
  })
}

/** Index of the first point back at the earlier high, or null if none yet. */
export const recoveryIndex = (path: number[], { peak, trough }: Drawdown) => {
  const index = path.findIndex(
    (value, position) => position > trough && value >= path[peak],
  )
  return index === -1 ? null : index
}

/** The deepest year-end fall of an index: when, how deep, how long. */
export const deepestFall = (key: EquityKey) => {
  const path = growthPath(yearlyRows(key).map((row) => row.value))
  const fall = maxDrawdown(path)
  const recovered = recoveryIndex(path, fall)
  // The path starts at the close of the year before the first return.
  const yearAt = (index: number) => FIRST_YEAR - 1 + index

  return {
    path,
    depth: fall.depth,
    peakYear: yearAt(fall.peak),
    troughYear: yearAt(fall.trough),
    recoveryYear: recovered === null ? null : yearAt(recovered),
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
      ? `Al cierre de ${RETURNS_LAST_YEAR} no había vuelto al máximo de ${fall.peakYear}.`
      : `Volvió al máximo de ${fall.peakYear} al cierre de ${fall.recoveryYear}, ${formatYears(fall.recoveryYear - fall.peakYear)} después.`

  return {
    data: depths.map((depth, index) => ({
      year: FIRST_YEAR + index,
      value: depth,
    })),
    series: [{ key: 'value', label: asset.label, color: 'bear' }],
    stats: [
      {
        id: 'caida',
        label: 'Caída más honda',
        value: formatPercent(fall.depth),
        tone: 'bad',
        hint: `Cierre de ${fall.peakYear} a cierre de ${fall.troughYear}`,
      },
      {
        id: 'subida',
        label: 'Subida para volver',
        value: formatSignedPercent(recoveryGain(-fall.depth)),
        hint: 'Desde el punto más bajo',
      },
      {
        id: 'recuperacion',
        label: 'Volvió al máximo',
        value:
          fall.recoveryYear === null ? 'Pendiente' : String(fall.recoveryYear),
        hint:
          fall.recoveryYear === null
            ? `Al cierre de ${RETURNS_LAST_YEAR}`
            : `${formatYears(fall.recoveryYear - fall.peakYear)} después`,
      },
      {
        id: 'debajo',
        label: 'Cierres bajo un máximo',
        value: `${formatNumber(below)} de ${formatNumber(depths.length)}`,
        hint: 'Años calendario',
      },
    ],
    reading: `Con cierres de fin de año, la caída más honda del ${asset.label} entre ${FIRST_YEAR} y ${RETURNS_LAST_YEAR} fue de ${formatPercent(-fall.depth)}, del cierre de ${fall.peakYear} al de ${fall.troughYear}. ${recovery} ${BASIS_NOTES[key]}`,
    label: `Distancia del ${asset.label} a su máximo anterior al cierre de cada año, de ${FIRST_YEAR} a ${RETURNS_LAST_YEAR}. La más honda fue al cierre de ${fall.troughYear}.`,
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

/** Keeps the entry year inside the slider's range. */
export const clampEntryYear = (year: number) =>
  Math.min(ENTRY_FIELD.max, Math.max(ENTRY_FIELD.min, Math.round(year)))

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
  const lead = `Con entrada ${isLast ? 'un año antes' : 'un año después'}, en ${other},`
  const others = entryOutcomes(other)
  const sameOrder = others.every(
    (outcome, index) => outcome.key === outcomes[index].key,
  )
  if (!sameOrder)
    return `${lead} el orden pasó a ser ${joinList(others.map((outcome) => outcome.label))}.`

  const [leader] = outcomes
  const now = formatPercent(leader.rate)
  const then = formatPercent(others[0].rate)
  return now === then
    ? `${lead} el orden no cambió y el ${leader.label} también rindió ${then} al año.`
    : `${lead} el orden no cambió y el ${leader.label} rindió ${then} al año, en lugar de ${now}.`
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
  return `El ${rival.label} quedó arriba del Nasdaq-100 por ${formatNumber(gap, gap < 0.1 ? 2 : 1)} puntos porcentuales al año, menos que el ${formatPercent(NASDAQ100_FACTS.qqqDividendYield / 100, 2)} que pagaba en dividendos el fondo QQQ en ${formatPublished(NASDAQ100_FACTS.qqqDividendYieldAsOf)}. Como esta serie del Nasdaq-100 no cuenta dividendos, con estos datos no se sabe cuál de los dos rindió más.`
}

/** Growth of one dollar in three indices from the start of `year`. */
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
          hint: `${formatPercent(outcome.rate)} anual`,
        }
      }),
      {
        id: 'periodo',
        label: 'Periodo',
        value: formatYears(years),
        hint: `Inicio de ${start} a cierre de ${RETURNS_LAST_YEAR}`,
      },
    ],
    reading: [
      `US$1 puesto en cada índice al inicio de ${start} llegó al cierre de ${RETURNS_LAST_YEAR} a ${joinList(outcomes.map((outcome) => `${formatUsd(outcome.final, 2)} en el ${outcome.label}`))}.`,
      dividendCaveat(outcomes),
      entryNeighbour(start, outcomes),
    ]
      .filter(Boolean)
      .join(' '),
    label: `Crecimiento de US$1 en ${joinList(outcomes.map((outcome) => outcome.label))} desde el inicio de ${start} hasta el cierre de ${RETURNS_LAST_YEAR}.`,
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
  const period = `${FIRST_YEAR} a ${RETURNS_LAST_YEAR}`

  return {
    columns: COMPARISON_COLUMNS,
    rows: [
      ...COMPARISON_RULES,
      {
        id: 'diez',
        label: 'Peso de las diez mayores',
        cells: {
          sp500: `${formatPercent(SP500_FACTS.topTenWeight / 100)} (${formatDate(SP500_FACTS.asOf)})`,
          nasdaq100: `${formatPercent(NASDAQ100_FACTS.topTenWeight / 100)} (${formatDate(NASDAQ100_FACTS.asOf)})`,
        },
      },
      {
        id: 'desviacion',
        label: `Desviación estándar anual, ${period}`,
        cells: {
          sp500: formatPercent(sp500.deviation / 100),
          nasdaq100: `${formatPercent(nasdaq100.deviation / 100)} (solo precio)`,
        },
      },
      {
        id: 'peor',
        label: 'Peor año calendario',
        cells: {
          sp500: `${formatSignedPercent(sp500.worst.value / 100)} (${sp500.worst.year})`,
          nasdaq100: `${formatSignedPercent(nasdaq100.worst.value / 100)} (${nasdaq100.worst.year}, solo precio)`,
        },
      },
      {
        id: 'mejor',
        label: 'Mejor año calendario',
        cells: {
          sp500: `${formatSignedPercent(sp500.best.value / 100)} (${sp500.best.year})`,
          nasdaq100: `${formatSignedPercent(nasdaq100.best.value / 100)} (${nasdaq100.best.year}, solo precio)`,
        },
      },
    ],
  }
}

/* ── figures for the prose, formatted once ── */

export const localMarketFacts = () => ({
  month: LOCAL_MARKET.month,
  total: `₡${formatNumber(LOCAL_MARKET.totalMillions / 1_000_000, 3)} billones`,
  publicShare: formatPercent(LOCAL_MARKET.publicShare),
  equity: `₡${formatNumber(LOCAL_MARKET.equityMillions)} millones`,
  /** Colones of shares for every 100 000 colones traded. */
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
  minimumCap: `${formatUsd(SP500_FACTS.minimumCapMillions)} millones`,
  minimumCapSince: formatDate(SP500_FACTS.minimumCapSince),
  seasoningMonths: formatNumber(SP500_FACTS.seasoningMonths),
  rulesConfirmed: formatDate(SP500_FACTS.rulesConfirmed),
  indexValue: `US$${formatNumber(SP500_FACTS.indexValue, 1)} billones`,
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
    spacexValue: `US$${formatNumber(NASDAQ100_FACTS.spacexValue, 1)} billones`,
    spacexStartWeight: formatPercent(
      NASDAQ100_FACTS.spacexStartWeight / 100,
      0,
    ),
    period: `${FIRST_YEAR} y ${RETURNS_LAST_YEAR}`,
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
    sp500Final: formatUsd(sp500.growth, 2),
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

/** "3,2": the gap between two rates, in percentage points. */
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
  qqqYieldAsOf: formatPublished(NASDAQ100_FACTS.qqqDividendYieldAsOf),
  sp500From2010: formatPercent(rateFrom('sp500', 2010)),
  nasdaqFrom2010: formatPercent(rateFrom('nasdaq100', 2010)),
  emFrom2010: formatPercent(rateFrom('em', 2010)),
  sp500From1999: formatPercent(rateFrom('sp500', 1999)),
  emFrom1999: formatPercent(rateFrom('em', 1999)),
})
