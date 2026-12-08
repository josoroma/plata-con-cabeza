import {
  ARBITRAGE_MAX_ROUNDS,
  ARBITRAGE_NAV,
  ARBITRAGE_PULL,
  ARBITRAGE_SHARES,
  ARBITRAGE_TICK,
  ARBITRAGE_UNIT,
  ARBITRAGE_UNITS_PER_POINT,
  BCR_FUND_BOOK,
  BILL_25796_RATE,
  COST_EXAMPLE_BALANCE,
  DOMICILE_EXAMPLE,
  DOMICILE_EXAMPLE_FUNDS,
  DOMICILE_LABELS,
  ESTATE_EXAMPLE,
  ETF_FUNDS,
  FACTS_AS_OF,
  IBKR_FIXED_COMMISSION,
  IRISH_FUND_WITHHOLDING,
  LOCAL_FUND_INDUSTRY,
  MSCI_GROSS_NET_2025,
  POLICY_LABELS,
  SHEET_LINES,
  SHEET_QUESTIONS,
  SMALL_ORDER,
  SP500_DIVIDEND_YIELD,
  SP500_FUND_FEES,
  SP500_FUND_SPREADS,
  SPIVA_TRAILING,
  SPY_TRACKING,
  TRACK_AXIS_Y,
  TRACK_PAD,
  TRACK_SPAN,
  TRACK_TICK,
  TRACK_WIDTH,
  US_DIVIDEND_WITHHOLDING,
  US_ESTATE_BRACKETS,
  US_ESTATE_CREDIT,
  US_ESTATE_RATE_RANGE,
  US_ESTATE_THRESHOLD,
  US_FUND_PAYOUT_FLOOR,
  VANGUARD_SP500_UCITS_FEE,
  VWRA_HOLDINGS,
} from '@/app/(es)/etfs/constants'
import type {
  ArbitrageGeometry,
  ArbitrageInputs,
  ArbitrageRound,
  ArbitrageView,
  DomicileComparison,
  DomicileExampleFund,
  DomicileInputs,
  EtfFund,
  FeeDrag,
  FeeInputs,
  FundFilters,
  FundRow,
  SheetLineId,
  SheetOption,
  SheetQuestion,
  SheetScore,
  SimulatorView,
} from '@/app/(es)/etfs/types'
import type { StatItem } from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import { savingsPath } from '@/lib/finance/utils'
import {
  formatDate,
  formatDollars,
  formatMonth,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYears,
} from '@/lib/format/utils'
import type { OptionState } from '@/lib/quiz/types'

/* ── fee drag ── */

/** Sliders move in steps, so two fees this close are the same fee. */
const SAME_FEE = 1e-9

/** Two funds with the same gross return that differ only in their yearly fee. */
export const feeDrag = ({
  initial,
  monthly,
  years,
  rate,
  feeA,
  feeB,
}: FeeInputs): FeeDrag => {
  const plan = { initial, monthly, years, rate }
  const pathA = savingsPath({ ...plan, fee: feeA })
  const pathB = savingsPath({ ...plan, fee: feeB })
  const lastA = pathA[pathA.length - 1]
  const lastB = pathB[pathB.length - 1]
  const best = Math.max(lastA.balance, lastB.balance)
  const gap = Math.abs(lastA.balance - lastB.balance)

  return {
    data: pathA.map((point, index) => ({
      year: point.year,
      fondoA: Math.round(point.balance),
      fondoB: Math.round(pathB[index].balance),
      aportado: point.contributed,
    })),
    finalA: lastA.balance,
    finalB: lastB.balance,
    contributed: lastA.contributed,
    gap,
    share: best > 0 ? gap / best : 0,
  }
}

const feeStats = ({ feeA, feeB }: FeeInputs, result: FeeDrag): StatItem[] => [
  {
    id: 'fondo-a',
    label: 'Saldo final, fondo A',
    value: formatDollars(result.finalA),
    hint: `Comisión de ${formatPercent(feeA, 2)}`,
  },
  {
    id: 'fondo-b',
    label: 'Saldo final, fondo B',
    value: formatDollars(result.finalB),
    hint: `Comisión de ${formatPercent(feeB, 2)}`,
  },
  {
    id: 'diferencia',
    label: 'Diferencia',
    value: formatDollars(result.gap),
    tone: result.gap >= 1 ? 'bad' : 'default',
    hint: `Sobre ${formatDollars(result.contributed)} aportados`,
  },
  {
    id: 'parte',
    label: 'Parte del saldo',
    value: formatPercent(result.share),
    tone: result.gap >= 1 ? 'bad' : 'default',
    hint: 'Del saldo del fondo más barato',
  },
]

const feeReading = (
  { years, rate, feeA, feeB }: FeeInputs,
  result: FeeDrag,
) => {
  if (result.finalA === 0 && result.finalB === 0)
    return 'Sin monto inicial ni aportes no hay saldo que comparar.'

  if (Math.abs(feeA - feeB) < SAME_FEE)
    return `Las dos comisiones son iguales, así que los dos fondos terminan con el mismo saldo: ${formatDollars(result.finalA)} después de ${formatYears(years)}.`

  const [cheap, dear] = feeA < feeB ? ['A', 'B'] : ['B', 'A']
  const points = formatNumber(Math.abs(feeA - feeB) * 100, 2)

  return `Con un rendimiento bruto supuesto de ${formatPercent(rate)} al año, el fondo ${dear} termina con ${formatDollars(result.gap)} menos que el fondo ${cheap} después de ${formatYears(years)}. Es el ${formatPercent(result.share)} de lo que acumuló el fondo ${cheap}, por una diferencia de comisión de ${points} puntos porcentuales al año.`
}

/** Everything the fee simulator draws for the current sliders. */
export const feeDragView = (inputs: FeeInputs): SimulatorView => {
  const result = feeDrag(inputs)

  return {
    data: result.data,
    stats: feeStats(inputs, result),
    reading: feeReading(inputs, result),
    label: `Saldo año por año de dos fondos con el mismo rendimiento bruto supuesto de ${formatPercent(inputs.rate)} y comisiones de ${formatPercent(inputs.feeA, 2)} y ${formatPercent(inputs.feeB, 2)}, junto al total aportado, durante ${formatYears(inputs.years)}.`,
  }
}

/* ── creation and redemption ── */

const arbitrageRound = (
  round: number,
  gap: number,
  shares: number,
  traded: number,
  cost: number,
): ArbitrageRound => ({
  round,
  gap,
  price: ARBITRAGE_NAV * (1 + gap),
  shares,
  traded,
  pays: Math.abs(gap) - cost >= ARBITRAGE_TICK,
})

/**
 * A toy model of arbitrage: while the gap between price and basket value is
 * wider than the cost of trading it away, each round closes a fixed share of
 * the profitable part. The gap settles at the cost, not at zero.
 */
export const arbitragePath = ({
  gap,
  cost,
}: ArbitrageInputs): ArbitrageRound[] => {
  const side = Math.sign(gap)
  const rounds = [arbitrageRound(0, gap, ARBITRAGE_SHARES, 0, cost)]
  let excess = Math.abs(gap) - cost
  let shares = ARBITRAGE_SHARES

  while (excess >= ARBITRAGE_TICK && rounds.length <= ARBITRAGE_MAX_ROUNDS) {
    const left = excess * (1 - ARBITRAGE_PULL)
    const next = left < ARBITRAGE_TICK ? 0 : left
    const units = Math.max(
      1,
      Math.round((excess - next) * 100 * ARBITRAGE_UNITS_PER_POINT),
    )
    // A premium is closed by creating shares, a discount by redeeming them.
    shares += side * units * ARBITRAGE_UNIT
    excess = next
    rounds.push(
      arbitrageRound(
        rounds.length,
        side * (cost + excess),
        shares,
        units * ARBITRAGE_UNIT,
        cost,
      ),
    )
  }

  return rounds
}

export const trackX = (gap: number) =>
  TRACK_PAD +
  ((gap + TRACK_SPAN) / (2 * TRACK_SPAN)) * (TRACK_WIDTH - 2 * TRACK_PAD)

const arbitrageGeometry = (
  path: ArbitrageRound[],
  at: number,
  cost: number,
): ArbitrageGeometry => ({
  axisY: TRACK_AXIS_Y,
  axisStart: TRACK_PAD,
  axisEnd: TRACK_WIDTH - TRACK_PAD,
  navX: trackX(0),
  bandX: trackX(-cost),
  bandWidth: trackX(cost) - trackX(-cost),
  priceX: trackX(path[at].gap),
  priceText: `Precio ${formatDollars(path[at].price, 2)}`,
  trail: path
    .slice(0, at)
    .map((item) => ({ id: `ronda-${item.round}`, x: trackX(item.gap) })),
  marks: [
    {
      id: 'descuento',
      x: TRACK_PAD,
      y: 16,
      text: 'Descuento',
      anchor: 'start',
    },
    {
      id: 'prima',
      x: TRACK_WIDTH - TRACK_PAD,
      y: 16,
      text: 'Prima',
      anchor: 'end',
    },
    {
      id: 'minimo',
      x: trackX(-TRACK_TICK),
      y: TRACK_AXIS_Y + 36,
      text: formatSignedPercent(-TRACK_TICK),
      anchor: 'middle',
    },
    {
      id: 'canasta',
      x: trackX(0),
      y: TRACK_AXIS_Y + 36,
      text: 'Valor de la canasta',
      anchor: 'middle',
    },
    {
      id: 'maximo',
      x: trackX(TRACK_TICK),
      y: TRACK_AXIS_Y + 36,
      text: formatSignedPercent(TRACK_TICK),
      anchor: 'middle',
    },
  ],
})

const gapName = (gap: number) =>
  gap > 0 ? 'Prima' : gap < 0 ? 'Descuento' : 'Brecha'

const arbitrageStats = (current: ArbitrageRound): StatItem[] => [
  {
    id: 'precio',
    label: 'Precio del ETF',
    value: formatDollars(current.price, 2),
  },
  {
    id: 'canasta',
    label: 'Valor de la canasta',
    value: formatDollars(ARBITRAGE_NAV, 2),
    hint: 'Por participación',
  },
  {
    id: 'brecha',
    label: gapName(current.gap),
    value: formatSignedPercent(current.gap, 2),
    tone: current.pays ? 'accent' : 'default',
    hint: current.pays
      ? 'Arbitrar todavía deja ganancia'
      : 'Arbitrar no deja ganancia',
  },
  {
    id: 'participaciones',
    label: 'Participaciones',
    value: formatNumber(current.shares),
    hint: 'En circulación (ejemplo)',
  },
]

const arbitrageReading = (path: ArbitrageRound[], at: number, cost: number) => {
  const current = path[at]
  const size = formatPercent(Math.abs(current.gap), 2)
  const fee = formatPercent(cost, 2)
  const isPremium = current.gap > 0

  if (path.length === 1)
    return current.gap === 0
      ? 'El ETF cotiza justo en el valor de su canasta. No hay brecha que arbitrar.'
      : `La brecha de ${size} es menor o igual que lo que cuesta arbitrarla (${fee}). Ningún participante autorizado gana corrigiéndola, así que el precio puede quedarse ahí.`

  if (at === 0)
    return isPremium
      ? `El ETF cotiza ${size} por encima de lo que valen sus acciones. Un participante autorizado puede comprar la canasta, entregarla al fondo a cambio de participaciones nuevas y venderlas en bolsa: se queda con la brecha menos su costo de ${fee}. Avance una ronda.`
      : `El ETF cotiza ${size} por debajo de lo que valen sus acciones. Un participante autorizado puede comprar participaciones en bolsa, entregarlas al fondo, recibir las acciones de la canasta y venderlas: se queda con la brecha menos su costo de ${fee}. Avance una ronda.`

  if (!current.pays)
    return `La brecha quedó en ${size}, lo mismo que cuesta arbitrar. Corregirla más ya no deja ganancia. Por eso el precio de un ETF se mantiene cerca del valor de su canasta sin calzar exacto con él.`

  return isPremium
    ? `Ronda ${current.round}: un participante autorizado creó ${formatNumber(current.traded)} participaciones y las vendió en bolsa. Con más oferta, la prima bajó a ${size}. Todavía supera el costo de arbitrar, así que el negocio sigue.`
    : `Ronda ${current.round}: un participante autorizado compró ${formatNumber(current.traded)} participaciones en bolsa y las reembolsó. Con menos oferta, el descuento se redujo a ${size}. Todavía supera el costo de arbitrar, así que el negocio sigue.`
}

/** The arbitrage demo at one step of its path. */
export const arbitrageView = (
  path: ArbitrageRound[],
  step: number,
  cost: number,
): ArbitrageView => {
  const at = Math.min(Math.max(step, 0), path.length - 1)
  const current = path[at]

  return {
    geometry: arbitrageGeometry(path, at, cost),
    stats: arbitrageStats(current),
    reading: arbitrageReading(path, at, cost),
    label: `El ETF cotiza a ${formatDollars(current.price, 2)} y su canasta vale ${formatDollars(ARBITRAGE_NAV, 2)} por participación. ${gapName(current.gap)} de ${formatPercent(Math.abs(current.gap), 2)}.`,
    roundLabel:
      path.length === 1 ? 'Sin arbitraje' : `Ronda ${at} de ${path.length - 1}`,
    canAdvance: at < path.length - 1,
  }
}

/* ── domicile ── */

/**
 * Tentative US estate tax on a non-resident's US-situated assets: the rate
 * schedule minus the unified credit, with no deductions and no treaty.
 */
export const estateTax = (assets: number) => {
  const tentative = US_ESTATE_BRACKETS.reduce((tax, bracket, index) => {
    const floor = index === 0 ? 0 : US_ESTATE_BRACKETS[index - 1].upTo
    return assets > floor
      ? tax + (Math.min(assets, bracket.upTo) - floor) * bracket.rate
      : tax
  }, 0)

  return Math.max(0, tentative - US_ESTATE_CREDIT)
}

/**
 * Dividend tax lost each year in a US-domiciled fund and in an Irish one that
 * holds US shares, with balance and yield held constant.
 */
export const domicileComparison = ({
  dividendYield,
  balance,
  years,
}: DomicileInputs): DomicileComparison => {
  const dividends = balance * dividendYield
  const usYearly = dividends * US_DIVIDEND_WITHHOLDING
  const irishYearly = dividends * IRISH_FUND_WITHHOLDING
  const yearlyGap = usYearly - irishYearly

  return {
    data: Array.from({ length: years + 1 }, (_, year) => ({
      year,
      eeuu: Math.round(usYearly * year),
      irlanda: Math.round(irishYearly * year),
    })),
    usYearly,
    irishYearly,
    yearlyGap,
    totalGap: yearlyGap * years,
    crossesThreshold: balance > US_ESTATE_THRESHOLD,
    estateTax: estateTax(balance),
  }
}

const domicileStats = (
  { balance, years }: DomicileInputs,
  result: DomicileComparison,
): StatItem[] => [
  {
    id: 'eeuu',
    label: 'Retención al año, EE. UU.',
    value: formatDollars(result.usYearly),
    hint: `${formatPercent(result.usYearly / balance, 2)} del saldo`,
  },
  {
    id: 'irlanda',
    label: 'Retención al año, Irlanda',
    value: formatDollars(result.irishYearly),
    hint: `${formatPercent(result.irishYearly / balance, 2)} del saldo`,
  },
  {
    id: 'diferencia',
    label: `Diferencia en ${formatYears(years)}`,
    value: formatDollars(result.totalGap),
    hint: 'Con saldo y dividendo constantes',
  },
  {
    id: 'sucesion',
    label: 'Impuesto sucesorio estimado',
    value: formatDollars(result.estateTax),
    tone: result.crossesThreshold ? 'bad' : 'default',
    hint: result.crossesThreshold
      ? 'Solo con el fondo de EE. UU.'
      : `No pasa de ${formatDollars(US_ESTATE_THRESHOLD)}`,
  },
]

const domicileReading = (
  { dividendYield, balance }: DomicileInputs,
  result: DomicileComparison,
) => {
  const threshold = formatDollars(US_ESTATE_THRESHOLD)
  const dividends =
    dividendYield === 0
      ? 'Sin dividendos no hay retención en ninguno de los dos domicilios.'
      : `Con ${formatDollars(balance)} en un fondo de acciones de Estados Unidos cuyos dividendos suman ${formatPercent(dividendYield, 2)} al año, la retención se lleva ${formatDollars(result.usYearly)} cada año si el fondo está domiciliado en Estados Unidos y ${formatDollars(result.irishYearly)} si está en Irlanda.`
  const estate = result.crossesThreshold
    ? `El saldo pasa de ${threshold}: con el fondo estadounidense, la sucesión tendría que declarar ante el IRS, y el impuesto estimado sin deducciones sería de ${formatDollars(result.estateTax)}. Con el irlandés, por lo general, no hay declaración.`
    : `El saldo no pasa de ${threshold}, el monto desde el cual la sucesión de un no residente debe declarar en Estados Unidos.`

  return `${dividends} ${estate}`
}

/** Everything the domicile comparator draws for the current sliders. */
export const domicileView = (inputs: DomicileInputs): SimulatorView => {
  const result = domicileComparison(inputs)

  return {
    data: result.data,
    stats: domicileStats(inputs, result),
    reading: domicileReading(inputs, result),
    label: `Retención acumulada sobre dividendos durante ${formatYears(inputs.years)}: ${formatDollars(result.usYearly * inputs.years)} en un fondo domiciliado en Estados Unidos y ${formatDollars(result.irishYearly * inputs.years)} en uno domiciliado en Irlanda.`,
  }
}

const exampleCells = (pick: (fund: DomicileExampleFund) => string) =>
  Object.fromEntries(
    DOMICILE_EXAMPLE_FUNDS.map((fund) => [fund.id, pick(fund)]),
  )

export const exampleTax = (fund: DomicileExampleFund) =>
  DOMICILE_EXAMPLE.dividendYield * fund.withholding

export const domicileExampleColumns = (): CompareColumn[] =>
  DOMICILE_EXAMPLE_FUNDS.map(({ id, label }) => ({ id, label }))

/** The worked example: yearly drag from dividend tax plus the fund's fee. */
export const domicileExampleRows = (): CompareRow[] => [
  {
    id: 'retencion',
    label: 'Retención sobre dividendos',
    cells: exampleCells((fund) => formatPercent(exampleTax(fund), 3)),
  },
  {
    id: 'comision',
    label: 'Comisión del fondo',
    cells: exampleCells((fund) => formatPercent(fund.fee, 2)),
  },
  {
    id: 'total',
    label: 'Arrastre total al año',
    cells: exampleCells((fund) =>
      formatPercent(exampleTax(fund) + fund.fee, 2),
    ),
  },
  {
    id: 'dolares',
    label: `Sobre ${formatDollars(DOMICILE_EXAMPLE.balance)}`,
    cells: exampleCells((fund) =>
      formatDollars((exampleTax(fund) + fund.fee) * DOMICILE_EXAMPLE.balance),
    ),
  },
]

/* ── fund finder ── */

export const filterFunds = ({ exposure, domicile, policy }: FundFilters) =>
  ETF_FUNDS.filter(
    (fund) =>
      (exposure === 'todas' || fund.exposure === exposure) &&
      (domicile === 'todos' || fund.domicile === domicile) &&
      (policy === 'todas' || fund.policy === policy),
  )

const formatFee = (fund: EtfFund) =>
  formatPercent(fund.fee, fund.feeDigits ?? 2)

export const fundRows = (funds: EtfFund[]): FundRow[] =>
  funds.map((fund) => ({
    id: fund.id,
    tickers: fund.tickers,
    name: fund.name,
    detail: fund.detail ?? '',
    index: fund.index,
    domicile: DOMICILE_LABELS[fund.domicile],
    fee: formatFee(fund),
    inception: formatMonth(fund.inception),
    policy: fund.payout
      ? `${POLICY_LABELS[fund.policy]}, ${fund.payout}`
      : POLICY_LABELS[fund.policy],
    isUnconfirmed: fund.isUnconfirmed ?? false,
    source: fund.source,
  }))

/** One sentence about the funds that passed the filters. */
export const finderSummary = (filters: FundFilters, funds: EtfFund[]) => {
  if (funds.length === 0)
    return filters.domicile === 'eeuu' && filters.policy === 'acumula'
      ? 'Ningún fondo domiciliado en Estados Unidos acumula: todos los de la tabla reparten sus ingresos. Las clases de acumulación están en los fondos irlandeses.'
      : 'Ningún fondo de la tabla cumple los tres filtros a la vez.'

  const byFee = [...funds].sort((a, b) => a.fee - b.fee)
  const cheapest = byFee[0]
  const dearest = byFee[byFee.length - 1]
  const count =
    funds.length === 1
      ? 'Un fondo cumple el filtro.'
      : `${formatNumber(funds.length)} fondos cumplen el filtro.`

  return cheapest.fee === dearest.fee
    ? `${count} La comisión es de ${formatFee(cheapest)} al año.`
    : `${count} Las comisiones van de ${formatFee(cheapest)} a ${formatFee(dearest)} al año.`
}

/* ── fact-sheet drill ── */

/** Question for a turn; the series repeats after the last one. */
export const sheetQuestion = (turn: number) =>
  SHEET_QUESTIONS[turn % SHEET_QUESTIONS.length]

export const isSheetAnswer = (question: SheetQuestion, id: SheetLineId) =>
  question.answers.includes(id)

export const lineState = (
  question: SheetQuestion,
  picked: SheetLineId | null,
  id: SheetLineId,
): OptionState => {
  if (picked === null) return 'idle'
  if (id === picked) return isSheetAnswer(question, id) ? 'correct' : 'wrong'
  // After a miss, show the line the question was after.
  return !isSheetAnswer(question, picked) && id === question.answers[0]
    ? 'correct'
    : 'idle'
}

/** The fact sheet as clickable lines, marked once the reader has picked one. */
export const buildSheetOptions = (
  question: SheetQuestion,
  picked: SheetLineId | null,
  onPick: (id: SheetLineId) => void,
): SheetOption[] =>
  SHEET_LINES.map((line) => ({
    ...line,
    state: lineState(question, picked, line.id),
    isDisabled: picked !== null,
    onSelect: () => onPick(line.id),
  }))

export const sheetFeedback = (
  question: SheetQuestion,
  picked: SheetLineId | null,
) => {
  if (picked === null) return ''
  return isSheetAnswer(question, picked)
    ? `Correcto. ${question.explanation}`
    : `Ese renglón dice otra cosa. ${question.explanation}`
}

export const sheetStats = (score: SheetScore, turn: number): StatItem[] => [
  {
    id: 'pregunta',
    label: 'Pregunta',
    value: `${(turn % SHEET_QUESTIONS.length) + 1} de ${SHEET_QUESTIONS.length}`,
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${score.right} de ${score.total}`,
    tone: score.total > 0 && score.right === score.total ? 'good' : 'default',
  },
]

/* ── figures quoted in the prose ── */

/** Percentage points between two yearly rates: 0.1544 and 0.1529 → "0,15". */
const pointGap = (high: number, low: number) =>
  formatNumber((high - low) * 100, 2)

const fundFee = (id: string) => {
  const fund = ETF_FUNDS.find((item) => item.id === id)
  return fund ? formatFee(fund) : ''
}

/** Yearly dividend tax plus fee of one fund in the worked example, in dollars. */
const exampleDrag = (id: string) => {
  const fund = DOMICILE_EXAMPLE_FUNDS.find((item) => item.id === id)
  return fund ? (exampleTax(fund) + fund.fee) * DOMICILE_EXAMPLE.balance : 0
}

/** The day the fees, tax rules and broker access were checked, written out. */
export const factsDate = () => formatDate(FACTS_AS_OF)

export const fundIndustryFacts = () => ({
  managers: formatNumber(LOCAL_FUND_INDUSTRY.managers),
  funds: formatNumber(LOCAL_FUND_INDUSTRY.funds),
  open: formatNumber(LOCAL_FUND_INDUSTRY.open),
  closed: formatNumber(LOCAL_FUND_INDUSTRY.closed),
})

export const closedFundFacts = () => ({
  date: formatDate(BCR_FUND_BOOK.date),
  before: formatDollars(BCR_FUND_BOOK.before),
  after: formatDollars(BCR_FUND_BOOK.after),
  price: formatDollars(BCR_FUND_BOOK.price),
  discount: formatPercent(1 - BCR_FUND_BOOK.price / BCR_FUND_BOOK.after, 0),
})

/** What the arbitrage lab assumes, for its caption. */
export const arbitrageNote = () =>
  `Modelo simplificado con datos de ejemplo: un fondo inventado cuya canasta vale ${formatDollars(ARBITRAGE_NAV, 2)} por participación, con ${formatNumber(ARBITRAGE_SHARES)} participaciones en circulación al empezar. En cada ronda, el arbitraje cierra ${formatPercent(ARBITRAGE_PULL, 0)} de la parte de la brecha que todavía deja ganancia. No describe ningún fondo real.`

export const costFacts = () => ({
  ivvFee: formatPercent(SP500_FUND_FEES.ivv, 2),
  spyFee: formatPercent(SP500_FUND_FEES.spy, 4),
  balance: formatDollars(COST_EXAMPLE_BALANCE),
  ivvDollars: formatDollars(SP500_FUND_FEES.ivv * COST_EXAMPLE_BALANCE),
  spyDollars: formatDollars(SP500_FUND_FEES.spy * COST_EXAMPLE_BALANCE, 2),
  ivvSpread: formatPercent(SP500_FUND_SPREADS.ivv, 2),
  spySpread: formatPercent(SP500_FUND_SPREADS.spy, 2),
  perShare: formatDollars(IBKR_FIXED_COMMISSION.perShare, 3),
  minimum: formatDollars(IBKR_FIXED_COMMISSION.minimum, 2),
  smallOrder: formatDollars(SMALL_ORDER),
  smallOrderShare: formatPercent(IBKR_FIXED_COMMISSION.minimum / SMALL_ORDER),
  trackingDate: formatDate(SPY_TRACKING.asOf),
  spyFund: formatPercent(SPY_TRACKING.fund, 2),
  spyIndex: formatPercent(SPY_TRACKING.index, 2),
  spyGap: pointGap(SPY_TRACKING.index, SPY_TRACKING.fund),
  acwiGross: formatPercent(MSCI_GROSS_NET_2025.acwiGross, 2),
  acwiNet: formatPercent(MSCI_GROSS_NET_2025.acwiNet, 2),
  acwiGap: pointGap(MSCI_GROSS_NET_2025.acwiGross, MSCI_GROSS_NET_2025.acwiNet),
  emGross: formatPercent(MSCI_GROSS_NET_2025.emGross, 2),
  emNet: formatPercent(MSCI_GROSS_NET_2025.emNet, 2),
  emGap: pointGap(MSCI_GROSS_NET_2025.emGross, MSCI_GROSS_NET_2025.emNet),
  isacFee: fundFee('isac'),
  eimiFee: fundFee('eimi'),
})

export const evidenceFacts = () => ({
  largeCap2024: formatPercent(SPIVA_TRAILING.largeCap2024, 0),
  largeCap2025: formatPercent(SPIVA_TRAILING.largeCap2025, 0),
  largeCapFirstHalf2026: formatPercent(SPIVA_TRAILING.largeCapFirstHalf2026, 0),
  smallCap2025: formatPercent(SPIVA_TRAILING.smallCap2025, 0),
  equityAverage2025: formatPercent(SPIVA_TRAILING.equityAverage2025, 0),
})

export const incomeFacts = () => ({
  payoutFloor: formatPercent(US_FUND_PAYOUT_FLOOR, 0),
  vanguardFee: formatPercent(VANGUARD_SP500_UCITS_FEE, 2),
})

export const domicileFacts = () => ({
  asOf: factsDate(),
  usWithholding: formatPercent(US_DIVIDEND_WITHHOLDING, 0),
  irishWithholding: formatPercent(IRISH_FUND_WITHHOLDING, 0),
  threshold: formatDollars(US_ESTATE_THRESHOLD),
  credit: formatDollars(US_ESTATE_CREDIT),
  lowestRate: formatPercent(US_ESTATE_RATE_RANGE.lowest, 0),
  highestRate: formatPercent(US_ESTATE_RATE_RANGE.highest, 0),
  estateHolding: formatDollars(ESTATE_EXAMPLE),
  estateTax: formatDollars(estateTax(ESTATE_EXAMPLE)),
  exampleYield: formatPercent(DOMICILE_EXAMPLE.dividendYield, 2),
  exampleBalance: formatDollars(DOMICILE_EXAMPLE.balance),
  indexYield: formatPercent(SP500_DIVIDEND_YIELD.rate, 2),
  indexYieldDate: formatDate(SP500_DIVIDEND_YIELD.asOf),
  savingLow: formatDollars(exampleDrag('voo') - exampleDrag('cspx')),
  savingHigh: formatDollars(exampleDrag('voo') - exampleDrag('spyl')),
  billRate: formatPercent(BILL_25796_RATE, 0),
})

export const familyFacts = () => ({
  funds: formatNumber(ETF_FUNDS.length),
  sp500Funds: formatNumber(
    ETF_FUNDS.filter((fund) => fund.exposure === 'sp500').length,
  ),
  vwraHoldings: formatNumber(VWRA_HOLDINGS),
})

/** What the domicile comparator assumes, for its caption. */
export const domicileNote = () =>
  `Ilustración, no un cálculo de impuestos. Supone un fondo de acciones de Estados Unidos con saldo y dividendo constantes, ${formatPercent(US_DIVIDEND_WITHHOLDING, 0)} de retención cuando el fondo estadounidense le paga y ${formatPercent(IRISH_FUND_WITHHOLDING, 0)} dentro del irlandés. El impuesto sucesorio se estima con la tabla de tarifas menos el crédito, sin deducciones ni tratados. Reglas vigentes al ${factsDate()}, con las fuentes citadas en el texto.`

/** Caption of the fund finder, with the day its figures were read. */
export const finderNote = () =>
  `Comisiones, fechas de lanzamiento y política de dividendos según la página que cita cada fila, consultada el ${factsDate()}: páginas de los emisores (con datos del 3 y 4 de diciembre de 2026), justETF y Stock Analysis. La marca «por confirmar» señala los datos de un agregador que no se cotejaron con el emisor. Es una tabla de referencia: no pone los fondos en orden de preferencia ni recomienda ninguno.`
