import type { SliderFieldProps } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'

/* ── small presentational pieces ── */

export type LabField = SliderFieldProps & {
  id: string
}

export type LabSlidersProps = {
  fields: LabField[]
  onReset: () => void
}

export type MarkerKeyItem = {
  id: string
  label: string
  swatch: string
}

export type MarkerKeyProps = {
  items: MarkerKeyItem[]
}

/* ── rules that trade a distance measured in standard deviations ── */

/** Long (1), short (−1) or out of the market (0). */
export type Side = -1 | 0 | 1

export type Trade = {
  side: 1 | -1
  /** Session whose close opened the position. */
  openAt: number
  /** Session whose close ended it; null when it is still open at the end. */
  closeAt: number | null
  /** Change in the account while the position was open, costs included. */
  result: number
}

export type ThresholdRule = {
  /** Open when the distance reaches this many standard deviations. */
  entry: number
  /** Close when the distance comes back inside this many. */
  exit: number
  /** Cost of a complete trade (in and out), as a fraction; half on each side. */
  cost: number
}

export type RuleRun = {
  /** The account, 100 at the start, one value per session. */
  equity: number[]
  trades: Trade[]
  finalReturn: number
  maxDrawdown: number
  /** Worst loss of an open position against the account when it opened. */
  worstOpen: number
  /** Times a cost was charged: twice per closed trade, once for one left open. */
  charges: number
}

export type Band = {
  mean: number
  spread: number
}

/* ── reversion lab ── */

export type ReversionFieldId = 'entry' | 'exit' | 'cost'

export type ReversionValues = Record<ReversionFieldId, number>

export type ReversionRegime = 'resorte' | 'tendencia'

/** A synthetic price that is pulled back to a fixed level, or starts drifting. */
export type ReversionModel = {
  seed: number
  sessions: number
  /** From this session on, the broken regime stops pulling and drifts. */
  breakAt: number
  /** Sessions in the moving mean and standard deviation. */
  window: number
  /** Share of the gap to the anchor closed each session. */
  pull: number
  /** Daily noise of the log price. */
  noise: number
  /** Daily drift of the log price after the break. */
  drift: number
  start: number
}

/* ── pairs simulator ── */

export type PairsFieldId = 'entry' | 'exit'

export type PairsValues = Record<PairsFieldId, number>

export type PairsRegime = 'estable' | 'rota'

/** Two synthetic stocks: a shared market move plus a gap between them. */
export type PairsModel = {
  seed: number
  sessions: number
  /** Sessions used to measure the normal size of the gap. */
  formation: number
  /** From this session on, the broken regime lets the gap drift away. */
  breakAt: number
  /** Daily noise of the move both stocks share. */
  market: number
  /** Daily noise of the gap between them. */
  gapNoise: number
  /** Share of the gap closed each session while the relationship holds. */
  pull: number
  /** Daily drift of the gap after the break. */
  drift: number
  start: number
  /** Cost of a complete trade on both legs, as a fraction. */
  cost: number
}

export type PairPrices = {
  a: number[]
  b: number[]
  /** Log of A over B. */
  gap: number[]
}

/* ── carry lab ── */

export type CarryFieldId =
  'amount' | 'colones' | 'dollars' | 'withholding' | 'exchange'

export type CarryValues = Record<CarryFieldId, number>

export type CarryOutcome = {
  /** What the colón deposit pays back, in colones. */
  colones: number
  /** What the dollar deposit pays back, converted to colones. */
  dollars: number
  /** Colones minus dollars. */
  difference: number
  /** Rise of the dollar that leaves both deposits even. */
  breakEven: number
}

/** Interest rates and the exchange rate a Costa Rican saver faced (fractions). */
export type CostaRicaRates = {
  /** Month the deposit and loan averages refer to. */
  month: string
  colonesDeposit: number
  dollarsDeposit: number
  colonesLoan: number
  dollarsLoan: number
  withholding: number
  tpm: number
  tpmSince: string
  fedLow: number
  fedHigh: number
  fedSince: string
  /** BCCR premium for saving in colones, percentage points. */
  premiumLatest: number
  premiumLatestMonth: string
  premiumEarly: number
  premiumEarlyMonth: string
}

/** Monex weighted averages and bank counter prices, colones per dollar. */
export type ExchangeLevels = {
  end2021: number
  peak: number
  peakDate: string
  low: number
  lowDate: string
  high2026: number
  low2026: number
  range2026To: string
  low2023To2025: number
  counterBuy: number
  counterSell: number
  counterDate: string
}

/* ── patience lab ── */

export type PatienceFieldId = 'premium' | 'volatility'

export type PatienceValues = Record<PatienceFieldId, number>

/* ── factor funds ── */

export type FactorFund = {
  id: string
  ticker: string
  factor: string
  /** Annual expense ratio, as a fraction. */
  expense: number
  /** Net assets in millions of dollars; null when the issuer page did not show it. */
  assets: number | null
  inception: string | null
  holdings: number | null
  /** Net asset value return in 2026 up to `returnDate`. */
  yearReturn: number
  returnDate: string
}

/* ── claim drill ── */

export type Verdict = 'solida' | 'dudosa' | 'ruido'

export type VerdictOption = {
  id: Verdict
  name: string
}

export type Claim = {
  id: string
  text: string
  verdict: Verdict
  reason: string
}

export type ClaimOption = VerdictOption & {
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type DrillScore = {
  right: number
  total: number
  streak: number
}
