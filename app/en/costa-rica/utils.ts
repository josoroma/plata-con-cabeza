import {
  BNCR_WIRE,
  FGD_CAP,
  FX_EXAMPLE_COLONES,
  STATE_BANKS,
  US_ESTATE_CREDIT,
  US_ESTATE_THRESHOLD,
} from '@/app/(es)/costa-rica/constants'
import type {
  BrokerGroup,
  ComparisonView,
  CriterionFilter,
  DecisionAnswers,
  DecisionCard,
  DecisionQuestionId,
  EstateResult,
  FundDomicile,
  FxFieldId,
  FxInput,
  FxResult,
  FxStartId,
  GuaranteeInput,
  GuaranteeResult,
  GuaranteeView,
  LabView,
  NetReturnInput,
  OriginFilter,
  ProductChip,
  ProductFact,
  ProductId,
  ProductProfile,
  WirePlan,
  WireValues,
} from '@/app/(es)/costa-rica/types'
import {
  breakEvenReturn,
  estateCurve,
  estateTax,
  fxResult,
  guaranteeResult,
  netReturnPath,
  wireBars,
  wirePlan,
} from '@/app/(es)/costa-rica/utils'
import {
  BROKERS,
  CRITERIA,
  DECISION_QUESTIONS,
  EVIDENCE_GROUPS,
  FX_SALE_LABEL,
  FX_STARTS,
  INVESTMENT_OPTIONS,
  NET_DOMICILES,
  ORIGIN_TEXT,
  PRODUCTS,
} from '@/app/en/costa-rica/constants'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum, DonutSlice } from '@/lib/charts/types'
import {
  formatColones,
  formatDollars,
  formatPercent,
  formatPrice,
  formatSignedPercent,
  formatYears,
} from '@/lib/format-en/utils'

// The English text of the lesson. The maths behind each lab comes from the
// Spanish route's utils, so both editions compute the same numbers.

/* ── regulator explorer ── */

export const findProduct = (id: ProductId) =>
  PRODUCTS.find((product) => product.id === id) ?? PRODUCTS[0]

export const buildProductChips = (
  activeId: ProductId,
  onSelect: (id: ProductId) => void,
): ProductChip[] =>
  PRODUCTS.map((product) => ({
    id: product.id,
    name: product.name,
    isActive: product.id === activeId,
    onSelect: () => onSelect(product.id),
  }))

export const productFacts = (product: ProductProfile): ProductFact[] => [
  { id: 'alcance', label: 'What it supervises', text: product.scope },
  { id: 'proteccion', label: 'What protects it', text: product.protection },
  { id: 'verificar', label: 'Where to check', text: product.verify },
  { id: 'cuidado', label: 'Watch out', text: product.caution },
]

/* ── deposit guarantee checker ── */

const entityWord = (count: number) =>
  count === 1 ? 'At a single institution' : `Across ${count} institutions`

const stateBankWord = (count: number) =>
  count === 1 ? 'At a single state bank' : `Across ${count} state banks`

const guaranteeReading = (input: GuaranteeInput, result: GuaranteeResult) => {
  const amount = formatColones(input.amount)
  const recovery = formatPercent(input.recovery, 0)

  if (input.kind === 'fuera')
    return `With no coverage, all ${amount} depends on what is recovered in the liquidation: with a recovery of ${recovery}, you would lose ${formatColones(result.lost)}. That is where a cooperative’s member share capital stands, and it is also paid last.`

  if (input.kind === 'estatal') {
    const capped =
      input.entities > STATE_BANKS
        ? ' There are only two state commercial banks, so the calculation splits the deposit between two.'
        : ''
    return result.stateBacked > 0
      ? `${stateBankWord(result.entities)}, the FGD covers ${formatColones(result.insured)} and the State guarantee backs the other ${formatColones(result.stateBacked)}.${capped}`
      : `${stateBankWord(result.entities)}, all ${amount} falls within the FGD cap, and the State guarantee would back any larger amount.${capped}`
  }

  if (result.exposed === 0)
    return result.entities === 1
      ? `At a single institution, all ${amount} fits within the cap of ${formatColones(FGD_CAP)} per person per institution.`
      : `Split across ${result.entities} institutions, each one holds ${formatColones(result.perEntity)}: it all fits within the cap of ${formatColones(FGD_CAP)} per person per institution.`

  return `${entityWord(result.entities)}, the FGD covers ${formatColones(result.insured)}. The remaining ${formatColones(result.exposed)} depends on what is recovered from the institution’s assets: with a recovery of ${recovery}, you would lose ${formatColones(result.lost)}. Split across ${Math.ceil(input.amount / FGD_CAP)} institutions, all of it would fall within the cap.`
}

export const guaranteeView = (input: GuaranteeInput): GuaranteeView => {
  const result = guaranteeResult(input)
  const slices: DonutSlice[] = [
    {
      id: 'fgd',
      label: 'Covered by the FGD',
      value: result.insured,
      color: 'bull',
    },
    {
      id: 'estado',
      label: 'Backed by the State',
      value: result.stateBacked,
      color: 'signal',
    },
    {
      id: 'recuperado',
      label: 'Recovered in the liquidation',
      value: result.recovered,
      color: 'alt',
    },
    {
      id: 'perdido',
      label: 'Lost',
      value: result.lost,
      color: 'bear',
    },
  ]
  const protectedAmount = result.insured + result.stateBacked

  return {
    slices: slices.filter((slice) => slice.value > 0),
    stats: [
      {
        id: 'por-entidad',
        label: 'In each institution',
        value: formatColones(result.perEntity),
      },
      {
        id: 'protegido',
        label: 'Protected',
        value: formatColones(protectedAmount),
        hint:
          input.amount > 0
            ? `${formatPercent(protectedAmount / input.amount, 0)} of the total`
            : undefined,
        tone: 'good',
      },
      {
        id: 'expuesto',
        label: 'Depends on the liquidation',
        value: formatColones(result.exposed),
        tone: result.exposed > 0 ? 'bad' : 'default',
      },
      {
        id: 'perdido',
        label: 'Assumed loss',
        value: formatColones(result.lost),
        tone: result.lost > 0 ? 'bad' : 'default',
      },
    ],
    reading: guaranteeReading(input, result),
  }
}

/* ── brokers ── */

export const brokerGroups = (): BrokerGroup[] =>
  EVIDENCE_GROUPS.map((group) => ({
    ...group,
    entries: BROKERS.filter((broker) => broker.evidence === group.id),
  })).filter((group) => group.entries.length > 0)

/* ── wire costs ── */

const wireReading = (values: WireValues, plan: WirePlan) => {
  const each = formatDollars(plan.each)
  const single = `In a single transfer a year, the fee would be ${formatDollars(plan.feeSingle, 2)}, ${formatPercent(plan.shareSingle, 2)} of what you send.`

  if (values.transfers <= 1)
    return `A single transfer of ${formatDollars(values.yearly)} pays ${formatDollars(plan.feeSingle, 2)} in fees, ${formatPercent(plan.shareSingle, 2)} of what you send.`

  const total = `${values.transfers} transfers add up to ${formatDollars(plan.feeTotal, 2)} a year, ${formatPercent(plan.share, 2)} of what you send.`

  if (plan.feeEach === BNCR_WIRE.min)
    return `Each transfer of ${each} falls below the minimum, so it pays ${formatDollars(BNCR_WIRE.min)}: ${total} ${single}`

  if (plan.feeEach === BNCR_WIRE.max)
    return `Each transfer of ${each} hits the cap of ${formatDollars(BNCR_WIRE.max)}: ${total} ${single}`

  return `Each transfer of ${each} pays ${formatPercent(BNCR_WIRE.percent, 2)} plus ${formatDollars(BNCR_WIRE.fixed)}, ${formatDollars(plan.feeEach, 2)}: ${total} ${single}`
}

export const wireView = (values: WireValues): LabView => {
  const plan = wirePlan(values)

  return {
    data: wireBars(values),
    stats: [
      {
        id: 'envio',
        label: 'Each transfer',
        value: formatDollars(plan.each),
      },
      {
        id: 'comision',
        label: 'Fee per transfer',
        value: formatDollars(plan.feeEach, 2),
      },
      {
        id: 'total',
        label: 'Fees for the year',
        value: formatDollars(plan.feeTotal, 2),
        hint: `${formatPercent(plan.share, 2)} of what you send`,
        tone: 'bad',
      },
      {
        id: 'unico',
        label: 'In a single transfer',
        value: formatDollars(plan.feeSingle, 2),
        hint: `${formatPercent(plan.shareSingle, 2)} of what you send`,
        tone: 'good',
      },
    ],
    reading: wireReading(values, plan),
  }
}

/* ── US estate tax ── */

const estateReading = (
  balance: number,
  domicile: FundDomicile,
  result: EstateResult,
) => {
  const amount = formatDollars(balance)

  if (domicile === 'irlanda')
    return `An ETF domiciled in Ireland generally does not count as property situated in the United States, so its ${amount} would fall outside this tax.`

  if (result.tax === 0)
    return `With ${amount} in an ETF domiciled in the United States, the ${formatDollars(US_ESTATE_CREDIT)} credit covers the calculated tax and there is nothing to pay.`

  return `With ${amount} in an ETF domiciled in the United States, the calculated tax would be ${formatDollars(result.tax)}: ${formatPercent(result.effective)} of the balance and ${formatPercent(result.marginalShare)} of the amount above ${formatDollars(US_ESTATE_THRESHOLD)}. The heirs would have to file Form 706-NA with the IRS.`
}

export const estateView = (
  balance: number,
  domicile: FundDomicile,
): LabView => {
  const result = estateTax(balance, domicile)

  return {
    data: estateCurve(),
    stats: [
      {
        id: 'situado',
        label: 'Counts as US property',
        value: formatDollars(result.taxable),
      },
      {
        id: 'exceso',
        label: `Excess over ${formatDollars(US_ESTATE_THRESHOLD)}`,
        value: formatDollars(result.excess),
      },
      {
        id: 'impuesto',
        label: 'Calculated tax',
        value: formatDollars(result.tax),
        tone: result.tax > 0 ? 'bad' : 'good',
      },
      {
        id: 'efectiva',
        label: 'Of the balance',
        value: formatPercent(result.effective),
        hint:
          result.excess > 0
            ? `${formatPercent(result.marginalShare)} of the excess`
            : undefined,
      },
    ],
    reading: estateReading(balance, domicile, result),
  }
}

/* ── currency ── */

export const findFxStart = (id: FxStartId) =>
  FX_STARTS.find((start) => start.value === id) ?? FX_STARTS[0]

export const fxBars = (startId: FxStartId, endRate: number): ChartDatum[] => [
  ...FX_STARTS.map((start) => ({
    fecha: start.label,
    tipo: start.rate,
    fill: start.value === startId ? CHART_COLORS.signal : CHART_COLORS.muted,
  })),
  { fecha: FX_SALE_LABEL, tipo: endRate, fill: CHART_COLORS.alt },
]

const fxReading = (startId: FxStartId, input: FxInput, result: FxResult) => {
  const start = findFxStart(startId)
  const opening = `Someone who changed ${formatColones(FX_EXAMPLE_COLONES)} ${start.date}, at ₡${formatPrice(start.rate)}, bought ${formatDollars(result.dollars, 2)}.`
  const outcome = `If those dollars return ${formatSignedPercent(input.dollarReturn)} and are sold at ₡${formatPrice(input.endRate)}, ${formatColones(result.proceeds)} come back: ${formatSignedPercent(result.colonReturn)} in colones, before the bank’s exchange rate spread.`
  const threshold =
    result.breakEven >= 0
      ? `To avoid a loss in colones, the investment would have to gain ${formatPercent(result.breakEven)} in dollars.`
      : `With the dollar dearer at the time of sale, the investment could lose up to ${formatPercent(-result.breakEven)} in dollars without a loss in colones.`

  return `${opening} ${outcome} ${threshold}`
}

export const fxView = (
  startId: FxStartId,
  values: Record<FxFieldId, number>,
): LabView => {
  const start = findFxStart(startId)
  const input = { ...values, startRate: start.rate }
  const result = fxResult(input)

  return {
    data: fxBars(startId, values.endRate),
    stats: [
      {
        id: 'dolares',
        label: 'Dollars bought',
        value: formatDollars(result.dollars, 2),
        hint: `at ₡${formatPrice(start.rate)}`,
      },
      {
        id: 'cambio',
        label: 'Change in the dollar',
        value: formatSignedPercent(result.rateChange),
        tone: result.rateChange < 0 ? 'bad' : 'good',
      },
      {
        id: 'colones',
        label: 'Colones on the way back',
        value: formatColones(result.proceeds),
      },
      {
        id: 'resultado',
        label: 'Result in colones',
        value: formatSignedPercent(result.colonReturn),
        tone: result.colonReturn < 0 ? 'bad' : 'good',
      },
    ],
    reading: fxReading(startId, input, result),
  }
}

/* ── the filterable comparison ── */

export const comparisonView = (
  criterion: CriterionFilter,
  origin: OriginFilter,
): ComparisonView => {
  const columns =
    criterion === 'todos'
      ? CRITERIA
      : CRITERIA.filter((column) => column.id === criterion)
  const topic =
    criterion === 'todos'
      ? 'all six criteria'
      : columns.map((column) => column.label.toLowerCase()).join(', ')

  return {
    columns,
    rows: INVESTMENT_OPTIONS.filter(
      (option) => origin === 'todas' || option.origin === origin,
    ).map((option) => ({
      id: option.id,
      label: option.label,
      cells: option.cells,
    })),
    caption: `Investment options ${ORIGIN_TEXT[origin]}, compared by ${topic}, with data as of December 6, 2026`,
    isWide: columns.length > 1,
  }
}

/* ── net return: local dollar CDP versus a foreign fund ── */

export const findDomicile = (id: FundDomicile) =>
  NET_DOMICILES.find((option) => option.value === id) ?? NET_DOMICILES[0]

export const netReturnView = (input: NetReturnInput): LabView => {
  const result = netReturnPath(input)
  const breakEven = breakEvenReturn(input)
  const transfers = result.wireOut + result.wireIn

  return {
    data: result.points.map((point) => ({
      ano: point.year,
      cdp: point.cdp,
      fondo: point.fund,
      bruto: point.gross,
    })),
    stats: [
      {
        id: 'cdp',
        label: 'CDP at the end',
        value: formatDollars(result.cdpFinal),
        hint: `${formatPercent(result.cdpYearly, 2)} a year, net`,
        tone: result.cdpFinal >= result.fundFinal ? 'good' : 'default',
      },
      {
        id: 'fondo',
        label: 'Fund at the end',
        value: formatDollars(result.fundFinal),
        hint: `${formatPercent(result.fundYearly, 2)} a year, net`,
        tone: result.fundFinal > result.cdpFinal ? 'good' : 'default',
      },
      {
        id: 'retencion',
        label: 'Withholding on dividends',
        value: formatDollars(result.dividendTax),
        hint: `${formatPercent(input.dividendWithholding, 0)} of each dividend`,
        tone: 'bad',
      },
      {
        id: 'costos',
        label: 'Fund expenses and transfers',
        value: formatDollars(result.fundFees + transfers),
        hint: `${formatDollars(transfers)} in transfers`,
        tone: 'bad',
      },
    ],
    reading: `With ${formatDollars(input.amount)} over ${formatYears(input.years)}, the CDP would end at ${formatDollars(result.cdpFinal)} and the fund, already back in an account in Costa Rica, at ${formatDollars(result.fundFinal)}. With these costs, the fund needs to return more than ${formatPercent(breakEven, 2)} a year, before the withholding and its expenses, to end above the CDP. The fund’s return is an assumption: a stock fund can fall in any given year, and when the CDP is renewed the rate may be different.`,
  }
}

/* ── decision aid ── */

export const decisionCards = (
  answers: DecisionAnswers,
  onAnswer: (id: DecisionQuestionId, value: string) => void,
): DecisionCard[] =>
  DECISION_QUESTIONS.map((question) => {
    const picked =
      question.options.find(
        (option) => option.value === answers[question.id],
      ) ?? question.options[0]

    return {
      id: question.id,
      prompt: question.prompt,
      options: question.options.map((option) => ({
        value: option.value,
        label: option.label,
      })),
      value: picked.value,
      local: picked.local,
      foreign: picked.foreign,
      sources: picked.sources,
      onChange: (next: string[]) => {
        if (next[0]) onAnswer(question.id, next[0])
      },
    }
  })
