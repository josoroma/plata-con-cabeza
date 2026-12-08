import type { ChartDatum } from '@/lib/charts/types'
import type { SliderFieldProps, StatItem } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'

/** What every lab hands its component: chart rows, headline numbers, a sentence. */
export type LabView = {
  data: ChartDatum[]
  stats: StatItem[]
  reading: string
}

/** One slider as `useSliderFields` returns it. */
export type LabField = SliderFieldProps & {
  id: string
}

export type LabSlidersProps = {
  fields: LabField[]
  onReset: () => void
}

/* ── purchasing power ── */

export type ErosionFieldId = 'amount' | 'years' | 'inflation' | 'interest'

/** Rates are fractions: 0.03 is 3% a year. */
export type ErosionInput = Record<ErosionFieldId, number>

export type ErosionPoint = {
  year: number
  /** Colones in the account. */
  balance: number
  /** What that balance buys, in today's colones. */
  buys: number
}

export type InflationPeriodId =
  'dic-2022' | 'dic-2023' | 'dic-2024' | 'dic-2025' | 'oct-2026'

export type InflationReading = {
  id: InflationPeriodId
  /** Short form for the chart axis. */
  period: string
  /** Twelve-month change of the consumer price index, as a fraction. */
  rate: number
}

/* ── emergency fund ── */

export type EmergencyFieldId = 'expenses' | 'months' | 'saved' | 'monthly'

export type EmergencyInput = Record<EmergencyFieldId, number>

export type EmergencyPlan = {
  target: number
  /** Colones still missing; never negative. */
  gap: number
  /** Months of expenses the current savings pay for. */
  covered: number
  /** Null when nothing is set aside and the fund is incomplete. */
  monthsToFill: number | null
}

export type EmergencyPoint = {
  month: string
  balance: number
  target: number
}

/* ── compound growth ── */

export type GrowthFieldId =
  'initial' | 'monthly' | 'years' | 'rate' | 'inflation'

export type GrowthInput = Record<GrowthFieldId, number>

export type GrowthPoint = {
  year: number
  balance: number
  contributed: number
  /** The balance in today's colones. */
  real: number
}

/* ── the cost of waiting ── */

export type WaitingFieldId = 'monthly' | 'years' | 'delay' | 'rate'

export type WaitingInput = Record<WaitingFieldId, number>

export type WaitingPoint = {
  year: number
  early: number
  late: number
}

export type WaitingPlan = {
  /** Years of delay actually used; the late saver always keeps one year. */
  wait: number
  data: WaitingPoint[]
  early: number
  late: number
  earlyContributed: number
  lateContributed: number
  /** Monthly amount the late saver needs to end with the same balance. */
  catchUpMonthly: number
  /** Yearly return the late saver needs instead; null when out of reach. */
  catchUpRate: number | null
}

/* ── risk and horizon ── */

export type AssetRecord = {
  /** What one dollar became over the whole period. */
  growth: number
  /** Compound yearly return, as a fraction. */
  nominal: number
  /** The same after US inflation. */
  real: number
  /** Sample standard deviation of the yearly returns, as a fraction. */
  volatility: number
  worst: number
  worstYear: number
  losingYears: number
}

export type HorizonRange = {
  /** Years held. */
  window: number
  /** How many periods of that length the data holds. */
  periods: number
  /** Compound yearly return of the worst and best period, as fractions. */
  worst: number
  best: number
  /** First calendar year of the worst period. */
  worstStart: number
  /** Periods that ended with less than they started with. */
  losing: number
}

export type HorizonView = LabView & {
  /** Read by assistive tech in place of the chart. */
  label: string
  /** Years the bundled table covers: "1990 a 2025". */
  period: string
}

/* ── colones or dollars ── */

export type CurrencyFieldId = 'amount' | 'exitRate'

export type CurrencyInput = Record<CurrencyFieldId, number>

/** A date on which the saver of the lab could have bought dollars. */
export type DollarEntry = {
  id: string
  /** Short form for the chart axis. */
  label: string
  /** Form used inside a sentence. */
  name: string
  /** MONEX weighted average that day, colones per dollar. */
  rate: number
}

export type CurrencyOutcome = DollarEntry & {
  dollars: number
  /** Colones received when selling at the exit rate. */
  final: number
  change: number
  /** Gain or loss as a fraction of the amount converted. */
  share: number
}

/* ── investing, trading or a bet ── */

export type ActivityKind = 'inversion' | 'trading' | 'apuesta'

export type ActivityOption = {
  id: ActivityKind
  label: string
  /** How the answer reads inside a sentence: "Es una apuesta". */
  name: string
}

export type ActivityCase = {
  id: string
  text: string
  answer: ActivityKind
  why: string
}

export type ActivityChoice = {
  id: ActivityKind
  label: string
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}
