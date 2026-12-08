import type { ChartDatum } from '@/lib/charts/types'
import type { SliderFieldProps, StatItem } from '@/lib/controls/types'
import type { OptionState } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

/** One slider as `useSliderFields` returns it. */
export type SliderItem = SliderFieldProps & {
  id: string
}

export type SliderPanelProps = {
  fields: SliderItem[]
  onReset: () => void
}

/** What a chart-and-numbers simulator hands to its component. */
export type SimulatorView = {
  data: ChartDatum[]
  stats: StatItem[]
  reading: string
  /** Plain-language description of the chart for assistive tech. */
  label: string
}

/* ── fee drag ── */

export type FeeFieldId =
  'initial' | 'monthly' | 'years' | 'rate' | 'feeA' | 'feeB'

/** Money in dollars; rate and fees as yearly fractions (0.07 = 7%). */
export type FeeInputs = Record<FeeFieldId, number>

export type FeeDrag = {
  /** One point per year with both balances and the amount contributed. */
  data: ChartDatum[]
  finalA: number
  finalB: number
  contributed: number
  /** How far the dearer fund ends behind the cheaper one, in dollars. */
  gap: number
  /** That gap as a fraction of the cheaper fund's final balance. */
  share: number
}

/* ── creation and redemption ── */

export type ArbitrageFieldId = 'gap' | 'cost'

/** Both as fractions of the basket value: 0.008 = 0.8%. */
export type ArbitrageInputs = Record<ArbitrageFieldId, number>

export type ArbitrageRound = {
  round: number
  /** Price over basket value, signed: positive is a premium. */
  gap: number
  price: number
  /** Shares outstanding after the round. */
  shares: number
  /** Shares created or redeemed during the round. */
  traded: number
  /** Whether closing the remaining gap still earns more than it costs. */
  pays: boolean
}

export type TrackDot = {
  id: string
  x: number
}

export type TrackMark = {
  id: string
  x: number
  y: number
  text: string
  anchor: 'start' | 'middle' | 'end'
}

/** Coordinates for the price-versus-basket drawing, in SVG units. */
export type ArbitrageGeometry = {
  axisY: number
  axisStart: number
  axisEnd: number
  navX: number
  bandX: number
  bandWidth: number
  priceX: number
  priceText: string
  /** Where the price stood in earlier rounds. */
  trail: TrackDot[]
  marks: TrackMark[]
}

export type ArbitrageTrackProps = {
  geometry: ArbitrageGeometry
  /** Read by assistive tech in place of the drawing. */
  label: string
}

export type ArbitrageView = {
  geometry: ArbitrageGeometry
  stats: StatItem[]
  reading: string
  label: string
  roundLabel: string
  canAdvance: boolean
}

/* ── domicile ── */

export type DomicileFieldId = 'dividendYield' | 'balance' | 'years'

export type DomicileInputs = Record<DomicileFieldId, number>

export type EstateBracket = {
  /** Upper edge of the bracket in dollars. */
  upTo: number
  rate: number
}

export type DomicileComparison = {
  /** Cumulative dividend tax by year for each domicile. */
  data: ChartDatum[]
  usYearly: number
  irishYearly: number
  yearlyGap: number
  totalGap: number
  crossesThreshold: boolean
  /** Tentative US estate tax if the whole balance sat in a US-domiciled fund. */
  estateTax: number
}

export type DomicileExampleFund = {
  id: string
  label: string
  /** Share of each dividend lost to US withholding. */
  withholding: number
  fee: number
}

/* ── fund finder ── */

export type Exposure =
  'sp500' | 'nasdaq100' | 'mundo' | 'desarrollados' | 'emergentes' | 'bonos'

export type Domicile = 'eeuu' | 'irlanda'

export type IncomePolicy = 'acumula' | 'reparte'

export type ExposureFilter = Exposure | 'todas'

export type DomicileFilter = Domicile | 'todos'

export type PolicyFilter = IncomePolicy | 'todas'

export type FundFilters = {
  exposure: ExposureFilter
  domicile: DomicileFilter
  policy: PolicyFilter
}

export type EtfFund = {
  id: string
  /** Main tickers. A UCITS fund trades under several, one per exchange. */
  tickers: string
  name: string
  index: string
  exposure: Exposure
  domicile: Domicile
  /** Yearly fee as a fraction: 0.0003 = 0.03%. */
  fee: number
  /** Decimals needed to print the fee without rounding it; 2 by default. */
  feeDigits?: number
  /** Launch date (ISO). */
  inception: string
  policy: IncomePolicy
  /** How often a distributing fund pays. */
  payout?: string
  /** ISIN and replication method, or what sets the index apart. */
  detail?: string
  /** The row comes from an aggregator and was not checked with the issuer. */
  isUnconfirmed?: boolean
  source: Source
}

/** A fund as the table prints it. */
export type FundRow = {
  id: string
  tickers: string
  name: string
  detail: string
  index: string
  domicile: string
  fee: string
  inception: string
  policy: string
  isUnconfirmed: boolean
  source: Source
}

export type FundTableProps = {
  caption: string
  rows: FundRow[]
}

/* ── fact-sheet drill ── */

export type SheetLineId =
  | 'isin'
  | 'domicilio'
  | 'indice'
  | 'gastos'
  | 'ingresos'
  | 'replica'
  | 'moneda'
  | 'cotizacion'
  | 'patrimonio'
  | 'inicio'
  | 'rentabilidad'
  | 'prestamo'

export type SheetLine = {
  id: SheetLineId
  label: string
  value: string
}

export type SheetQuestion = {
  id: string
  prompt: string
  /** Lines that answer the question; the first is the one to highlight. */
  answers: SheetLineId[]
  explanation: string
}

export type SheetOption = SheetLine & {
  state: OptionState
  isDisabled: boolean
  onSelect: () => void
}

export type SheetScore = {
  right: number
  total: number
}
