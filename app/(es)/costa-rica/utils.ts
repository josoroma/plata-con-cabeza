import {
  BNCR_WIRE,
  BROKERS,
  CRITERIA,
  DECISION_QUESTIONS,
  ESTATE_BRACKETS,
  ESTATE_CHART_MAX,
  ESTATE_CHART_STEP,
  EVIDENCE_GROUPS,
  FGD_CAP,
  FX_EXAMPLE_COLONES,
  FX_STARTS,
  INVESTMENT_OPTIONS,
  LOCAL_WITHHOLDING,
  NET_DOMICILES,
  NET_RETURN_WIRE_IN,
  PRODUCTS,
  STATE_BANKS,
  US_ESTATE_CREDIT,
  US_ESTATE_THRESHOLD,
  WIRE_FREQUENCIES,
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
  NetReturnPoint,
  NetReturnResult,
  OriginFilter,
  ProductChip,
  ProductFact,
  ProductId,
  ProductProfile,
  WirePlan,
  WireSchedule,
  WireValues,
} from '@/app/(es)/costa-rica/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum, DonutSlice } from '@/lib/charts/types'
import { annualised } from '@/lib/finance/utils'
import {
  formatColones,
  formatDollars,
  formatPercent,
  formatPrice,
  formatSignedPercent,
  formatYears,
} from '@/lib/format/utils'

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
  { id: 'alcance', label: 'Qué supervisa', text: product.scope },
  { id: 'proteccion', label: 'Qué lo protege', text: product.protection },
  { id: 'verificar', label: 'Dónde verificar', text: product.verify },
  { id: 'cuidado', label: 'Cuidado', text: product.caution },
]

/* ── deposit guarantee checker ── */

/** Splits a deposit over entities and sorts it into the layers that would pay it back. */
export const guaranteeResult = (input: GuaranteeInput): GuaranteeResult => {
  const wanted = Math.max(1, Math.round(input.entities))
  const entities =
    input.kind === 'estatal' ? Math.min(wanted, STATE_BANKS) : wanted
  const amount = Math.max(0, input.amount)
  const perEntity = amount / entities
  const insured =
    input.kind === 'fuera' ? 0 : Math.min(perEntity, FGD_CAP) * entities
  const excess = amount - insured
  const stateBacked = input.kind === 'estatal' ? excess : 0
  const exposed = excess - stateBacked
  const recovered = exposed * input.recovery

  return {
    entities,
    perEntity,
    insured,
    stateBacked,
    exposed,
    recovered,
    lost: exposed - recovered,
  }
}

const entityWord = (count: number) =>
  count === 1 ? 'una sola entidad' : `${count} entidades`

const guaranteeReading = (input: GuaranteeInput, result: GuaranteeResult) => {
  const amount = formatColones(input.amount)
  const recovery = formatPercent(input.recovery, 0)

  if (input.kind === 'fuera')
    return `Sin cobertura, los ${amount} dependen por completo de lo que se recupere en la liquidación: con una recuperación de ${recovery}, perdería ${formatColones(result.lost)}. Así queda el capital social de una cooperativa, que además se paga de último.`

  if (input.kind === 'estatal') {
    const capped =
      input.entities > STATE_BANKS
        ? ' Solo hay dos bancos comerciales del Estado, así que el cálculo reparte entre dos.'
        : ''
    return result.stateBacked > 0
      ? `En ${entityWord(result.entities)} del Estado, el FGD cubre ${formatColones(result.insured)} y la garantía del Estado respalda los otros ${formatColones(result.stateBacked)}.${capped}`
      : `En ${entityWord(result.entities)} del Estado, los ${amount} quedan dentro del tope del FGD, y la garantía del Estado respaldaría cualquier monto mayor.${capped}`
  }

  if (result.exposed === 0)
    return `Repartidos en ${entityWord(result.entities)}, quedan ${formatColones(result.perEntity)} en cada una: todo cabe dentro del tope de ${formatColones(FGD_CAP)} por persona y por entidad.`

  return `En ${entityWord(result.entities)}, el FGD cubre ${formatColones(result.insured)}. Los otros ${formatColones(result.exposed)} dependen de lo que se recupere de los activos de la entidad: con una recuperación de ${recovery}, perdería ${formatColones(result.lost)}. Repartido en ${Math.ceil(input.amount / FGD_CAP)} entidades, todo quedaría dentro del tope.`
}

export const guaranteeView = (input: GuaranteeInput): GuaranteeView => {
  const result = guaranteeResult(input)
  const slices: DonutSlice[] = [
    {
      id: 'fgd',
      label: 'Cubierto por el FGD',
      value: result.insured,
      color: 'bull',
    },
    {
      id: 'estado',
      label: 'Respaldado por el Estado',
      value: result.stateBacked,
      color: 'signal',
    },
    {
      id: 'recuperado',
      label: 'Recuperado en la liquidación',
      value: result.recovered,
      color: 'alt',
    },
    {
      id: 'perdido',
      label: 'Perdido',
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
        label: 'En cada entidad',
        value: formatColones(result.perEntity),
      },
      {
        id: 'protegido',
        label: 'Protegido',
        value: formatColones(protectedAmount),
        hint:
          input.amount > 0
            ? `${formatPercent(protectedAmount / input.amount, 0)} del total`
            : undefined,
        tone: 'good',
      },
      {
        id: 'expuesto',
        label: 'Depende de la liquidación',
        value: formatColones(result.exposed),
        tone: result.exposed > 0 ? 'bad' : 'default',
      },
      {
        id: 'perdido',
        label: 'Pérdida supuesta',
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

/** One wire: a percentage of the amount plus a fixed charge, inside the bank's floor and cap. */
export const wireFee = (amount: number, schedule: WireSchedule = BNCR_WIRE) =>
  amount <= 0
    ? 0
    : Math.min(
        schedule.max,
        Math.max(schedule.min, amount * schedule.percent + schedule.fixed),
      )

export const wirePlan = (
  { yearly, transfers }: WireValues,
  schedule: WireSchedule = BNCR_WIRE,
): WirePlan => {
  const count = Math.max(1, Math.round(transfers))
  const each = yearly / count
  const feeEach = wireFee(each, schedule)
  const feeTotal = feeEach * count
  const feeSingle = wireFee(yearly, schedule)

  return {
    each,
    feeEach,
    feeTotal,
    share: yearly > 0 ? feeTotal / yearly : 0,
    feeSingle,
    shareSingle: yearly > 0 ? feeSingle / yearly : 0,
  }
}

/** Fees for the year at each reference frequency, with the chosen one highlighted. */
export const wireBars = ({ yearly, transfers }: WireValues): ChartDatum[] =>
  [...new Set([...WIRE_FREQUENCIES, transfers])]
    .sort((a, b) => a - b)
    .map((count) => ({
      envios: count,
      costo: wireFee(yearly / count) * count,
      fill: count === transfers ? CHART_COLORS.bear : CHART_COLORS.muted,
    }))

const wireReading = (values: WireValues, plan: WirePlan) => {
  const each = formatDollars(plan.each)
  const single = `En un solo envío al año, la comisión sería ${formatDollars(plan.feeSingle, 2)}, ${formatPercent(plan.shareSingle, 2)} de lo enviado.`

  if (values.transfers <= 1)
    return `Un solo envío de ${formatDollars(values.yearly)} paga ${formatDollars(plan.feeSingle, 2)} de comisión, ${formatPercent(plan.shareSingle, 2)} de lo enviado.`

  const total = `${values.transfers} envíos suman ${formatDollars(plan.feeTotal, 2)} al año, ${formatPercent(plan.share, 2)} de lo enviado.`

  if (plan.feeEach === BNCR_WIRE.min)
    return `Cada envío de ${each} queda por debajo del mínimo, así que paga ${formatDollars(BNCR_WIRE.min)}: ${total} ${single}`

  if (plan.feeEach === BNCR_WIRE.max)
    return `Cada envío de ${each} llega al tope de ${formatDollars(BNCR_WIRE.max)}: ${total} ${single}`

  return `Cada envío de ${each} paga ${formatPercent(BNCR_WIRE.percent, 2)} más ${formatDollars(BNCR_WIRE.fixed)}, ${formatDollars(plan.feeEach, 2)}: ${total} ${single}`
}

export const wireView = (values: WireValues): LabView => {
  const plan = wirePlan(values)

  return {
    data: wireBars(values),
    stats: [
      { id: 'envio', label: 'Cada envío', value: formatDollars(plan.each) },
      {
        id: 'comision',
        label: 'Comisión por envío',
        value: formatDollars(plan.feeEach, 2),
      },
      {
        id: 'total',
        label: 'Comisiones del año',
        value: formatDollars(plan.feeTotal, 2),
        hint: `${formatPercent(plan.share, 2)} de lo enviado`,
        tone: 'bad',
      },
      {
        id: 'unico',
        label: 'En un solo envío',
        value: formatDollars(plan.feeSingle, 2),
        hint: `${formatPercent(plan.shareSingle, 2)} de lo enviado`,
        tone: 'good',
      },
    ],
    reading: wireReading(values, plan),
  }
}

/* ── US estate tax ── */

/** Tax before the credit, bracket by bracket (26 USC 2001(c)). */
export const tentativeEstateTax = (amount: number) =>
  ESTATE_BRACKETS.reduce(
    (state, bracket) => ({
      floor: bracket.upTo,
      tax:
        state.tax +
        Math.max(0, Math.min(amount, bracket.upTo) - state.floor) *
          bracket.rate,
    }),
    { floor: 0, tax: 0 },
  ).tax

export const estateTax = (
  balance: number,
  domicile: FundDomicile,
): EstateResult => {
  const taxable = domicile === 'eeuu' ? Math.max(0, balance) : 0
  const tentative = tentativeEstateTax(taxable)
  const tax = Math.max(0, tentative - US_ESTATE_CREDIT)
  const excess = Math.max(0, taxable - US_ESTATE_THRESHOLD)

  return {
    taxable,
    tentative,
    tax,
    effective: balance > 0 ? tax / balance : 0,
    marginalShare: excess > 0 ? tax / excess : 0,
    excess,
  }
}

export const estateCurve = (): ChartDatum[] =>
  Array.from(
    { length: ESTATE_CHART_MAX / ESTATE_CHART_STEP + 1 },
    (_, index) => {
      const saldo = index * ESTATE_CHART_STEP
      return {
        saldo,
        eeuu: estateTax(saldo, 'eeuu').tax,
        irlanda: estateTax(saldo, 'irlanda').tax,
      }
    },
  )

const estateReading = (
  balance: number,
  domicile: FundDomicile,
  result: EstateResult,
) => {
  const amount = formatDollars(balance)

  if (domicile === 'irlanda')
    return `Un ETF domiciliado en Irlanda, por lo general, no cuenta como bien situado en Estados Unidos, así que sus ${amount} quedarían fuera de este impuesto.`

  if (result.tax === 0)
    return `Con ${amount} en un ETF domiciliado en Estados Unidos, el crédito de ${formatDollars(US_ESTATE_CREDIT)} cubre el impuesto calculado y no queda nada que pagar.`

  return `Con ${amount} en un ETF domiciliado en Estados Unidos, el impuesto calculado sería ${formatDollars(result.tax)}: ${formatPercent(result.effective)} del saldo y ${formatPercent(result.marginalShare)} de lo que pasa de ${formatDollars(US_ESTATE_THRESHOLD)}. Los herederos tendrían que presentar el formulario 706-NA ante el IRS.`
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
        label: 'Cuenta como bien en EE. UU.',
        value: formatDollars(result.taxable),
      },
      {
        id: 'exceso',
        label: `Exceso sobre ${formatDollars(US_ESTATE_THRESHOLD)}`,
        value: formatDollars(result.excess),
      },
      {
        id: 'impuesto',
        label: 'Impuesto calculado',
        value: formatDollars(result.tax),
        tone: result.tax > 0 ? 'bad' : 'good',
      },
      {
        id: 'efectiva',
        label: 'Sobre el saldo',
        value: formatPercent(result.effective),
        hint:
          result.excess > 0
            ? `${formatPercent(result.marginalShare)} del exceso`
            : undefined,
      },
    ],
    reading: estateReading(balance, domicile, result),
  }
}

/* ── currency ── */

export const findFxStart = (id: FxStartId) =>
  FX_STARTS.find((start) => start.value === id) ?? FX_STARTS[0]

/** Colones into dollars at one rate, a return in dollars, and back at another rate. */
export const fxResult = ({
  startRate,
  endRate,
  dollarReturn,
}: FxInput): FxResult => {
  const dollars = startRate > 0 ? FX_EXAMPLE_COLONES / startRate : 0
  const proceeds = dollars * (1 + dollarReturn) * endRate

  return {
    dollars,
    proceeds,
    rateChange: startRate > 0 ? endRate / startRate - 1 : 0,
    colonReturn: proceeds / FX_EXAMPLE_COLONES - 1,
    breakEven: endRate > 0 ? startRate / endRate - 1 : 0,
  }
}

export const fxBars = (startId: FxStartId, endRate: number): ChartDatum[] => [
  ...FX_STARTS.map((start) => ({
    fecha: start.label,
    tipo: start.rate,
    fill: start.value === startId ? CHART_COLORS.signal : CHART_COLORS.muted,
  })),
  { fecha: 'Al vender', tipo: endRate, fill: CHART_COLORS.alt },
]

const fxReading = (startId: FxStartId, input: FxInput, result: FxResult) => {
  const start = findFxStart(startId)
  const opening = `Quien cambió ${formatColones(FX_EXAMPLE_COLONES)} ${start.date}, a ₡${formatPrice(start.rate)}, compró ${formatDollars(result.dollars, 2)}.`
  const outcome = `Si esos dólares rinden ${formatSignedPercent(input.dollarReturn)} y se venden a ₡${formatPrice(input.endRate)}, vuelven ${formatColones(result.proceeds)}: ${formatSignedPercent(result.colonReturn)} en colones, antes del diferencial cambiario del banco.`
  const threshold =
    result.breakEven >= 0
      ? `Para no perder en colones, la inversión tendría que ganar ${formatPercent(result.breakEven)} en dólares.`
      : `Con el dólar más caro al vender, la inversión podría perder hasta ${formatPercent(-result.breakEven)} en dólares sin perder en colones.`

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
        label: 'Dólares comprados',
        value: formatDollars(result.dollars, 2),
        hint: `a ₡${formatPrice(start.rate)}`,
      },
      {
        id: 'cambio',
        label: 'Cambio del dólar',
        value: formatSignedPercent(result.rateChange),
        tone: result.rateChange < 0 ? 'bad' : 'good',
      },
      {
        id: 'colones',
        label: 'Colones al volver',
        value: formatColones(result.proceeds),
      },
      {
        id: 'resultado',
        label: 'Resultado en colones',
        value: formatSignedPercent(result.colonReturn),
        tone: result.colonReturn < 0 ? 'bad' : 'good',
      },
    ],
    reading: fxReading(startId, input, result),
  }
}

/* ── the filterable comparison ── */

const ORIGIN_TEXT: Record<OriginFilter, string> = {
  todas: 'en Costa Rica y afuera',
  local: 'en Costa Rica',
  exterior: 'afuera',
}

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
      ? 'los seis criterios'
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
    caption: `Opciones de inversión ${ORIGIN_TEXT[origin]}, comparadas por ${topic}, con datos al 6 de diciembre de 2026`,
    isWide: columns.length > 1,
  }
}

/* ── net return: local dollar CDP versus a foreign fund ── */

export const findDomicile = (id: FundDomicile) =>
  NET_DOMICILES.find((option) => option.value === id) ?? NET_DOMICILES[0]

/**
 * A dollar CDP renewed every year, interest reinvested after the 15% withholding,
 * against a fund bought abroad: a wire out at the start, dividend withholding and
 * the fund's fee every year, and a wire back whenever the money comes home.
 */
export const netReturnPath = ({
  amount,
  years,
  cdpRate,
  fundReturn,
  dividendYield,
  fundFee,
  dividendWithholding,
}: NetReturnInput): NetReturnResult => {
  const horizon = Math.max(0, Math.round(years))
  const principal = Math.max(0, amount)
  const wireOut = wireFee(principal)
  const wireIn = principal > 0 ? NET_RETURN_WIRE_IN : 0
  const points: NetReturnPoint[] = [
    {
      year: 0,
      cdp: principal,
      fund: Math.max(0, principal - wireOut - wireIn),
      gross: principal,
    },
  ]
  let cdp = principal
  let fund = principal - wireOut
  let cdpTax = 0
  let dividendTax = 0
  let fundFees = 0

  for (let year = 1; year <= horizon; year += 1) {
    const interest = cdp * cdpRate
    const withheld = interest * LOCAL_WITHHOLDING
    const dividendWithheld = fund * dividendYield * dividendWithholding
    const fee = fund * fundFee

    cdp += interest - withheld
    cdpTax += withheld
    fund = fund * (1 + fundReturn) - dividendWithheld - fee
    dividendTax += dividendWithheld
    fundFees += fee
    points.push({
      year,
      cdp,
      fund: Math.max(0, fund - wireIn),
      gross: principal * (1 + fundReturn) ** year,
    })
  }

  const fundFinal = Math.max(0, fund - wireIn)

  return {
    points,
    cdpFinal: cdp,
    fundFinal,
    cdpTax,
    dividendTax,
    fundFees,
    wireOut,
    wireIn,
    cdpYearly: principal > 0 ? annualised(cdp / principal, horizon) : 0,
    fundYearly: principal > 0 ? annualised(fundFinal / principal, horizon) : 0,
  }
}

/** Fund return, before withholding and fees, at which the fund ends level with the CDP. */
export const breakEvenReturn = (input: NetReturnInput) => {
  const target = netReturnPath(input).cdpFinal
  const search = Array.from({ length: 60 }).reduce<[number, number]>(
    ([low, high]) => {
      const middle = (low + high) / 2
      return netReturnPath({ ...input, fundReturn: middle }).fundFinal < target
        ? [middle, high]
        : [low, middle]
    },
    [-0.5, 1],
  )

  return (search[0] + search[1]) / 2
}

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
        label: 'CDP al final',
        value: formatDollars(result.cdpFinal),
        hint: `${formatPercent(result.cdpYearly, 2)} anual neto`,
        tone: result.cdpFinal >= result.fundFinal ? 'good' : 'default',
      },
      {
        id: 'fondo',
        label: 'Fondo al final',
        value: formatDollars(result.fundFinal),
        hint: `${formatPercent(result.fundYearly, 2)} anual neto`,
        tone: result.fundFinal > result.cdpFinal ? 'good' : 'default',
      },
      {
        id: 'retencion',
        label: 'Retención sobre dividendos',
        value: formatDollars(result.dividendTax),
        hint: `${formatPercent(input.dividendWithholding, 0)} de cada dividendo`,
        tone: 'bad',
      },
      {
        id: 'costos',
        label: 'Gasto del fondo y transferencias',
        value: formatDollars(result.fundFees + transfers),
        hint: `${formatDollars(transfers)} en transferencias`,
        tone: 'bad',
      },
    ],
    reading: `Con ${formatDollars(input.amount)} a ${formatYears(input.years)}, el CDP terminaría en ${formatDollars(result.cdpFinal)} y el fondo, ya de vuelta en una cuenta en Costa Rica, en ${formatDollars(result.fundFinal)}. Con estos costos, el fondo necesita rendir más de ${formatPercent(breakEven, 2)} al año, antes de la retención y de su gasto, para terminar por encima del CDP. El rendimiento del fondo es un supuesto: un fondo de acciones puede caer en un año cualquiera, y al renovar el CDP la tasa puede ser otra.`,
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
