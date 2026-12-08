import type { ChartDatum, DonutSlice } from '@/lib/charts/types'
import type {
  ChoiceOption,
  SliderFieldProps,
  StatItem,
} from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import type { Source } from '@/lib/sources/types'

/* ── shared pieces ── */

export type CiteListProps = {
  sources: Source[]
  /** Word shown before the citations; defaults to "Fuentes". */
  label?: string
}

/** One slider as `useSliderFields` returns it. */
export type LabField = SliderFieldProps & {
  id: string
}

export type LabSlidersProps = {
  fields: LabField[]
  onReset: () => void
}

/** What every lab hands its component: chart rows, headline numbers, a sentence. */
export type LabView = {
  data: ChartDatum[]
  stats: StatItem[]
  reading: string
}

/* ── regulator explorer ── */

export type ProductId =
  | 'cdp'
  | 'fondo'
  | 'accion-bnv'
  | 'pension'
  | 'seguro'
  | 'broker-extranjero'
  | 'exchange-cripto'

export type ProductProfile = {
  id: ProductId
  name: string
  /** Short name of whoever supervises it, shown as a badge. */
  supervisor: string
  /** What that supervisor does and does not watch. */
  scope: string
  /** What happens to the money if the entity fails. */
  protection: string
  /** Where a reader checks that the entity is authorised. */
  verify: string
  verifyLabel: string
  verifyUrl: string
  /** The usual misunderstanding. */
  caution: string
  sources: Source[]
}

export type ProductChip = {
  id: ProductId
  name: string
  isActive: boolean
  onSelect: () => void
}

export type ProductFact = {
  id: string
  label: string
  text: string
}

/* ── deposit guarantee checker ── */

export type EntityKind = 'estatal' | 'fgd' | 'fuera'

export type GuaranteeFieldId = 'amount' | 'entities' | 'recovery'

export type GuaranteeInput = Record<GuaranteeFieldId, number> & {
  kind: EntityKind
}

export type GuaranteeResult = {
  /** Entities the deposit is split across (at most two state banks exist). */
  entities: number
  /** Deposit held in each entity. */
  perEntity: number
  /** Principal inside the fund's cap, added over all entities. */
  insured: number
  /** Excess backed by the State guarantee (state commercial banks only). */
  stateBacked: number
  /** Excess that depends on what the failed entity's assets fetch. */
  exposed: number
  recovered: number
  lost: number
}

export type GuaranteeView = {
  slices: DonutSlice[]
  stats: StatItem[]
  reading: string
}

/* ── brokers and evidence ── */

export type EvidenceLevel = 'confirmado' | 'probable' | 'sin-confirmar' | 'no'

export type BrokerEntry = {
  id: string
  name: string
  evidence: EvidenceLevel
  /** What the evidence is and where it was read. */
  basis: string
  /** Minimums and fees, when the platform's own page states them. */
  terms?: string
  sources: Source[]
}

export type EvidenceGroup = {
  id: EvidenceLevel
  label: string
  description: string
}

export type BrokerGroup = EvidenceGroup & {
  entries: BrokerEntry[]
}

/* ── wire costs ── */

/** A bank's fee for one international wire: percent plus fixed, with bounds. */
export type WireSchedule = {
  percent: number
  fixed: number
  min: number
  max: number
}

export type WireFieldId = 'yearly' | 'transfers'

export type WireValues = Record<WireFieldId, number>

export type WirePlan = {
  /** Size of each transfer. */
  each: number
  feeEach: number
  feeTotal: number
  /** Fees over the amount sent, as a fraction. */
  share: number
  /** The same yearly amount sent in one transfer. */
  feeSingle: number
  shareSingle: number
}

/* ── US estate tax ── */

export type EstateBracket = {
  /** Upper bound of the bracket in dollars. */
  upTo: number
  rate: number
}

export type FundDomicile = 'eeuu' | 'irlanda'

export type EstateFieldId = 'balance'

export type EstateResult = {
  /** Value counted as US-situs property. */
  taxable: number
  tentative: number
  tax: number
  /** Tax over the whole balance. */
  effective: number
  /** Tax over the part above the exemption. */
  marginalShare: number
  excess: number
}

/* ── currency lab ── */

export type FxStartId = 'jun-2022' | 'dic-2022' | 'dic-2023' | 'ene-2026'

export type FxStart = ChoiceOption<FxStartId> & {
  /** MONEX weighted average on that date, colones per dollar. */
  rate: number
  /** The date as it reads in a sentence: "el 21 de junio de 2022". */
  date: string
}

export type FxFieldId = 'endRate' | 'dollarReturn'

export type FxInput = Record<FxFieldId, number> & {
  startRate: number
}

export type FxResult = {
  /** Dollars bought with the example amount of colones. */
  dollars: number
  /** Colones received for the dollars after their return. */
  proceeds: number
  rateChange: number
  colonReturn: number
  /** Dollar return that leaves the colón amount unchanged. */
  breakEven: number
}

/* ── the filterable comparison ── */

export type CriterionId =
  'costos' | 'impuestos' | 'regulacion' | 'acceso' | 'minimos' | 'moneda'

export type CriterionFilter = 'todos' | CriterionId

export type OptionOrigin = 'local' | 'exterior'

export type OriginFilter = 'todas' | OptionOrigin

export type InvestmentOption = {
  id: string
  label: string
  origin: OptionOrigin
  cells: Record<CriterionId, string>
}

export type ComparisonView = {
  columns: CompareColumn[]
  rows: CompareRow[]
  caption: string
  /** Every criterion at once: the table needs room to scroll sideways. */
  isWide: boolean
}

/* ── net return: local dollar CDP versus a foreign fund ── */

export type NetReturnFieldId =
  'amount' | 'years' | 'cdpRate' | 'fundReturn' | 'dividendYield' | 'fundFee'

export type NetReturnInput = Record<NetReturnFieldId, number> & {
  /** Share of each dividend lost to US withholding. */
  dividendWithholding: number
}

export type DomicileOption = ChoiceOption<FundDomicile> & {
  withholding: number
}

export type NetReturnPoint = {
  year: number
  cdp: number
  /** What would come back to a Costa Rican account if withdrawn that year. */
  fund: number
  /** The fund with no fees, taxes or wires. */
  gross: number
}

export type NetReturnResult = {
  points: NetReturnPoint[]
  cdpFinal: number
  fundFinal: number
  /** Tax withheld on the CDP's interest over the whole period. */
  cdpTax: number
  dividendTax: number
  fundFees: number
  wireOut: number
  wireIn: number
  /** Yearly rate that turns the amount into each final balance. */
  cdpYearly: number
  fundYearly: number
}

/* ── decision aid ── */

export type DecisionQuestionId = 'monto' | 'plazo' | 'moneda' | 'tramites'

export type DecisionOption = ChoiceOption & {
  /** What the answer implies for options inside Costa Rica. */
  local: string
  /** What it implies for options abroad. */
  foreign: string
  sources: Source[]
}

export type DecisionQuestion = {
  id: DecisionQuestionId
  prompt: string
  options: DecisionOption[]
}

export type DecisionAnswers = Record<DecisionQuestionId, string>

export type DecisionCard = {
  id: DecisionQuestionId
  prompt: string
  options: ChoiceOption[]
  value: string
  local: string
  foreign: string
  sources: Source[]
  onChange: (next: string[]) => void
}
