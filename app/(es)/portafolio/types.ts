import type { ReactNode } from 'react'

import type { ChartDatum, DonutSlice } from '@/lib/charts/types'
import type { ChoiceOption, StatItem } from '@/lib/controls/types'
import type { AssetKey } from '@/lib/data/types'
import type { Source } from '@/lib/sources/types'

/** Whole-number percentages by asset. A full set always adds up to 100. */
export type Weights = Record<AssetKey, number>

export type YearValue = {
  year: number
  /** Return of that calendar year, in percent, or a weight as a fraction. */
  value: number
}

/** The stretch between a year-end high and the lowest year-end after it. */
export type Fall = {
  /** Negative fraction; 0 when the mix never closed a year below a high. */
  depth: number
  /** First and last calendar year of the fall; null when there was none. */
  from: number | null
  to: number | null
}

/** What a run of yearly returns added up to. Rates are fractions. */
export type MixStats = {
  years: number
  annualised: number
  /** After US inflation. */
  real: number
  /** Standard deviation of the yearly returns. */
  volatility: number
  best: YearValue
  worst: YearValue
  fall: Fall
  /** What one dollar became. */
  growth: number
  negativeYears: number
}

/* ── allocation builder ── */

export type PresetId =
  'regiones' | 'mundo-bonos' | 'solo-sp500' | 'iguales' | 'bonos-letras'

export type MixPreset = {
  id: PresetId
  label: string
  weights: Weights
}

export type PresetChip = {
  id: PresetId
  label: string
  isActive: boolean
  onSelect: () => void
}

export type BuilderView = {
  slices: DonutSlice[]
  growth: ChartDatum[]
  stats: StatItem[]
  reading: string
  donutLabel: string
  chartLabel: string
}

export type CorrelationView = {
  bars: ChartDatum[]
  label: string
}

/* ── shares and bonds dial ── */

export type DialFieldId = 'shares'

export type EquityId = Extract<AssetKey, 'sp500' | 'world'>

export type EquityOption = ChoiceOption<EquityId>

export type DialView = {
  returns: ChartDatum[]
  falls: ChartDatum[]
  stats: StatItem[]
  reading: string
  returnsLabel: string
  fallsLabel: string
}

/* ── rebalancing ── */

export type DriftFieldId = 'target' | 'start'

export type DriftInput = {
  /** Share of the mix in equities at the start, in whole percent. */
  target: number
  equity: EquityId
  /** First calendar year of the run. */
  start: number
}

export type DriftRun = {
  /** First calendar year actually used, after clamping to the table. */
  start: number
  /** Year-end weight in equities of the mix nobody touched (fraction). */
  weights: ChartDatum[]
  /** Year-end balance of both mixes, in dollars. */
  balances: ChartDatum[]
  finalWeight: number
  peakWeight: YearValue
  lowWeight: YearValue
  untouched: MixStats
  rebalanced: MixStats
}

export type DriftView = {
  weights: ChartDatum[]
  balances: ChartDatum[]
  stats: StatItem[]
  reading: string
  /** The simulator's assumptions, for the caption. */
  setup: string
  weightsLabel: string
  balancesLabel: string
}

/* ── lump sum or instalments ── */

export type EntryFieldId = 'start' | 'parts'

export type EntryAssetId = Extract<AssetKey, 'sp500' | 'world' | 'em'>

export type EntryInput = {
  asset: EntryAssetId
  /** Calendar year in which the money becomes available. */
  start: number
  /** Number of equal yearly instalments. */
  parts: number
}

export type EntryRun = {
  /** Year-end balances of both ways in, including the starting amount. */
  path: ChartDatum[]
  /** Last year of the instalment plan, when both are compared. */
  decisionYear: number
  lump: number
  split: number
  /** How far ahead the lump sum finished, as a fraction of the other. */
  edge: number
}

export type EntryRecord = {
  /** One bar per start year: the lump sum's lead, as a fraction. */
  bars: ChartDatum[]
  starts: number
  lumpWins: number
  worstEdge: YearValue
  bestEdge: YearValue
}

export type EntryView = {
  path: ChartDatum[]
  bars: ChartDatum[]
  stats: StatItem[]
  reading: string
  /** The simulator's assumptions, for the caption. */
  setup: string
  /** The published study the simulator sits beside. */
  evidence: string
  pathLabel: string
  barsLabel: string
}

/* ── currency lens ── */

export type CurrencyFieldId = 'dollarReturn' | 'buyRate' | 'sellRate'

export type CurrencyInput = Record<CurrencyFieldId, number>

export type CurrencyView = {
  /** Three bars: the dollar return, the exchange-rate move and their product. */
  bars: ChartDatum[]
  stats: StatItem[]
  reading: string
  chartLabel: string
  /** Where the starting values come from. */
  caseNote: string
}

/* ── risk mirror ── */

export type MirrorDimension = 'capacidad' | 'tolerancia'

export type MirrorScore = 0 | 1 | 2

export type MirrorOption = {
  id: string
  label: string
  score: MirrorScore
}

export type MirrorQuestion = {
  id: string
  dimension: MirrorDimension
  prompt: string
  options: MirrorOption[]
}

/** Chosen option id by question id. */
export type MirrorAnswers = Record<string, string>

export type MirrorLevel = 'baja' | 'media' | 'alta'

export type MirrorOptionView = {
  id: string
  label: string
  isActive: boolean
  onSelect: () => void
}

export type MirrorQuestionView = {
  id: string
  number: number
  prompt: string
  options: MirrorOptionView[]
}

export type MirrorReading = {
  isComplete: boolean
  hasAnswers: boolean
  stats: StatItem[]
  text: string
}

/* ── shared pieces ── */

export type SliderFieldView = {
  id: string
  value: number
  max: number
  display: string
}

export type ReturnsNoteProps = {
  /** What the figure shows, before the standard note on the data. */
  children: ReactNode
  sources: Source[]
}

export type ChartHeadingProps = {
  children: ReactNode
}

/* ── figures each section quotes, already formatted ── */

export type GoalsFacts = Record<'crisisFall' | 'crisisMonths', string>

export type AllocationFacts = Record<
  | 'firstYear'
  | 'lastYear'
  | 'sharesReturn'
  | 'sharesReal'
  | 'sharesWorst'
  | 'sharesWorstYear'
  | 'bondsReturn'
  | 'bondsReal'
  | 'bondsWorst'
  | 'bondsWorstYear'
  | 'billsReal'
  | 'mixShares'
  | 'mixBonds'
  | 'mixReturn'
  | 'mixWorst'
  | 'mixWorstYear'
  | 'emergingAverage'
  | 'emergingReturn'
  | 'lostDecadeFrom'
  | 'lostDecadeTo'
  | 'sharesLostDecade'
  | 'longFrom'
  | 'longTo'
  | 'longShares'
  | 'longBonds'
  | 'longBills'
  | 'longInflation',
  string
>

export type DiversificationFacts = Record<
  | 'firstYear'
  | 'lastYear'
  | 'correlationWorld'
  | 'correlationEmerging'
  | 'correlationBonds'
  | 'usShare'
  | 'winners'
  | 'winnersFrom'
  | 'winnersTo'
  | 'bothFellYear'
  | 'sharesBothFell'
  | 'bondsBothFell'
  | 'boomFrom'
  | 'boomTo'
  | 'nasdaqBoom'
  | 'bustTo'
  | 'nasdaqBust'
  | 'nasdaqRegained',
  string
>

export type BalanceFacts = Record<
  | 'ropContribution'
  | 'ropWorker'
  | 'ropEmployer'
  | 'ropFee'
  | 'ropTenYears'
  | 'ropAsOf'
  | 'popularAbroad'
  | 'popularLocal'
  | 'voluntaryFee'
  | 'voluntaryExempt'
  | 'voluntaryAge'
  | 'voluntaryMonths'
  | 'ratePeak'
  | 'ratePeakDate'
  | 'rateEnd2022'
  | 'rateStart2026'
  | 'rateStart2026Date'
  | 'rateRecent'
  | 'rateRecentDate'
  | 'rateFallFromPeak'
  | 'rate2018From'
  | 'rate2018To'
  | 'rate2018Rise'
  | 'creditInDollars'
  | 'lensFrom'
  | 'lensTo'
  | 'sharesRecent'
  | 'sharesRecentInColones'
  | 'reviewed',
  string
>

export type ContributionFacts = Record<
  | 'studyFrom'
  | 'studyTo'
  | 'windows'
  | 'lumpWins'
  | 'lumpWinsOverBills'
  | 'sixMonthsFrom'
  | 'lumpWinsSixMonths'
  | 'splitBeatsCash'
  | 'parts'
  | 'exampleWins'
  | 'exampleStarts'
  | 'emergingWins'
  | 'emergingStarts',
  string
>

export type RebalanceFacts = Record<
  | 'amount'
  | 'shares'
  | 'bonds'
  | 'lastYear'
  | 'first'
  | 'firstWeight'
  | 'firstUntouched'
  | 'firstRebalanced'
  | 'firstUntouchedWorst'
  | 'firstRebalancedWorst'
  | 'later'
  | 'laterLowWeight'
  | 'laterLowYear'
  | 'laterWeight'
  | 'laterUntouched'
  | 'laterRebalanced'
  | 'laterUntouchedWorst'
  | 'laterRebalancedWorst',
  string
>

export type BehaviourFacts = Record<
  | 'funds'
  | 'investorReturn'
  | 'fundReturn'
  | 'gapPoints'
  | 'calmGapPoints'
  | 'wildGapPoints'
  | 'bestDays'
  | 'bestDaysNearWorst'
  | 'nearDays'
  | 'costAmount'
  | 'costRate'
  | 'costYears'
  | 'crisisMonths',
  string
>
