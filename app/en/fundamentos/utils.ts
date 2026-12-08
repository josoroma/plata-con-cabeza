import {
  AVERAGE_RATES_COLONES,
  BEHAVIOUR_GAP,
  CATCH_UP_RATE_MAX,
  COOPESERVIDORES,
  COUNTER_RATES,
  CURRENCY_EXAMPLE,
  DEPOSIT_RATES_12M,
  DESYFIN,
  EMERGENCY_CHART_MAX_MONTHS,
  EMERGENCY_CHART_MIN_MONTHS,
  EROSION_EXAMPLE,
  FCL_CONTRIBUTION,
  FCL_YEARS,
  FGD_ENTITIES,
  FGD_LIMIT,
  FGD_START_YEAR,
  HOLDING_WINDOWS,
  INFLATION_BAND,
  INFLATION_TARGET,
  MONEX_2018,
  MONEX_END_2021,
  MONEX_END_2022,
  MONEX_END_2023,
  MONEX_LOW,
  MONEX_PEAK,
  MONEX_SERIES_START,
  MONEX_START_2026,
  MONEY_MARKET_DAYS,
  NET_DEPOSIT_RATES,
  NET_RATES_PERIOD,
  RATES_PERIOD,
  RISK_LADDER,
  ROP,
  ROP_PROJECTION,
  TRADER_LOSSES,
  WEALTH_IN_DEPOSITS,
} from '@/app/(es)/fundamentos/constants'
import type {
  ActivityCase,
  ActivityChoice,
  ActivityKind,
  CurrencyInput,
  CurrencyOutcome,
  EmergencyInput,
  EmergencyPlan,
  EmergencyPoint,
  ErosionInput,
  ErosionPoint,
  GrowthInput,
  GrowthPoint,
  HorizonRange,
  HorizonView,
  InflationPeriodId,
  LabView,
  WaitingInput,
  WaitingPlan,
} from '@/app/(es)/fundamentos/types'
import {
  assetRecord,
  colonesBack,
  emergencyPlan,
  erosionPath,
  horizonRange,
  lastOf,
  monexFall,
  projectionPath,
  waitingPlan,
} from '@/app/(es)/fundamentos/utils'
import {
  ACTIVITY_CASES,
  ACTIVITY_OPTIONS,
  DOLLAR_ENTRIES,
  INFLATION_READINGS,
} from '@/app/en/fundamentos/constants'
import { signFill } from '@/lib/charts/utils'
import type { StatItem, StatTone } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  ANNUAL_RETURNS,
  ASSETS_EN,
  RETURNS_LAST_YEAR,
} from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import { realRate } from '@/lib/finance/utils'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
  formatYear,
  formatYears,
} from '@/lib/format-en/utils'
import { formatPublished } from '@/lib/sources/utils'

// The English text of the lesson. The maths behind every lab (paths, plans,
// records, ranges) comes from the Spanish route's utils, so both editions
// draw the same charts and quote the same figures.

/* ── shared helpers ── */

/** Differences smaller than this are shown as "no change". */
const TOLERANCE = 0.0005

const signTone = (value: number): StatTone =>
  value > TOLERANCE ? 'good' : value < -TOLERANCE ? 'bad' : 'default'

const monthsText = (months: number) =>
  months === 1 ? '1 month' : `${formatNumber(months)} months`

/** "a, b and c" */
const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} and ${lastOf(items)}`

/** A count of months written out: "9 months", "2 years and 6 months". */
export const durationText = (months: number) => {
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years === 0) return monthsText(rest)
  return rest === 0
    ? formatYears(years)
    : `${formatYears(years)} and ${monthsText(rest)}`
}

/** An exchange rate with its two decimals: "₡696.76". */
export const formatRate = (rate: number) => `₡${formatPrice(rate)}`

/* ── purchasing power ── */

const erosionReading = (input: ErosionInput, last: ErosionPoint) => {
  const change = last.buys / input.amount - 1
  const balance =
    input.interest > 0
      ? `grows to ${formatColones(last.balance)}`
      : 'stays the same'
  const interest =
    input.interest > 0
      ? `The account pays ${formatPercent(input.interest)} a year`
      : 'The account pays no interest'
  const prices =
    input.inflation > TOLERANCE
      ? `prices rise ${formatPercent(input.inflation)} a year`
      : input.inflation < -TOLERANCE
        ? `prices fall ${formatPercent(-input.inflation)} a year`
        : 'prices do not change'
  const verdict =
    change < -TOLERANCE
      ? `purchasing power falls ${formatPercent(-change)}`
      : change > TOLERANCE
        ? `purchasing power rises ${formatPercent(change)}`
        : 'purchasing power is unchanged'

  return `In ${formatYears(input.years)}, your ${formatColones(input.amount)} ${balance} and buys what ${formatColones(last.buys)} buys today. ${interest} and ${prices}: ${verdict}.`
}

export const erosionView = (input: ErosionInput): LabView => {
  const data = erosionPath(input)
  const last = lastOf(data)
  const change = last.buys / input.amount - 1

  return {
    data,
    stats: [
      {
        id: 'saldo',
        label: 'Final balance',
        value: formatColones(last.balance),
      },
      {
        id: 'compra',
        label: 'In today’s money',
        value: formatColones(last.buys),
        tone: signTone(change),
      },
      {
        id: 'cambio',
        label: 'Purchasing power',
        value: formatSignedPercent(change),
        tone: signTone(change),
      },
      {
        id: 'real',
        label: 'Real return',
        value: formatSignedPercent(realRate(input.interest, input.inflation)),
        hint: 'Per year',
      },
    ],
    reading: erosionReading(input, last),
  }
}

const readingRate = (id: InflationPeriodId) =>
  INFLATION_READINGS.find((reading) => reading.id === id)?.rate ?? 0

/** Figures quoted in the inflation section, formatted. */
export const inflationFacts = () => {
  const latest = readingRate('oct-2026')
  const example = lastOf(
    erosionPath({
      amount: EROSION_EXAMPLE.amount,
      years: EROSION_EXAMPLE.years,
      inflation: INFLATION_TARGET,
      interest: 0,
    }),
  )

  return {
    target: formatPercent(INFLATION_TARGET, 0),
    targetLow: formatPercent(INFLATION_TARGET - INFLATION_BAND, 0),
    targetHigh: formatPercent(INFLATION_TARGET + INFLATION_BAND, 0),
    dic2022: formatPercent(readingRate('dic-2022'), 2),
    lost2022: formatPercent(1 - 1 / (1 + readingRate('dic-2022'))),
    dic2023: formatPercent(readingRate('dic-2023'), 2),
    dic2024: formatPercent(readingRate('dic-2024'), 2),
    dic2025: formatPercent(readingRate('dic-2025'), 2),
    oct2026: formatPercent(latest, 2),
    exampleAmount: formatColones(EROSION_EXAMPLE.amount),
    exampleYears: formatYears(EROSION_EXAMPLE.years),
    exampleBuys: formatColones(example.buys),
    exampleLoss: formatPercent(1 - example.buys / EROSION_EXAMPLE.amount),
    ratesPeriod: formatPublished(RATES_PERIOD, 'en'),
    deposit12m: formatPercent(DEPOSIT_RATES_12M.colones),
    realNow: formatPercent(realRate(DEPOSIT_RATES_12M.colones, latest)),
    realAtTarget: formatPercent(
      realRate(DEPOSIT_RATES_12M.colones, INFLATION_TARGET),
    ),
    peak: formatRate(MONEX_PEAK.rate),
    peakDate: formatDate(MONEX_PEAK.date),
    low: formatRate(MONEX_LOW.rate),
    lowDate: formatDate(MONEX_LOW.date),
    dollarLoss: formatPercent(monexFall()),
  }
}

/* ── emergency fund ── */

/** The fund month by month until it reaches the target, where it stays. */
export const emergencyPath = (input: EmergencyInput): EmergencyPoint[] => {
  const { target, monthsToFill } = emergencyPlan(input)
  const span = Math.min(
    EMERGENCY_CHART_MAX_MONTHS,
    Math.max(EMERGENCY_CHART_MIN_MONTHS, monthsToFill ?? 0),
  )
  const ceiling = Math.max(target, input.saved)

  return Array.from({ length: span + 1 }, (_, month) => ({
    month: `Month ${formatNumber(month)}`,
    balance: Math.min(input.saved + input.monthly * month, ceiling),
    target,
  }))
}

const emergencyReading = (input: EmergencyInput, plan: EmergencyPlan) => {
  const cover = `${formatNumber(plan.covered, 1)} months`
  const goal = `${monthsText(input.months)} of expenses`

  if (plan.monthsToFill === 0)
    return `The fund is complete: ${formatColones(input.saved)} covers ${cover} of expenses and the target was ${monthsText(input.months)}. Whatever you keep setting aside can go to longer-term goals.`
  if (plan.monthsToFill === null)
    return `To cover ${goal} you need ${formatColones(plan.target)}, and you are ${formatColones(plan.gap)} short. If you set nothing aside each month, the fund stays where it is.`
  return `To cover ${goal} you need ${formatColones(plan.target)}. You have ${formatColones(input.saved)}, which is enough for ${cover}. Setting aside ${formatColones(input.monthly)} a month, you complete the fund in ${durationText(plan.monthsToFill)}.`
}

const fillStat = ({ monthsToFill }: EmergencyPlan): StatItem => {
  if (monthsToFill === 0)
    return {
      id: 'plazo',
      label: 'Complete in',
      value: 'Done',
      tone: 'good',
    }
  if (monthsToFill === null)
    return {
      id: 'plazo',
      label: 'Complete in',
      value: 'No date',
      hint: 'Nothing set aside each month',
    }
  return {
    id: 'plazo',
    label: 'Complete in',
    value: monthsText(monthsToFill),
    hint: monthsToFill > 12 ? durationText(monthsToFill) : undefined,
  }
}

export const emergencyView = (input: EmergencyInput): LabView => {
  const plan = emergencyPlan(input)

  return {
    data: emergencyPath(input),
    stats: [
      {
        id: 'meta',
        label: 'Fund target',
        value: formatColones(plan.target),
        hint: `${monthsText(input.months)} of expenses`,
      },
      {
        id: 'falta',
        label: 'Still missing',
        value: formatColones(plan.gap),
        tone: plan.gap > 0 ? 'bad' : 'good',
      },
      {
        id: 'cubre',
        label: 'Covers today',
        value: `${formatNumber(plan.covered, 1)} months`,
        hint: 'Of expenses',
      },
      fillStat(plan),
    ],
    reading: emergencyReading(input, plan),
  }
}

/** Figures quoted in the order-of-operations section, formatted. */
export const orderFacts = () => ({
  ratesPeriod: formatPublished(RATES_PERIOD, 'en'),
  lending: formatPercent(AVERAGE_RATES_COLONES.lending, 2),
  deposit: formatPercent(AVERAGE_RATES_COLONES.deposit, 2),
  moneyMarketDays: formatNumber(MONEY_MARKET_DAYS),
  rop: formatPercent(ROP.contribution, 2),
  ropWorker: formatPercent(ROP.worker, 0),
  ropEmployer: formatPercent(ROP.employer, 2),
  fcl: formatPercent(FCL_CONTRIBUTION),
  fclYears: formatNumber(FCL_YEARS),
})

/* ── compound growth ── */

const growthReading = (input: GrowthInput, last: GrowthPoint) => {
  if (last.contributed === 0)
    return 'With no initial amount and no contributions there is nothing to project. Raise either of the two controls.'

  const gains = last.balance - last.contributed
  const start = `In ${formatYears(input.years)} you contribute ${formatColones(last.contributed)} and the projected balance reaches ${formatColones(last.balance)}`
  const today = `With ${formatPercent(input.inflation)} inflation a year, that balance buys what ${formatColones(last.real)} buys today.`

  if (gains / last.balance < TOLERANCE)
    return `${start}: with no return, the balance is what you put in. ${today}`
  return `${start}, and ${formatPercent(gains / last.balance, 0)} of that balance is accumulated returns. ${today} The projection assumes ${formatPercent(input.rate)} every year, with no variation; no real investment returns that evenly.`
}

export const growthView = (input: GrowthInput): LabView => {
  const data = projectionPath(input)
  const last = lastOf(data)
  const gains = last.balance - last.contributed

  return {
    data,
    stats: [
      {
        id: 'saldo',
        label: 'Projected balance',
        value: formatColones(last.balance),
      },
      {
        id: 'aportado',
        label: 'You contributed',
        value: formatColones(last.contributed),
      },
      {
        id: 'rendimientos',
        label: 'Returns',
        value: formatColones(gains),
        hint:
          last.balance > 0
            ? `${formatPercent(gains / last.balance, 0)} of the balance`
            : undefined,
        tone: signTone(gains),
      },
      {
        id: 'real',
        label: 'In today’s money',
        value: formatColones(last.real),
        hint: `Real return: ${formatSignedPercent(realRate(input.rate, input.inflation))}`,
        tone: 'accent',
      },
    ],
    reading: growthReading(input, last),
  }
}

/** Figures quoted in the compound-growth section, formatted. */
export const compoundFacts = () => ({
  age: formatNumber(ROP_PROJECTION.age),
  retires: formatYear(ROP_PROJECTION.retires),
  worker: formatPercent(ROP_PROJECTION.worker, 0),
  employer: formatPercent(ROP_PROJECTION.employer, 0),
  returns: formatPercent(ROP_PROJECTION.returns, 0),
  assumedRate: formatPercent(ROP_PROJECTION.assumedRate, 0),
  ropReturn: formatPercent(ROP.tenYearReturn, 2),
  ropAsOf: formatDate(ROP.returnAsOf),
})

/* ── the cost of waiting ── */

const waitingReading = (input: WaitingInput, plan: WaitingPlan) => {
  const clamp =
    plan.wait < input.delay
      ? `The goal is ${formatYears(input.years)} away, so the wait was cut to ${formatYears(plan.wait)}. `
      : ''
  const rate =
    plan.catchUpRate === null
      ? `a return of more than ${formatPercent(CATCH_UP_RATE_MAX, 0)} a year`
      : `${formatPercent(plan.catchUpRate)} a year instead of ${formatPercent(input.rate)}`

  return `${clamp}Whoever waits ${formatYears(plan.wait)} contributes ${formatColones(plan.earlyContributed - plan.lateContributed)} less and ends up with ${formatColones(plan.early - plan.late)} less. To reach the same balance they would have to contribute ${formatColones(plan.catchUpMonthly)} a month instead of ${formatColones(input.monthly)}, or get ${rate}.`
}

export const waitingView = (input: WaitingInput): LabView => {
  const plan = waitingPlan(input)

  return {
    data: plan.data,
    stats: [
      {
        id: 'hoy',
        label: 'If you start today',
        value: formatColones(plan.early),
        hint: `You put in ${formatColones(plan.earlyContributed)}`,
      },
      {
        id: 'tarde',
        label: `If you wait ${formatYears(plan.wait)}`,
        value: formatColones(plan.late),
        hint: `You put in ${formatColones(plan.lateContributed)}`,
        tone: 'bad',
      },
      {
        id: 'aporte',
        label: 'Contribution to catch up',
        value: formatColones(plan.catchUpMonthly),
        hint: 'A month, at the same rate',
      },
      {
        id: 'tasa',
        label: 'Rate to catch up',
        value:
          plan.catchUpRate === null
            ? `More than ${formatPercent(CATCH_UP_RATE_MAX, 0)}`
            : formatPercent(plan.catchUpRate),
        hint: 'A year, with the same contribution',
      },
    ],
    reading: waitingReading(input, plan),
  }
}

/* ── risk and return ── */

const assetLabel = (key: AssetKey) =>
  ASSETS_EN.find((asset) => asset.key === key)?.label ?? key

/** "1990 to 2025", from the bundled table. */
export const returnsPeriod = () =>
  `${formatYear(ANNUAL_RETURNS[0].year)} to ${formatYear(RETURNS_LAST_YEAR)}`

export const riskReturnRows = (): CompareRow[] =>
  RISK_LADDER.map((key) => {
    const record = assetRecord(key)
    return {
      id: key,
      label: assetLabel(key),
      cells: {
        nominal: formatPercent(record.nominal),
        real: formatPercent(record.real),
        volatility: formatPercent(record.volatility),
        worst: `${formatPercent(record.worst)} (${formatYear(record.worstYear)})`,
        losing: `${formatNumber(record.losingYears)} of ${formatNumber(ANNUAL_RETURNS.length)}`,
      },
    }
  })

/** Figures quoted in the risk section, formatted. */
export const riskFacts = () => {
  const bills = assetRecord('tbill')
  const stocks = assetRecord('sp500')
  const emerging = assetRecord('em')

  return {
    period: returnsPeriod(),
    years: formatNumber(ANNUAL_RETURNS.length),
    billsNominal: formatPercent(bills.nominal),
    stocksNominal: formatPercent(stocks.nominal),
    stocksLosing: formatNumber(stocks.losingYears),
    stocksWorst: formatPercent(-stocks.worst),
    stocksWorstYear: formatYear(stocks.worstYear),
    stocksVolatility: formatPercent(stocks.volatility),
    emergingNominal: formatPercent(emerging.nominal),
    emergingVolatility: formatPercent(emerging.volatility),
    fgdLimit: formatColones(FGD_LIMIT),
    fgdSince: formatYear(FGD_START_YEAR),
    fgdEntities: formatNumber(FGD_ENTITIES.count),
    fgdEntitiesAsOf: formatDate(FGD_ENTITIES.asOf),
    coopIntervened: formatDate(COOPESERVIDORES.intervened),
    coopRefunds: formatDate(COOPESERVIDORES.refunds),
    coopCovered: formatPercent(COOPESERVIDORES.coveredShare, 0),
    coopExcessDepositors: formatNumber(COOPESERVIDORES.excessDepositors),
    coopExcessRecovered: formatPercent(COOPESERVIDORES.excessRecovered, 2),
    coopUnrecovered: `${formatColones(COOPESERVIDORES.unrecoveredMillions)} million`,
    desyfinIntervened: formatDate(DESYFIN.intervened),
    desyfinPaid: formatDate(DESYFIN.coveredPaid),
    desyfinCovered: formatNumber(DESYFIN.coveredDepositors),
    desyfinExcessDepositors: formatNumber(DESYFIN.excessDepositors),
    desyfinFirstPayment: formatPercent(DESYFIN.excessFirstPayment, 2),
    netPeriod: formatPublished(NET_RATES_PERIOD, 'en'),
    netCooperatives: formatPercent(NET_DEPOSIT_RATES.cooperatives, 2),
    netBanks: formatPercent(NET_DEPOSIT_RATES.banks, 2),
  }
}

/* ── horizon ── */

/** "2008" or "1999 to 2018". */
const periodText = ({ window, worstStart }: HorizonRange) =>
  window === 1
    ? formatYear(worstStart)
    : `${formatYear(worstStart)} to ${formatYear(worstStart + window - 1)}`

const lossCount = (losing: number, total: number, unit: string) => {
  const of = `of the ${formatNumber(total)} ${unit}`
  if (losing === 0) return `none ${of} ended in a loss`
  return losing === 1
    ? `one ${of} ended in a loss`
    : `${formatNumber(losing)} ${of} ended in a loss`
}

const horizonReading = (key: AssetKey, ranges: HorizonRange[]) => {
  const [year] = ranges
  const longest = lastOf(ranges)

  return `${assetLabel(key)}: from ${returnsPeriod()}, ${lossCount(year.losing, year.periods, 'calendar years')}; the worst was ${periodText(year)}, with ${formatPercent(year.worst)}. Over ${formatNumber(longest.window)}-year periods, ${lossCount(longest.losing, longest.periods, 'periods')}, and the worst returned ${formatPercent(longest.worst)} a year (${periodText(longest)}). There are few periods and they overlap: the next one may turn out worse than the worst on this chart.`
}

export const horizonView = (key: AssetKey): HorizonView => {
  const ranges = HOLDING_WINDOWS.map((window) => horizonRange(key, window))

  return {
    data: ranges.map((range) => ({
      window: formatYears(range.window),
      worst: range.worst,
      best: range.best,
    })),
    stats: ranges.map((range) => ({
      id: `peor-${range.window}`,
      label:
        range.window === 1
          ? 'Worst year'
          : `Worst ${formatNumber(range.window)}-year period`,
      value: formatPercent(range.worst),
      hint:
        range.window === 1
          ? periodText(range)
          : `Per year, ${periodText(range)}`,
      tone: signTone(range.worst),
    })),
    reading: horizonReading(key, ranges),
    label: `Bar chart: compound annual return of the worst and the best period of ${assetLabel(key)} when held for ${joinList(HOLDING_WINDOWS.map((window) => formatNumber(window)))} years, from ${returnsPeriod()}.`,
    period: returnsPeriod(),
  }
}

/* ── colones or dollars ── */

/** How each purchase date of the lab ends at the chosen exit rate. */
export const currencyOutcomes = ({
  amount,
  exitRate,
}: CurrencyInput): CurrencyOutcome[] =>
  DOLLAR_ENTRIES.map((entry) => {
    const final = colonesBack(amount, entry.rate, exitRate)
    return {
      ...entry,
      dollars: amount / entry.rate,
      final,
      change: final - amount,
      share: final / amount - 1,
    }
  })

const currencyReading = (input: CurrencyInput, outcomes: CurrencyOutcome[]) => {
  const winners = outcomes.filter((outcome) => outcome.share > TOLERANCE)
  const losers = outcomes.filter((outcome) => outcome.share < -TOLERANCE)
  const start = `With the dollar at ${formatColones(input.exitRate)}`

  if (winners.length === 0 && losers.length > 0) {
    const worst = losers.reduce((low, outcome) =>
      outcome.share < low.share ? outcome : low,
    )
    return `${start}, all ${formatNumber(outcomes.length)} purchases are worth fewer colones than they cost. The hardest hit is the one from ${worst.name}: ${formatColones(input.amount)} became ${formatDollars(worst.dollars, 2)} and is now ${formatColones(worst.final)}, ${formatPercent(-worst.share)} less. With a higher exit rate, the cheaper purchases move into a gain.`
  }
  if (losers.length === 0 && winners.length > 0) {
    const best = winners.reduce((high, outcome) =>
      outcome.share > high.share ? outcome : high,
    )
    return `${start}, all ${formatNumber(outcomes.length)} purchases gain in colones. The best is the one from ${best.name}: ${formatColones(input.amount)} turns into ${formatColones(best.final)}, ${formatPercent(best.share)} more. With a lower exit rate, the more expensive purchases move into a loss.`
  }
  if (winners.length === 0)
    return `${start}, every purchase ends where it started.`
  return `${start}, whoever bought cheaper than that gains (${joinList(winners.map((outcome) => outcome.name))}) and whoever bought dearer loses (${joinList(losers.map((outcome) => outcome.name))}). Each purchase breaks even when the dollar returns to the price it was bought at.`
}

export const currencyView = (input: CurrencyInput): LabView => {
  const outcomes = currencyOutcomes(input)

  return {
    data: signFill(
      outcomes.map((outcome) => ({
        label: outcome.label,
        change: outcome.change,
      })),
      'change',
    ),
    stats: outcomes.map((outcome) => ({
      id: outcome.id,
      label: `${outcome.label}, at ${formatRate(outcome.rate)}`,
      value: formatColones(outcome.final),
      hint: formatSignedPercent(outcome.share),
      tone: signTone(outcome.share),
    })),
    reading: currencyReading(input, outcomes),
  }
}

/** Figures quoted in the currency section, formatted. */
export const currencyFacts = () => {
  const dollars = CURRENCY_EXAMPLE / MONEX_PEAK.rate
  const back = colonesBack(CURRENCY_EXAMPLE, MONEX_PEAK.rate, MONEX_LOW.rate)
  const spread = COUNTER_RATES.sell - COUNTER_RATES.buy

  return {
    start2018: formatRate(MONEX_2018.start),
    end2018: formatRate(MONEX_2018.end),
    end2021: formatRate(MONEX_END_2021),
    peak: formatRate(MONEX_PEAK.rate),
    peakDate: formatDate(MONEX_PEAK.date),
    end2022: formatRate(MONEX_END_2022),
    fall2022: formatPercent(1 - MONEX_END_2022 / MONEX_END_2021, 2),
    end2023: formatRate(MONEX_END_2023),
    start2026: formatRate(MONEX_START_2026.rate),
    low: formatRate(MONEX_LOW.rate),
    lowDate: formatDate(MONEX_LOW.date),
    seriesStart: formatDate(MONEX_SERIES_START),
    exampleAmount: formatColones(CURRENCY_EXAMPLE),
    exampleDollars: formatDollars(dollars, 2),
    exampleBack: formatColones(back),
    exampleLoss: formatPercent(1 - back / CURRENCY_EXAMPLE),
    counterDate: formatDate(COUNTER_RATES.date),
    counterBuy: formatRate(COUNTER_RATES.buy),
    counterSell: formatColones(COUNTER_RATES.sell),
    spread: formatRate(spread),
    spreadShare: formatPercent(spread / COUNTER_RATES.sell),
    ratesPeriod: formatPublished(RATES_PERIOD, 'en'),
    deposit12mColones: formatPercent(DEPOSIT_RATES_12M.colones),
    deposit12mDollars: formatPercent(DEPOSIT_RATES_12M.dollars),
    wealthColones: formatPercent(WEALTH_IN_DEPOSITS.colones),
    wealthForeign: formatPercent(WEALTH_IN_DEPOSITS.foreign),
  }
}

/* ── investing, trading or a bet ── */

/** Figures quoted in the investing-or-speculating section, formatted. */
export const speculationFacts = () => ({
  brazil: formatPercent(TRADER_LOSSES.brazil, 0),
  brazilSessions: formatNumber(TRADER_LOSSES.brazilSessions),
  brazilFrom: formatYear(TRADER_LOSSES.brazilFrom),
  brazilTo: formatYear(TRADER_LOSSES.brazilTo),
  india: formatPercent(TRADER_LOSSES.india),
  funds: formatNumber(BEHAVIOUR_GAP.funds),
  fundReturn: formatPercent(BEHAVIOUR_GAP.fundReturn),
  investorReturn: formatPercent(BEHAVIOUR_GAP.investorReturn),
  gap: formatNumber(
    (BEHAVIOUR_GAP.fundReturn - BEHAVIOUR_GAP.investorReturn) * 100,
    1,
  ),
  gapAsOf: formatDate(BEHAVIOUR_GAP.asOf),
})

/** Case shown on turn `turn`; the list repeats once it runs out. */
export const activityCase = (turn: number) =>
  ACTIVITY_CASES[(turn - 1) % ACTIVITY_CASES.length]

export const activityProgress = (turn: number) =>
  `Case ${formatNumber(((turn - 1) % ACTIVITY_CASES.length) + 1)} of ${formatNumber(ACTIVITY_CASES.length)}`

export const buildActivityChoices = (
  current: ActivityCase,
  picked: ActivityKind | null,
  onPick: (id: ActivityKind) => void,
): ActivityChoice[] =>
  ACTIVITY_OPTIONS.map((option) => ({
    id: option.id,
    label: option.label,
    state:
      picked === null
        ? 'idle'
        : option.id === current.answer
          ? 'correct'
          : option.id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(option.id),
  }))

export const activityFeedback = (
  current: ActivityCase,
  picked: ActivityKind | null,
) => {
  if (picked === null) return ''
  if (picked === current.answer) return `Correct. ${current.why}`
  const answer =
    ACTIVITY_OPTIONS.find((option) => option.id === current.answer) ??
    ACTIVITY_OPTIONS[0]
  return `It is ${answer.name}. ${current.why}`
}

export const activityStats = (
  right: number,
  total: number,
  streak: number,
): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Correct',
    value: `${formatNumber(right)} of ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Streak',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]
