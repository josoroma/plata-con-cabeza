import type {
  ChartColor,
  ChartDatum,
  ChartSeries,
  DonutSlice,
} from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import type { AssetKey } from '@/lib/data/types'
import type { OptionState } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

/** The share indices of the yearly returns table. */
export type EquityKey = Extract<
  AssetKey,
  'sp500' | 'nasdaq100' | 'world' | 'eafe' | 'em'
>

export type EquityOption = ChoiceOption<EquityKey>

/* ── the cap-weight lab ── */

export type CompanyId =
  'volcan' | 'nube' | 'colibri' | 'cafetal' | 'guaria' | 'yiguirro'

/** A made-up company of the toy index. */
export type ToyCompany = {
  id: CompanyId
  name: string
  /** Invented return for the year, in percent. */
  yearReturn: number
  color: ChartColor
}

/** Market value of each toy company, as the sliders hold it. */
export type CapValues = Record<CompanyId, number>

export type CapWeightRow = ToyCompany & {
  /** Share of the index, as a fraction. */
  weight: number
  /** Percentage points this company adds to the index return. */
  contribution: number
}

export type CapWeightView = {
  slices: DonutSlice[]
  stats: StatItem[]
  reading: string
  /** Read by assistive tech in place of the chart. */
  label: string
}

/* ── index composition ── */

export type IndexId =
  | 'sp500'
  | 'nasdaq100'
  | 'acwi'
  | 'ftse-global'
  | 'world'
  | 'ftse-developed'
  | 'eafe'
  | 'em'
  | 'ftse-em'

export type WeightPart = {
  label: string
  /** Percent of the index. */
  weight: number
}

/** What an index held on a given day, as its fact sheet reports it. */
export type IndexProfile = {
  id: IndexId
  name: string
  /** Whether `parts` lists countries or single holdings. */
  breakdown: 'paises' | 'empresas'
  /** The largest slices, biggest first. The rest is computed. */
  parts: WeightPart[]
  stocks: number
  stocksHint: string
  markets: number
  marketsHint: string
  /** Weight of the ten largest lines, in percent, when the source gives it. */
  topTen: number | null
  /** The date the weights refer to (ISO). */
  asOf: string
  source: Source
  /** What to notice, in one or two sentences. */
  note: string
}

export type IndexChip = {
  id: IndexId
  name: string
  isActive: boolean
  onSelect: () => void
}

export type CompositionView = {
  slices: DonutSlice[]
  stats: StatItem[]
  reading: string
  label: string
  source: Source
}

/* ── which index holds this? ── */

export type DrillRound = {
  id: string
  /** The holding to place. */
  prompt: string
  options: IndexId[]
  answer: IndexId
  explanation: string
}

export type DrillOption = {
  id: IndexId
  name: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

/* ── the historical record ── */

export type ReturnsView = {
  data: ChartDatum[]
  series: ChartSeries[]
  stats: StatItem[]
  reading: string
  label: string
  sources: Source[]
}

export type DrawdownView = ReturnsView

/** A fall measured by someone else, with the basis they used. */
export type DrawdownEpisode = {
  id: string
  label: string
  /** How prices were sampled and whether dividends count. */
  basis: string
  /** From the high to the low, as the source dates them. */
  span: string
  /** Percent, negative. */
  depth: number
  /** When the earlier high was regained, if the source says. */
  recovery: string | null
}

export type EntryKey = Extract<EquityKey, 'sp500' | 'nasdaq100' | 'em'>

export type EntryFieldId = 'start'

export type ScaleId = 'lineal' | 'log'

export type EntryOutcome = {
  key: EntryKey
  label: string
  /** What one dollar became. */
  final: number
  /** Yearly compound rate, as a fraction. */
  rate: number
}

export type EntryView = {
  data: ChartDatum[]
  stats: StatItem[]
  reading: string
  label: string
}

export type LegendItem = {
  id: string
  label: string
  /** Tailwind classes for the colour swatch. */
  swatch: string
}

export type SeriesLegendProps = {
  items: LegendItem[]
}

/* ── tables and prose ── */

export type TableView = {
  columns: CompareColumn[]
  rows: CompareRow[]
}
