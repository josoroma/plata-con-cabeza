import {
  CONTRARIAN_RETURNS,
  COSTA_RICA_RATES,
  EXCHANGE_LEVELS,
  PAIRS_MODEL,
  PATIENCE_MARKS,
  REVERSION_MODEL,
} from '@/app/(es)/reversion-y-pares/constants'
import type {
  CarryValues,
  Claim,
  ClaimOption,
  DrillScore,
  FactorFund,
  PairsRegime,
  PairsValues,
  PatienceValues,
  ReversionRegime,
  ReversionValues,
  RuleRun,
  Verdict,
} from '@/app/(es)/reversion-y-pares/types'
import {
  breakEvenCost,
  carryBreakEven,
  carryOutcome,
  distances,
  flatBar,
  isZero,
  pairPrices,
  pairReturns,
  pairSignal,
  resultTone,
  reversionPrices,
  rollingBands,
  roundedLoss,
  runThresholdRule,
  shortfallChance,
  simpleReturns,
  tradeMarkers,
} from '@/app/(es)/reversion-y-pares/utils'
import {
  CLAIMS,
  FACTOR_FUNDS,
  NOT_SHOWN,
  VERDICT_OPTIONS,
} from '@/app/en/reversion-y-pares/constants'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format-en/utils'
import type { Marker, Scenario } from '@/lib/market/types'

// The English text of the lesson. Price series, trading rules and the carry
// and premium maths come from the Spanish route's utils, so both editions
// draw the same charts and print the same numbers.

/* ── shared helpers ── */

const tradeCount = (count: number) =>
  count === 1 ? '1 trade' : `${formatNumber(count)} trades`

const reversionStats = (gross: RuleRun, net: RuleRun): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Trades',
    value: formatNumber(net.trades.length),
  },
  {
    id: 'bruto',
    label: 'Before costs',
    value: formatSignedPercent(gross.finalReturn),
    tone: resultTone(gross.finalReturn),
  },
  {
    id: 'neto',
    label: 'After costs',
    value: formatSignedPercent(net.finalReturn),
    tone: resultTone(net.finalReturn),
  },
  {
    id: 'caida',
    label: 'Worst account drawdown',
    value: formatSignedPercent(net.maxDrawdown),
    tone: net.maxDrawdown < -0.1 ? 'bad' : 'default',
  },
]

const reversionReading = (
  gross: RuleRun,
  net: RuleRun,
  cost: number,
  regime: ReversionRegime,
) => {
  const trades = tradeCount(net.trades.length)
  if (regime === 'tendencia')
    return `From session ${formatNumber(REVERSION_MODEL.breakAt)} on, the series stops returning to its mean and the rule keeps betting against the move. It ended at ${formatSignedPercent(net.finalReturn)} after costs, with an account drawdown of up to ${formatPercent(Math.abs(net.maxDrawdown))}. Nothing in the rule tells you that the mean has stopped pulling the price back.`
  if (net.trades.length === 0)
    return 'With that entry threshold, the price never moved far enough from its mean and the rule did not trade. Lower the entry to see trades.'
  const breakEven = breakEvenCost(gross)
  if (breakEven === null)
    return `The rule made ${trades} and lost ${formatPercent(Math.abs(gross.finalReturn))} even before costs.`
  if (net.finalReturn > 0)
    return `The rule made ${trades}: it gained ${formatPercent(gross.finalReturn)} before costs and ${formatPercent(net.finalReturn)} after. A cost of ${formatPercent(breakEven, 2)} per round-trip trade would leave it at zero, because each trade gains little and the cost is charged on all of them.`
  return `Before costs, the rule gained ${formatPercent(gross.finalReturn)}, but at ${formatPercent(cost, 2)} per round-trip trade the costs took all of it: it ended at ${formatSignedPercent(net.finalReturn)}. The cost that leaves it at zero is ${formatPercent(breakEven, 2)}.`
}

/** Scenario, stats and reading of the reversion lab for the current settings. */
export const reversionView = (
  values: ReversionValues,
  regime: ReversionRegime,
) => {
  const { window, breakAt, sessions } = REVERSION_MODEL
  const prices = reversionPrices(regime)
  const bands = rollingBands(prices, window)
  const signal = distances(prices, bands)
  const returns = simpleReturns(prices)
  const rule = { entry: values.entry, exit: values.exit, cost: values.cost }
  const gross = runThresholdRule(signal, returns, { ...rule, cost: 0 })
  const net = runThresholdRule(signal, returns, rule)
  const breakMarkers: Marker[] =
    regime === 'tendencia'
      ? [{ at: breakAt, side: 'over', tone: 'neutral', text: 'Change' }]
      : []

  const scenario: Scenario = {
    bars: prices.map((price) => flatBar(price)),
    lines: [
      {
        label: `${formatNumber(window)}-session mean`,
        tone: 'neutral',
        values: bands.map((band) => band?.mean ?? null),
      },
      {
        label: 'Short-sale band',
        tone: 'bear',
        dashed: true,
        values: bands.map((band) =>
          band ? band.mean + values.entry * band.spread : null,
        ),
      },
      {
        label: 'Buy band',
        tone: 'bull',
        dashed: true,
        values: bands.map((band) =>
          band ? band.mean - values.entry * band.spread : null,
        ),
      },
    ],
    markers: [...tradeMarkers(net.trades), ...breakMarkers],
    panes: [
      {
        kind: 'lines',
        title: 'The rule’s account',
        lines: [
          {
            label: 'Account after costs (100 at the start)',
            tone: 'alt',
            values: net.equity,
          },
        ],
        levels: [{ price: 100, label: 'Start' }],
      },
    ],
  }

  return {
    scenario,
    stats: reversionStats(gross, net),
    reading: reversionReading(gross, net, values.cost, regime),
    label: `Sample price over ${formatNumber(sessions)} sessions, with its ${formatNumber(window)}-session mean and the entry bands. Below, the rule’s account after costs.`,
  }
}

export const reversionCaption = () => {
  const { sessions, breakAt, window } = REVERSION_MODEL
  return `Sample data: a synthetic series of ${formatNumber(sessions)} sessions that returns to the same level; in the other scenario, it drifts down from session ${formatNumber(breakAt)} on. The rule measures the mean and the standard deviation of the last ${formatNumber(window)} sessions, reads the signal at the close and trades at the next close. Half the cost is charged on opening and half on closing.`
}

/** Average daily return of the contrarian rule in 1995, 2000 and 2007, as printed. */
export const reversionFacts = () => {
  const [first, middle, last] = CONTRARIAN_RETURNS.map((datum) =>
    formatPercent(Number(datum.rendimiento), 2),
  )
  return { first, middle, last }
}

/* ── pairs simulator ── */

const pairLevels = (entry: number, exit: number) => [
  { price: entry, label: 'Entry' },
  { price: -entry, label: 'Entry' },
  ...(isZero(exit)
    ? [{ price: 0, label: 'Exit' }]
    : [
        { price: exit, label: 'Exit' },
        { price: -exit, label: 'Exit' },
      ]),
]

const pairsStats = (run: RuleRun): StatItem[] => {
  const last = run.trades.at(-1)
  const isOpen = last?.closeAt === null
  return [
    {
      id: 'operaciones',
      label: 'Trades',
      value: formatNumber(run.trades.length),
    },
    {
      id: 'resultado',
      label: 'Result after costs',
      value: formatSignedPercent(run.finalReturn),
      tone: resultTone(run.finalReturn),
    },
    {
      id: 'peor',
      label: 'Worst open loss',
      value: formatSignedPercent(roundedLoss(run.worstOpen)),
      tone: run.worstOpen < -0.1 ? 'bad' : 'default',
    },
    {
      id: 'final',
      label: 'At the end',
      value: isOpen ? 'Open position' : 'No position',
      tone: isOpen && last.result < 0 ? 'bad' : 'default',
    },
  ]
}

const pairsReading = (run: RuleRun, regime: PairsRegime) => {
  const trades = tradeCount(run.trades.length)
  const isOpen = run.trades.at(-1)?.closeAt === null
  if (run.trades.length === 0)
    return 'The gap never crossed the entry threshold and the rule did not trade. Lower the entry to see trades.'
  if (regime === 'rota')
    return `From session ${formatNumber(PAIRS_MODEL.breakAt)} on, the gap stops coming back. The rule ended at ${formatSignedPercent(run.finalReturn)} after costs, with an open loss of up to ${formatPercent(Math.abs(run.worstOpen))}${isOpen ? ', and the last position is still open, waiting for a reunion that never comes' : ''}. Without a stop, nothing in the rule tells you that the relationship no longer exists.`
  return `The rule opened ${trades} and ended at ${formatSignedPercent(run.finalReturn)} after costs. The worst loss on an open position was ${formatPercent(Math.abs(roundedLoss(run.worstOpen)))}${isOpen ? ', and the last position is still open' : ': every time the pair drifted apart, it came back together'}.`
}

/** Scenario, stats and reading of the pairs simulator for the current settings. */
export const pairsView = (values: PairsValues, regime: PairsRegime) => {
  const { formation, breakAt, cost, sessions } = PAIRS_MODEL
  const prices = pairPrices(regime)
  const signal = pairSignal(prices.gap, formation)
  const run = runThresholdRule(signal, pairReturns(prices), {
    entry: values.entry,
    exit: values.exit,
    cost,
  })
  const marks: Marker[] = [
    { at: formation - 1, side: 'under', tone: 'neutral', text: 'Starts' },
    ...(regime === 'rota'
      ? [
          {
            at: breakAt,
            side: 'over' as const,
            tone: 'neutral' as const,
            text: 'Breaks',
          },
        ]
      : []),
  ]

  const scenario: Scenario = {
    bars: prices.a.map((price) => flatBar(price)),
    lines: [
      { label: 'Stock A', tone: 'primary', values: prices.a, width: 2 },
      { label: 'Stock B', tone: 'alt', values: prices.b, width: 2 },
    ],
    markers: [...tradeMarkers(run.trades), ...marks],
    panes: [
      {
        kind: 'lines',
        title: 'Gap in the pair',
        lines: [
          {
            label: 'Gap between A and B, in standard deviations',
            tone: 'neutral',
            values: signal,
          },
        ],
        levels: pairLevels(values.entry, values.exit),
      },
    ],
  }

  return {
    scenario,
    stats: pairsStats(run),
    reading: pairsReading(run, regime),
    label: `Sample prices of stocks A and B over ${formatNumber(sessions)} sessions. Below, the gap between them in standard deviations, with the entry and exit thresholds.`,
  }
}

export const pairsCaption = () => {
  const { formation, cost } = PAIRS_MODEL
  return `Sample data: two synthetic stocks that share the market’s move, plus a gap between them that tends to return to zero. The first ${formatNumber(formation)} sessions are used to measure the average and the standard deviation of that gap. The rule reads the signal at the close, trades at the next close with equal amounts in both stocks and pays ${formatPercent(cost, 1)} per round-trip trade (assumption).`
}

/* ── carry lab ── */

export const carryStats = (values: CarryValues): StatItem[] => {
  const outcome = carryOutcome(values)
  return [
    {
      id: 'colones',
      label: 'Savings in colones',
      value: formatColones(outcome.colones),
      hint: 'after withholding',
    },
    {
      id: 'dolares',
      label: 'Savings in dollars, in colones',
      value: formatColones(outcome.dollars),
      hint: `with the dollar ${formatSignedPercent(values.exchange)}`,
    },
    {
      id: 'diferencia',
      label: 'Colones minus dollars',
      value: formatColones(outcome.difference),
      tone: 'accent',
    },
    {
      id: 'empate',
      label: 'Dollar rise that breaks even',
      value: formatSignedPercent(outcome.breakEven, 2),
    },
  ]
}

export const carryReading = (values: CarryValues) => {
  const outcome = carryOutcome(values)
  const level = formatPercent(Math.abs(outcome.breakEven), 2)
  const tie =
    outcome.breakEven >= 0
      ? `They break even if the dollar rises ${level} over the year.`
      : `They break even if the dollar falls ${level} over the year.`
  if (Math.abs(outcome.difference) < 1)
    return `With that change, the two savings end up practically the same. ${tie}`
  const winner =
    outcome.difference > 0 ? 'saving in colones' : 'saving in dollars'
  const move = isZero(values.exchange)
    ? 'If the exchange rate ends where it started'
    : `If the dollar ${values.exchange > 0 ? 'rises' : 'falls'} ${formatPercent(Math.abs(values.exchange))}`
  return `${move}, ${winner} leaves ${formatColones(Math.abs(outcome.difference))} more at the end of the year. ${tie} An exchange-rate move larger than that decides the result more than the rates do.`
}

export const carryAssumptions = () =>
  `Starting rates: September 2026 averages for deposits of 360 to 539 days. Starting withholding: ${formatPercent(COSTA_RICA_RATES.withholding, 0)}, the rate in force on December 6, 2026. The change in the dollar is an assumption, not a forecast.`

const signedPoints = (value: number) =>
  `${value > 0 ? '+' : ''}${formatNumber(value, 2)}`

const colonesPrice = (value: number) => `₡${formatPrice(value)}`

/** Costa Rican rates and exchange-rate moves quoted in the carry and calendar sections. */
export const costaRicaFacts = () => {
  const rates = COSTA_RICA_RATES
  const levels = EXCHANGE_LEVELS
  return {
    tpm: formatPercent(rates.tpm, 2),
    tpmSince: formatDate(rates.tpmSince),
    fedLow: formatPercent(rates.fedLow, 2),
    fedHigh: formatPercent(rates.fedHigh, 0),
    fedSince: formatDate(rates.fedSince),
    colonesDeposit: formatPercent(rates.colonesDeposit),
    dollarsDeposit: formatPercent(rates.dollarsDeposit),
    colonesLoan: formatPercent(rates.colonesLoan, 2),
    dollarsLoan: formatPercent(rates.dollarsLoan, 2),
    withholding: formatPercent(rates.withholding, 0),
    breakEven: formatPercent(
      carryBreakEven(
        rates.colonesDeposit,
        rates.dollarsDeposit,
        rates.withholding,
      ),
      2,
    ),
    premiumLatest: signedPoints(rates.premiumLatest),
    premiumEarly: signedPoints(rates.premiumEarly),
    peak: colonesPrice(levels.peak),
    peakDate: formatDate(levels.peakDate),
    rise2022: formatPercent(levels.peak / levels.end2021 - 1),
    low: colonesPrice(levels.low),
    lowDate: formatDate(levels.lowDate),
    high2026: colonesPrice(levels.high2026),
    low2026: colonesPrice(levels.low2026),
    range2026To: formatDate(levels.range2026To),
    swing2026: formatPercent(1 - levels.low2026 / levels.high2026, 0),
    low2023To2025: colonesPrice(levels.low2023To2025),
    counterBuy: colonesPrice(levels.counterBuy),
    counterSell: `₡${formatNumber(levels.counterSell)}`,
    counterDate: formatDate(levels.counterDate),
    counterSpread: formatPercent(1 - levels.counterBuy / levels.counterSell),
  }
}

/* ── premiums ── */

export const patienceStats = ({
  premium,
  volatility,
}: PatienceValues): StatItem[] =>
  PATIENCE_MARKS.map((years) => ({
    id: `anios-${years}`,
    label: years === 1 ? 'At 1 year' : `At ${formatNumber(years)} years`,
    value: formatPercent(shortfallChance(premium, volatility, years)),
  }))

export const patienceReading = ({ premium, volatility }: PatienceValues) => {
  if (isZero(premium))
    return `With no premium, the probability stays at ${formatPercent(0.5, 0)} at every horizon: time does not help when there is nothing to collect.`
  return `With an assumed premium of ${formatPercent(premium)} a year and a volatility of ${formatPercent(volatility, 0)}, the cumulative premium over 10 years ends up negative with a probability of ${formatPercent(shortfallChance(premium, volatility, 10))}, and over 20 years, with a probability of ${formatPercent(shortfallChance(premium, volatility, 20))}. A bad decade fits inside a premium that does exist.`
}

const cellsBy = (read: (fund: FactorFund) => string) =>
  Object.fromEntries(FACTOR_FUNDS.map((fund) => [fund.id, read(fund)]))

export const factorFundRows = (): CompareRow[] => [
  { id: 'factor', label: 'Factor', cells: cellsBy((fund) => fund.factor) },
  {
    id: 'gasto',
    label: 'Expense ratio',
    cells: cellsBy((fund) => formatPercent(fund.expense, 2)),
  },
  {
    id: 'activos',
    label: 'Net assets',
    cells: cellsBy((fund) =>
      fund.assets === null
        ? NOT_SHOWN
        : `${formatDollars(fund.assets)} million`,
    ),
  },
  {
    id: 'inicio',
    label: 'Inception',
    cells: cellsBy((fund) =>
      fund.inception === null ? NOT_SHOWN : formatDate(fund.inception),
    ),
  },
  {
    id: 'acciones',
    label: 'Holdings',
    cells: cellsBy((fund) =>
      fund.holdings === null ? NOT_SHOWN : formatNumber(fund.holdings),
    ),
  },
  {
    id: 'rendimiento',
    label: 'Return in 2026',
    cells: cellsBy(
      (fund) =>
        `${formatSignedPercent(fund.yearReturn, 2)} through ${formatDate(fund.returnDate)}`,
    ),
  },
]

const fundReturn = (id: string) => {
  const fund = FACTOR_FUNDS.find((item) => item.id === id)
  return fund ? formatPercent(fund.yearReturn, 2) : ''
}

/** 2026 returns of the value and momentum funds, quoted in the premiums section. */
export const premiumFacts = () => ({
  value: fundReturn('vlue'),
  momentum: fundReturn('mtum'),
})

/* ── claim drill ── */

export const claimRound = (turn: number): Claim =>
  CLAIMS[(turn - 1) % CLAIMS.length]

const verdictName = (id: Verdict) =>
  VERDICT_OPTIONS.find((option) => option.id === id)?.name ?? ''

export const claimOptions = (
  round: Claim,
  picked: Verdict | null,
  onPick: (id: Verdict) => void,
): ClaimOption[] =>
  VERDICT_OPTIONS.map((option) => ({
    ...option,
    state:
      picked === null
        ? 'idle'
        : option.id === round.verdict
          ? 'correct'
          : option.id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(option.id),
  }))

export const claimStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Claim',
    value: `${formatNumber(((turn - 1) % CLAIMS.length) + 1)} of ${formatNumber(CLAIMS.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${formatNumber(score.right)} of ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const claimFeedback = (round: Claim, picked: Verdict | null) => {
  if (picked === null) return ''
  return picked === round.verdict
    ? `Correct. ${round.reason}`
    : `It is “${verdictName(round.verdict)}”. ${round.reason}`
}
