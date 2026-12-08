import type { ChartDatum, ChartSeries } from '@/lib/charts/types'
import type { ChoiceOption, StatItem, StatTone } from '@/lib/controls/types'

/** A plain fixed-rate bond. Rates are yearly fractions: 0.05 is 5%. */
export type BondTerms = {
  /** Yearly coupon as a fraction of face value. */
  coupon: number
  /** Years left until the principal is repaid. */
  years: number
  /** Yield the market asks for today. */
  marketYield: number
}

/** One payment of a bond, per 100 of face value. */
export type BondCashflow = {
  /** Years from today. */
  time: number
  amount: number
}

/** The made-up bond of the first section. */
export type ExampleBond = {
  /** Face value in US dollars. */
  face: number
  coupon: number
  years: number
}

/* ── price and yield lab ── */

export type PriceFieldId = 'coupon' | 'years' | 'marketYield'

export type PriceInputs = Record<PriceFieldId, number>

/** Where the bond trades against its face value. */
export type PriceTone = 'descuento' | 'par' | 'prima'

/** Coordinates of the seesaw inside its viewBox, plus the text it carries. */
export type SeesawGeometry = {
  tone: PriceTone
  rateX: number
  rateY: number
  priceX: number
  priceY: number
  /** Baselines of the two end labels. */
  rateLabelY: number
  priceLabelY: number
  rateText: string
  priceText: string
  pivotText: string
}

export type SeesawGlyphProps = {
  geometry: SeesawGeometry
  /** Read by assistive tech in place of the drawing. */
  label: string
}

export type PriceLabView = {
  geometry: SeesawGeometry
  label: string
  stats: StatItem[]
  reading: string
}

export type PriceStatTones = Record<PriceTone, StatTone>

/* ── duration shock ── */

export type ShockFieldId = 'rate' | 'shift'

export type ShockInputs = Record<ShockFieldId, number>

export type ShockMaturity = 'y5' | 'y10' | 'y20' | 'y30'

export type ShockMaturityOption = ChoiceOption<ShockMaturity> & {
  years: number
}

export type ShockView = {
  bars: ChartDatum[]
  label: string
  stats: StatItem[]
  reading: string
}

/* ── yield curve explorer ── */

export type CurveKey = 'm3' | 'y2' | 'y5' | 'y10' | 'y30'

export type CurveId = 'd2021' | 'd2022' | 'd2023' | 'd2024' | 'd2025' | 'd2026'

export type CurvePoint = {
  key: CurveKey
  label: string
}

/** One dated reading of the US Treasury curve, in percent as published. */
export type YieldCurve = ChoiceOption<CurveId> & {
  /** ISO date of the reading. */
  date: string
  yields: Record<CurveKey, number>
  /** Federal funds target range in force that day, in percent. */
  fedLow: number
  fedHigh: number
  /** What was going on, in one or two sentences. */
  note: string
}

export type CurveShape = 'normal' | 'plana' | 'invertida'

export type CurveView = {
  data: ChartDatum[]
  /** The Federal Reserve's upper bound that day, as a fraction. */
  reference: number
  label: string
  stats: StatItem[]
  reading: string
}

/* ── ratings ladder ── */

export type RatingGrade = 'inversion' | 'especulativo' | 'impago'

export type RatingNotch = {
  id: string
  /** Symbol used by S&P and Fitch. */
  sp: string
  /** Moody's equivalent; it has no symbol for default. */
  moodys: string | null
}

export type RatingTier = {
  id: string
  name: string
  grade: RatingGrade
  /** The letter category the default rate refers to. */
  bucket: string
  /** Mean one-year default rate of that category, in percent. */
  defaultRate: number | null
  notches: RatingNotch[]
}

/** A notch together with the tier it belongs to. */
export type RatedNotch = RatingNotch & {
  tier: RatingTier
}

/** Where one agency places Costa Rica. */
export type SovereignRating = {
  agency: string
  notchId: string
  symbol: string
  /** ISO date of the agency's last change. */
  since: string
}

export type RatingChip = {
  id: string
  /** S&P and Fitch symbol. */
  label: string
  /** Moody's symbol, empty for default. */
  secondary: string
  /** True when an agency rates Costa Rica at this notch. */
  marker: boolean
  ariaLabel: string
  isActive: boolean
  onSelect: () => void
}

export type RatingRow = {
  id: string
  name: string
  chips: RatingChip[]
  /** True for the last tier above the investment-grade line. */
  isBoundary: boolean
}

export type RatingDetail = {
  stats: StatItem[]
  reading: string
}

/* ── inflation face-off ── */

export type InflationFieldId = 'inflation'

export type InflationInputs = Record<InflationFieldId, number>

export type InflationView = {
  stats: StatItem[]
  reading: string
}

/* ── CDP versus Treasury after tax ── */

export type AfterTaxFieldId =
  'amount' | 'months' | 'cdpRate' | 'treasuryRate' | 'withholding' | 'costs'

export type AfterTaxInputs = Record<AfterTaxFieldId, number>

export type TaxScenario = 'vigente' | 'proyecto'

export type TaxScenarioOption = ChoiceOption<TaxScenario> & {
  /** Costa Rican tax on foreign interest under this scenario, as a fraction. */
  foreignTax: number
  note: string
}

export type InterestInputs = {
  amount: number
  /** Yearly rate as a fraction. */
  rate: number
  months: number
  /** Share of the interest taken as tax. */
  tax: number
  /** Fixed costs in the same currency as the amount. */
  costs: number
}

export type InterestResult = {
  gross: number
  tax: number
  net: number
}

export type AfterTaxView = {
  bars: ChartDatum[]
  label: string
  stats: StatItem[]
  reading: string
}

/* ── dated facts kept beside their sources ── */

export type BondFund = {
  ticker: string
  /** Effective duration in years. */
  duration: number
  /** Yield to maturity, percent. */
  yieldToMaturity: number
  /** Net asset value return since 1 January, percent. */
  yearToDate: number
  /** Yearly expense ratio, percent. */
  fee: number
}

export type BondFundId = 'SGOV' | 'SHY' | 'AGG' | 'IEF' | 'TLT' | 'TIP' | 'EMB'

/** Series drawn by the server-rendered charts. */
export type StaticChart = {
  data: ChartDatum[]
  series: ChartSeries[]
  label: string
}
