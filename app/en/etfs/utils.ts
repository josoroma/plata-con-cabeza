import {
  ARBITRAGE_NAV,
  ARBITRAGE_PULL,
  ARBITRAGE_SHARES,
  BCR_FUND_BOOK,
  BILL_25796_RATE,
  COST_EXAMPLE_BALANCE,
  DOMICILE_EXAMPLE,
  ESTATE_EXAMPLE,
  FACTS_AS_OF,
  IBKR_FIXED_COMMISSION,
  IRISH_FUND_WITHHOLDING,
  LOCAL_FUND_INDUSTRY,
  MSCI_GROSS_NET_2025,
  SMALL_ORDER,
  SP500_DIVIDEND_YIELD,
  SP500_FUND_FEES,
  SP500_FUND_SPREADS,
  SPIVA_TRAILING,
  SPY_TRACKING,
  TRACK_AXIS_Y,
  TRACK_PAD,
  TRACK_TICK,
  TRACK_WIDTH,
  US_DIVIDEND_WITHHOLDING,
  US_ESTATE_CREDIT,
  US_ESTATE_RATE_RANGE,
  US_ESTATE_THRESHOLD,
  US_FUND_PAYOUT_FLOOR,
  VANGUARD_SP500_UCITS_FEE,
  VWRA_HOLDINGS,
} from '@/app/(es)/etfs/constants'
import type {
  ArbitrageGeometry,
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
import {
  domicileComparison,
  estateTax,
  exampleTax,
  feeDrag,
  isSheetAnswer,
  lineState,
  trackX,
} from '@/app/(es)/etfs/utils'
import {
  DOMICILE_EXAMPLE_FUNDS,
  DOMICILE_LABELS,
  ETF_FUNDS,
  POLICY_LABELS,
  SHEET_LINES,
  SHEET_QUESTIONS,
} from '@/app/en/etfs/constants'
import type { StatItem } from '@/lib/controls/types'
import type { CompareColumn, CompareRow } from '@/lib/course/types'
import {
  formatDate,
  formatDollars,
  formatMonth,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatYears,
} from '@/lib/format-en/utils'

// The English text of the lesson. The money maths, the arbitrage path and the
// tax figures come from the Spanish route's utils, so both editions compute
// the same numbers.

/* ── fee drag ── */

/** Sliders move in steps, so two fees this close are the same fee. */
const SAME_FEE = 1e-9

const feeStats = ({ feeA, feeB }: FeeInputs, result: FeeDrag): StatItem[] => [
  {
    id: 'fondo-a',
    label: 'Final balance, fund A',
    value: formatDollars(result.finalA),
    hint: `${formatPercent(feeA, 2)} fee`,
  },
  {
    id: 'fondo-b',
    label: 'Final balance, fund B',
    value: formatDollars(result.finalB),
    hint: `${formatPercent(feeB, 2)} fee`,
  },
  {
    id: 'diferencia',
    label: 'Difference',
    value: formatDollars(result.gap),
    tone: result.gap >= 1 ? 'bad' : 'default',
    hint: `On ${formatDollars(result.contributed)} contributed`,
  },
  {
    id: 'parte',
    label: 'Share of the balance',
    value: formatPercent(result.share),
    tone: result.gap >= 1 ? 'bad' : 'default',
    hint: 'Of the cheaper fund’s balance',
  },
]

const feeReading = (
  { years, rate, feeA, feeB }: FeeInputs,
  result: FeeDrag,
) => {
  if (result.finalA === 0 && result.finalB === 0)
    return 'With no initial amount and no contributions there is no balance to compare.'

  if (Math.abs(feeA - feeB) < SAME_FEE)
    return `The two fees are the same, so both funds end with the same balance: ${formatDollars(result.finalA)} after ${formatYears(years)}.`

  const [cheap, dear] = feeA < feeB ? ['A', 'B'] : ['B', 'A']
  const points = formatNumber(Math.abs(feeA - feeB) * 100, 2)

  return `With an assumed gross return of ${formatPercent(rate)} a year, fund ${dear} ends with ${formatDollars(result.gap)} less than fund ${cheap} after ${formatYears(years)}. That is ${formatPercent(result.share)} of what fund ${cheap} built up, for a fee difference of ${points} percentage points a year.`
}

/** Everything the fee simulator draws for the current sliders. */
export const feeDragView = (inputs: FeeInputs): SimulatorView => {
  const result = feeDrag(inputs)

  return {
    data: result.data,
    stats: feeStats(inputs, result),
    reading: feeReading(inputs, result),
    label: `Year-by-year balance of two funds with the same assumed gross return of ${formatPercent(inputs.rate)} and fees of ${formatPercent(inputs.feeA, 2)} and ${formatPercent(inputs.feeB, 2)}, alongside the total contributed, over ${formatYears(inputs.years)}.`,
  }
}

/* ── creation and redemption ── */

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
  priceText: `Price ${formatDollars(path[at].price, 2)}`,
  trail: path
    .slice(0, at)
    .map((item) => ({ id: `ronda-${item.round}`, x: trackX(item.gap) })),
  marks: [
    {
      id: 'descuento',
      x: TRACK_PAD,
      y: 16,
      text: 'Discount',
      anchor: 'start',
    },
    {
      id: 'prima',
      x: TRACK_WIDTH - TRACK_PAD,
      y: 16,
      text: 'Premium',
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
      text: 'Basket value',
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
  gap > 0 ? 'Premium' : gap < 0 ? 'Discount' : 'Gap'

const arbitrageStats = (current: ArbitrageRound): StatItem[] => [
  {
    id: 'precio',
    label: 'ETF price',
    value: formatDollars(current.price, 2),
  },
  {
    id: 'canasta',
    label: 'Basket value',
    value: formatDollars(ARBITRAGE_NAV, 2),
    hint: 'Per share',
  },
  {
    id: 'brecha',
    label: gapName(current.gap),
    value: formatSignedPercent(current.gap, 2),
    tone: current.pays ? 'accent' : 'default',
    hint: current.pays ? 'Arbitrage still pays' : 'Arbitrage does not pay',
  },
  {
    id: 'participaciones',
    label: 'Shares',
    value: formatNumber(current.shares),
    hint: 'Outstanding (example)',
  },
]

const arbitrageReading = (path: ArbitrageRound[], at: number, cost: number) => {
  const current = path[at]
  const size = formatPercent(Math.abs(current.gap), 2)
  const fee = formatPercent(cost, 2)
  const isPremium = current.gap > 0

  if (path.length === 1)
    return current.gap === 0
      ? 'The ETF trades exactly at the value of its basket. There is no gap to arbitrage.'
      : `The ${size} gap is no larger than what it costs to arbitrage it (${fee}). No authorised participant gains by closing it, so the price can stay there.`

  if (at === 0)
    return isPremium
      ? `The ETF trades ${size} above what its stocks are worth. An authorised participant can buy the basket, hand it to the fund in exchange for new shares and sell them on the exchange, keeping the gap minus its ${fee} cost. Advance one round.`
      : `The ETF trades ${size} below what its stocks are worth. An authorised participant can buy shares on the exchange, hand them to the fund, receive the basket’s stocks and sell them, keeping the gap minus its ${fee} cost. Advance one round.`

  if (!current.pays)
    return `The gap settled at ${size}, the same as the cost of arbitrage. Closing it further no longer pays. That is why an ETF’s price stays close to the value of its basket without matching it exactly.`

  return isPremium
    ? `Round ${current.round}: an authorised participant created ${formatNumber(current.traded)} shares and sold them on the exchange. With more supply, the premium fell to ${size}. It is still above the cost of arbitrage, so the trade goes on.`
    : `Round ${current.round}: an authorised participant bought ${formatNumber(current.traded)} shares on the exchange and redeemed them. With less supply, the discount shrank to ${size}. It is still above the cost of arbitrage, so the trade goes on.`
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
    label: `The ETF trades at ${formatDollars(current.price, 2)} and its basket is worth ${formatDollars(ARBITRAGE_NAV, 2)} per share. ${gapName(current.gap)} of ${formatPercent(Math.abs(current.gap), 2)}.`,
    roundLabel:
      path.length === 1 ? 'No arbitrage' : `Round ${at} of ${path.length - 1}`,
    canAdvance: at < path.length - 1,
  }
}

/* ── domicile ── */

const domicileStats = (
  { balance, years }: DomicileInputs,
  result: DomicileComparison,
): StatItem[] => [
  {
    id: 'eeuu',
    label: 'Withholding per year, US',
    value: formatDollars(result.usYearly),
    hint: `${formatPercent(result.usYearly / balance, 2)} of the balance`,
  },
  {
    id: 'irlanda',
    label: 'Withholding per year, Ireland',
    value: formatDollars(result.irishYearly),
    hint: `${formatPercent(result.irishYearly / balance, 2)} of the balance`,
  },
  {
    id: 'diferencia',
    label: `Difference over ${formatYears(years)}`,
    value: formatDollars(result.totalGap),
    hint: 'With constant balance and dividend',
  },
  {
    id: 'sucesion',
    label: 'Estimated estate tax',
    value: formatDollars(result.estateTax),
    tone: result.crossesThreshold ? 'bad' : 'default',
    hint: result.crossesThreshold
      ? 'Only with the US fund'
      : `Does not exceed ${formatDollars(US_ESTATE_THRESHOLD)}`,
  },
]

const domicileReading = (
  { dividendYield, balance }: DomicileInputs,
  result: DomicileComparison,
) => {
  const threshold = formatDollars(US_ESTATE_THRESHOLD)
  const dividends =
    dividendYield === 0
      ? 'With no dividends there is no withholding in either domicile.'
      : `With ${formatDollars(balance)} in a fund of US stocks whose dividends add up to ${formatPercent(dividendYield, 2)} a year, withholding takes ${formatDollars(result.usYearly)} each year if the fund is domiciled in the United States and ${formatDollars(result.irishYearly)} if it is in Ireland.`
  const estate = result.crossesThreshold
    ? `The balance exceeds ${threshold}: with the US fund, the estate would have to file with the IRS, and the estimated tax with no deductions would be ${formatDollars(result.estateTax)}. With the Irish fund there is generally no return to file.`
    : `The balance does not exceed ${threshold}, the amount above which a non-resident’s estate must file in the United States.`

  return `${dividends} ${estate}`
}

/** Everything the domicile comparator draws for the current sliders. */
export const domicileView = (inputs: DomicileInputs): SimulatorView => {
  const result = domicileComparison(inputs)

  return {
    data: result.data,
    stats: domicileStats(inputs, result),
    reading: domicileReading(inputs, result),
    label: `Cumulative dividend withholding over ${formatYears(inputs.years)}: ${formatDollars(result.usYearly * inputs.years)} in a fund domiciled in the United States and ${formatDollars(result.irishYearly * inputs.years)} in one domiciled in Ireland.`,
  }
}

const exampleCells = (pick: (fund: DomicileExampleFund) => string) =>
  Object.fromEntries(
    DOMICILE_EXAMPLE_FUNDS.map((fund) => [fund.id, pick(fund)]),
  )

export const domicileExampleColumns = (): CompareColumn[] =>
  DOMICILE_EXAMPLE_FUNDS.map(({ id, label }) => ({ id, label }))

/** The worked example: yearly drag from dividend tax plus the fund's fee. */
export const domicileExampleRows = (): CompareRow[] => [
  {
    id: 'retencion',
    label: 'Dividend withholding',
    cells: exampleCells((fund) => formatPercent(exampleTax(fund), 3)),
  },
  {
    id: 'comision',
    label: 'Fund fee',
    cells: exampleCells((fund) => formatPercent(fund.fee, 2)),
  },
  {
    id: 'total',
    label: 'Total drag per year',
    cells: exampleCells((fund) =>
      formatPercent(exampleTax(fund) + fund.fee, 2),
    ),
  },
  {
    id: 'dolares',
    label: `On ${formatDollars(DOMICILE_EXAMPLE.balance)}`,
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
      ? 'No fund domiciled in the United States accumulates: every one in the table distributes its income. The accumulating classes are in the Irish funds.'
      : 'No fund in the table meets all three filters at once.'

  const byFee = [...funds].sort((a, b) => a.fee - b.fee)
  const cheapest = byFee[0]
  const dearest = byFee[byFee.length - 1]
  const count =
    funds.length === 1
      ? 'One fund matches the filter.'
      : `${formatNumber(funds.length)} funds match the filter.`

  return cheapest.fee === dearest.fee
    ? `${count} The fee is ${formatFee(cheapest)} a year.`
    : `${count} Fees range from ${formatFee(cheapest)} to ${formatFee(dearest)} a year.`
}

/* ── fact-sheet drill ── */

/** Question for a turn; the series repeats after the last one. */
export const sheetQuestion = (turn: number) =>
  SHEET_QUESTIONS[turn % SHEET_QUESTIONS.length]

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
    ? `Correct. ${question.explanation}`
    : `That line says something else. ${question.explanation}`
}

export const sheetStats = (score: SheetScore, turn: number): StatItem[] => [
  {
    id: 'pregunta',
    label: 'Question',
    value: `${(turn % SHEET_QUESTIONS.length) + 1} of ${SHEET_QUESTIONS.length}`,
  },
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${score.right} of ${score.total}`,
    tone: score.total > 0 && score.right === score.total ? 'good' : 'default',
  },
]

/* ── figures quoted in the prose ── */

/** Percentage points between two yearly rates: 0.1544 and 0.1529 → "0.15". */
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
  `A simplified model with example data: an invented fund whose basket is worth ${formatDollars(ARBITRAGE_NAV, 2)} per share, with ${formatNumber(ARBITRAGE_SHARES)} shares outstanding at the start. In each round, arbitrage closes ${formatPercent(ARBITRAGE_PULL, 0)} of the part of the gap that still pays. It does not describe any real fund.`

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
  `An illustration, not a tax calculation. It assumes a fund of US stocks with a constant balance and dividend, ${formatPercent(US_DIVIDEND_WITHHOLDING, 0)} withholding when the US fund pays you and ${formatPercent(IRISH_FUND_WITHHOLDING, 0)} inside the Irish one. The estate tax is estimated with the rate schedule minus the credit, with no deductions or treaties. Rules in force as of ${factsDate()}, with the sources cited in the text.`

/** Caption of the fund finder, with the day its figures were read. */
export const finderNote = () =>
  `Fees, launch dates and dividend policy as given on the page each row cites, consulted on ${factsDate()}: issuer pages (with data from December 3 and 4, 2026), justETF and Stock Analysis. The “to be confirmed” mark flags aggregator data that was not checked against the issuer. It is a reference table: it does not rank the funds in order of preference or recommend any of them.`
