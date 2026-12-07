import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type {
  ChoiceOption,
  SliderDefinition,
  StatItem,
} from '@/lib/controls/types'
import type { ValueFormat } from '@/lib/format/types'

/** The last figures saved with the lesson, shown until live data arrives. */
export type SavedSnapshot = {
  priceUsd: number
  colonesPerDollar: number
  height: number
  feeFast: number
  feeSlow: number
  /** ISO date the figures were read. */
  asOf: string
}

export type LiveView = {
  stats: StatItem[]
  network: StatItem[]
  status: string
}

/** One year of the issuance schedule; supply in millions of BTC. */
export type SupplyPoint = {
  year: number
  supply: number
  /** New coins of the year as a percentage of the supply at its start. */
  rate: number
}

export type SupplyFieldId = 'year'

export type MiningPayload = ChoiceOption & {
  /** The "transactions" written into the toy block. */
  text: string
}

export type MiningState = {
  payload: string
  nonce: number
  attempts: number
}

export type MiningFieldId = 'difficulty'

export type HashParts = {
  /** Leading characters that count towards the target. */
  lead: string
  rest: string
  isValid: boolean
}

export type MineResult = {
  nonce: number
  attempts: number
  isFound: boolean
}

export type DetailRow = {
  id: string
  label: string
  text: string
}

/** What a DetailExplorer shows for one option. */
export type Detail = {
  stats: StatItem[]
  rows: DetailRow[]
  reading: string
}

export type DetailExplorerProps = {
  kind: string
  title: string
  /** Read by assistive tech on the option group. */
  label: string
  options: ChoiceOption[]
  initial: string
  details: Record<string, Detail>
}

export type VerdictRound = {
  id: string
  prompt: string
  /** Shown in monospace under the prompt, e.g. two addresses to compare. */
  lines: string[]
  /** True when the right answer is the "yes" button. */
  truth: boolean
  explanation: string
}

export type VerdictDrillProps = {
  kind: string
  title: string
  rounds: VerdictRound[]
  yesLabel: string
  noLabel: string
}

export type VerdictFeedback = {
  isCorrect: boolean
  text: string
}

export type HistoryMode = 'rendimiento' | 'volatilidad' | 'correlacion'

/** One year of the comparison with the Nasdaq-100, as fractions. */
export type HistoryRow = { year: string } & Record<
  HistoryMode,
  { btc: number; nasdaq: number | null }
>

export type HistoryView = {
  series: ChartSeries[]
  format: ValueFormat
  data: ChartDatum[]
  label: string
  reading: string
}

/** A monthly purchase plan of USD 100 from a start date to 7 Dec 2026. */
export type DcaStart = {
  id: string
  /** Short form for the chart axis and the option list. */
  label: string
  /** Long form for sentences: "enero de 2021". */
  when: string
  purchases: number
  invested: number
  value: number
  /** Result of putting the same total in at once on the start date, in percent. */
  lumpGain: number
}

export type DcaFieldId = 'monthly'

export type ImpactFieldId = 'weight' | 'fall' | 'portfolio'

export type CostFieldId = 'amount' | 'fee' | 'spread' | 'withdrawal'

export type FieldValues<Id extends string> = Record<Id, number>

export type Fields<Id extends string> = SliderDefinition<Id>[]

export type FailedTokens = {
  year: string
  failed: number
}
