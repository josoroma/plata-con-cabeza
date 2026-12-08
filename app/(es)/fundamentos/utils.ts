import {
  ACTIVITY_CASES,
  ACTIVITY_OPTIONS,
  AVERAGE_RATES_COLONES,
  BEHAVIOUR_GAP,
  CATCH_UP_RATE_MAX,
  COOPESERVIDORES,
  COUNTER_RATES,
  CURRENCY_EXAMPLE,
  DEPOSIT_RATES_12M,
  DESYFIN,
  DOLLAR_ENTRIES,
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
  INFLATION_READINGS,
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
  AssetRecord,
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
import { signFill } from '@/lib/charts/utils'
import type { StatItem, StatTone } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import { ANNUAL_RETURNS, ASSETS, RETURNS_LAST_YEAR } from '@/lib/data/constants'
import type { AssetKey } from '@/lib/data/types'
import {
  annualised,
  compound,
  deviation,
  realRate,
  savingsPath,
} from '@/lib/finance/utils'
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
} from '@/lib/format/utils'
import { formatPublished } from '@/lib/sources/utils'

/* ── shared helpers ── */

/** Differences smaller than this are shown as "no change". */
const TOLERANCE = 0.0005

export const lastOf = <Item>(items: Item[]) => items[items.length - 1]

const signTone = (value: number): StatTone =>
  value > TOLERANCE ? 'good' : value < -TOLERANCE ? 'bad' : 'default'

const monthsText = (months: number) =>
  months === 1 ? '1 mes' : `${formatNumber(months)} meses`

/** "a, b y c" */
const joinList = (items: string[]) =>
  items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} y ${lastOf(items)}`

/** A count of months written out: "9 meses", "2 años y 6 meses". */
export const durationText = (months: number) => {
  const years = Math.floor(months / 12)
  const rest = months % 12
  if (years === 0) return monthsText(rest)
  return rest === 0
    ? formatYears(years)
    : `${formatYears(years)} y ${monthsText(rest)}`
}

/** An exchange rate with its two decimals: "₡696,76". */
export const formatRate = (rate: number) => `₡${formatPrice(rate)}`

/* ── purchasing power ── */

/** The account balance year by year and what it buys in today's colones. */
export const erosionPath = ({
  amount,
  years,
  inflation,
  interest,
}: ErosionInput): ErosionPoint[] =>
  Array.from({ length: Math.round(years) + 1 }, (_, year) => {
    const balance = amount * (1 + interest) ** year
    return { year, balance, buys: balance / (1 + inflation) ** year }
  })

const erosionReading = (input: ErosionInput, last: ErosionPoint) => {
  const change = last.buys / input.amount - 1
  const balance =
    input.interest > 0
      ? `suben a ${formatColones(last.balance)}`
      : 'siguen siendo los mismos'
  const interest =
    input.interest > 0
      ? `La cuenta paga ${formatPercent(input.interest)} al año`
      : 'La cuenta no paga intereses'
  const prices =
    input.inflation > TOLERANCE
      ? `los precios suben ${formatPercent(input.inflation)} al año`
      : input.inflation < -TOLERANCE
        ? `los precios bajan ${formatPercent(-input.inflation)} al año`
        : 'los precios no cambian'
  const verdict =
    change < -TOLERANCE
      ? `el poder de compra baja ${formatPercent(-change)}`
      : change > TOLERANCE
        ? `el poder de compra sube ${formatPercent(change)}`
        : 'el poder de compra se mantiene'

  return `En ${formatYears(input.years)}, sus ${formatColones(input.amount)} ${balance} y compran lo que hoy se compra con ${formatColones(last.buys)}. ${interest} y ${prices}: ${verdict}.`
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
        label: 'Saldo al final',
        value: formatColones(last.balance),
      },
      {
        id: 'compra',
        label: 'Compra lo que hoy',
        value: formatColones(last.buys),
        tone: signTone(change),
      },
      {
        id: 'cambio',
        label: 'Poder de compra',
        value: formatSignedPercent(change),
        tone: signTone(change),
      },
      {
        id: 'real',
        label: 'Rendimiento real',
        value: formatSignedPercent(realRate(input.interest, input.inflation)),
        hint: 'Por año',
      },
    ],
    reading: erosionReading(input, last),
  }
}

const readingRate = (id: InflationPeriodId) =>
  INFLATION_READINGS.find((reading) => reading.id === id)?.rate ?? 0

/** Share of its colón value the dollar lost from the MONEX peak to the low. */
export const monexFall = () => 1 - MONEX_LOW.rate / MONEX_PEAK.rate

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
    ratesPeriod: formatPublished(RATES_PERIOD),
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

/** Target, gap and time to complete an emergency fund, without interest. */
export const emergencyPlan = ({
  expenses,
  months,
  saved,
  monthly,
}: EmergencyInput): EmergencyPlan => {
  const target = expenses * months
  const gap = Math.max(0, target - saved)

  return {
    target,
    gap,
    covered: expenses > 0 ? saved / expenses : 0,
    monthsToFill: gap === 0 ? 0 : monthly > 0 ? Math.ceil(gap / monthly) : null,
  }
}

/** The fund month by month until it reaches the target, where it stays. */
export const emergencyPath = (input: EmergencyInput): EmergencyPoint[] => {
  const { target, monthsToFill } = emergencyPlan(input)
  const span = Math.min(
    EMERGENCY_CHART_MAX_MONTHS,
    Math.max(EMERGENCY_CHART_MIN_MONTHS, monthsToFill ?? 0),
  )
  const ceiling = Math.max(target, input.saved)

  return Array.from({ length: span + 1 }, (_, month) => ({
    month: `Mes ${formatNumber(month)}`,
    balance: Math.min(input.saved + input.monthly * month, ceiling),
    target,
  }))
}

const emergencyReading = (input: EmergencyInput, plan: EmergencyPlan) => {
  const cover = `${formatNumber(plan.covered, 1)} meses`
  const goal = `${monthsText(input.months)} de gastos`

  if (plan.monthsToFill === 0)
    return `El fondo está completo: ${formatColones(input.saved)} cubren ${cover} de gastos y la meta era de ${monthsText(input.months)}. Lo que siga apartando puede ir a metas de más plazo.`
  if (plan.monthsToFill === null)
    return `Para cubrir ${goal} necesita ${formatColones(plan.target)} y le faltan ${formatColones(plan.gap)}. Sin apartar nada cada mes, el fondo se queda donde está.`
  return `Para cubrir ${goal} necesita ${formatColones(plan.target)}. Tiene ${formatColones(input.saved)}, que alcanzan para ${cover}. Apartando ${formatColones(input.monthly)} al mes, completa el fondo en ${durationText(plan.monthsToFill)}.`
}

const fillStat = ({ monthsToFill }: EmergencyPlan): StatItem => {
  if (monthsToFill === 0)
    return {
      id: 'plazo',
      label: 'Lo completa en',
      value: 'Listo',
      tone: 'good',
    }
  if (monthsToFill === null)
    return {
      id: 'plazo',
      label: 'Lo completa en',
      value: 'Sin fecha',
      hint: 'No aparta nada al mes',
    }
  return {
    id: 'plazo',
    label: 'Lo completa en',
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
        label: 'Meta del fondo',
        value: formatColones(plan.target),
        hint: `${monthsText(input.months)} de gastos`,
      },
      {
        id: 'falta',
        label: 'Le falta',
        value: formatColones(plan.gap),
        tone: plan.gap > 0 ? 'bad' : 'good',
      },
      {
        id: 'cubre',
        label: 'Hoy cubre',
        value: `${formatNumber(plan.covered, 1)} meses`,
        hint: 'De gastos',
      },
      fillStat(plan),
    ],
    reading: emergencyReading(input, plan),
  }
}

/** Figures quoted in the order-of-operations section, formatted. */
export const orderFacts = () => ({
  ratesPeriod: formatPublished(RATES_PERIOD),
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

/** A savings plan year by year, with the balance also in today's colones. */
export const projectionPath = ({
  initial,
  monthly,
  years,
  rate,
  inflation,
}: GrowthInput): GrowthPoint[] =>
  savingsPath({ initial, monthly, years, rate }).map((point) => ({
    year: point.year,
    balance: point.balance,
    contributed: point.contributed,
    real: point.balance / (1 + inflation) ** point.year,
  }))

const growthReading = (input: GrowthInput, last: GrowthPoint) => {
  if (last.contributed === 0)
    return 'Sin monto inicial ni aportes no hay nada que proyectar. Suba alguno de los dos controles.'

  const gains = last.balance - last.contributed
  const start = `En ${formatYears(input.years)} usted aporta ${formatColones(last.contributed)} y el saldo proyectado llega a ${formatColones(last.balance)}`
  const today = `Con ${formatPercent(input.inflation)} de inflación al año, ese saldo compra lo que hoy se compra con ${formatColones(last.real)}.`

  if (gains / last.balance < TOLERANCE)
    return `${start}: sin rendimiento, el saldo es lo aportado. ${today}`
  return `${start}, y ${formatPercent(gains / last.balance, 0)} de ese saldo son rendimientos acumulados. ${today} La proyección supone ${formatPercent(input.rate)} todos los años, sin variación; ninguna inversión real rinde así de parejo.`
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
        label: 'Saldo proyectado',
        value: formatColones(last.balance),
      },
      {
        id: 'aportado',
        label: 'Usted aportó',
        value: formatColones(last.contributed),
      },
      {
        id: 'rendimientos',
        label: 'Rendimientos',
        value: formatColones(gains),
        hint:
          last.balance > 0
            ? `${formatPercent(gains / last.balance, 0)} del saldo`
            : undefined,
        tone: signTone(gains),
      },
      {
        id: 'real',
        label: 'En plata de hoy',
        value: formatColones(last.real),
        hint: `Rendimiento real: ${formatSignedPercent(realRate(input.rate, input.inflation))}`,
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

/** What one colón set aside at the end of every month grows to. */
export const annuityFactor = (years: number, rate: number) => {
  const months = Math.round(years * 12)
  const growth = (1 + rate) ** (1 / 12)
  return growth === 1 ? months : (growth ** months - 1) / (growth - 1)
}

/**
 * Yearly return (fraction) that turns `monthly` into `target` over `years`.
 * Null when even the highest rate tried falls short.
 */
export const catchUpRate = (target: number, monthly: number, years: number) => {
  if (monthly * annuityFactor(years, CATCH_UP_RATE_MAX) < target) return null
  let low = 0
  let high = CATCH_UP_RATE_MAX
  for (let step = 0; step < 50; step += 1) {
    const middle = (low + high) / 2
    if (monthly * annuityFactor(years, middle) < target) low = middle
    else high = middle
  }
  return high
}

/** The same monthly amount started now and started `delay` years later. */
export const waitingPlan = ({
  monthly,
  years,
  delay,
  rate,
}: WaitingInput): WaitingPlan => {
  const wait = Math.min(delay, years - 1)
  const early = savingsPath({ initial: 0, monthly, years, rate })
  const late = savingsPath({ initial: 0, monthly, years: years - wait, rate })
  const earlyEnd = lastOf(early)
  const lateEnd = lastOf(late)

  return {
    wait,
    data: early.map((point) => ({
      year: point.year,
      early: point.balance,
      late: point.year < wait ? 0 : late[point.year - wait].balance,
    })),
    early: earlyEnd.balance,
    late: lateEnd.balance,
    earlyContributed: earlyEnd.contributed,
    lateContributed: lateEnd.contributed,
    catchUpMonthly: earlyEnd.balance / annuityFactor(years - wait, rate),
    catchUpRate: catchUpRate(earlyEnd.balance, monthly, years - wait),
  }
}

const waitingReading = (input: WaitingInput, plan: WaitingPlan) => {
  const clamp =
    plan.wait < input.delay
      ? `La meta está a ${formatYears(input.years)}, así que la espera se ajustó a ${formatYears(plan.wait)}. `
      : ''
  const rate =
    plan.catchUpRate === null
      ? `un rendimiento de más de ${formatPercent(CATCH_UP_RATE_MAX, 0)} al año`
      : `${formatPercent(plan.catchUpRate)} al año en lugar de ${formatPercent(input.rate)}`

  return `${clamp}Quien espera ${formatYears(plan.wait)} aporta ${formatColones(plan.earlyContributed - plan.lateContributed)} menos y termina con ${formatColones(plan.early - plan.late)} menos. Para llegar al mismo saldo tendría que aportar ${formatColones(plan.catchUpMonthly)} al mes en lugar de ${formatColones(input.monthly)}, o conseguir ${rate}.`
}

export const waitingView = (input: WaitingInput): LabView => {
  const plan = waitingPlan(input)

  return {
    data: plan.data,
    stats: [
      {
        id: 'hoy',
        label: 'Si empieza hoy',
        value: formatColones(plan.early),
        hint: `Aporta ${formatColones(plan.earlyContributed)}`,
      },
      {
        id: 'tarde',
        label: `Si espera ${formatYears(plan.wait)}`,
        value: formatColones(plan.late),
        hint: `Aporta ${formatColones(plan.lateContributed)}`,
        tone: 'bad',
      },
      {
        id: 'aporte',
        label: 'Aporte para alcanzarlo',
        value: formatColones(plan.catchUpMonthly),
        hint: 'Al mes, con la misma tasa',
      },
      {
        id: 'tasa',
        label: 'Tasa para alcanzarlo',
        value:
          plan.catchUpRate === null
            ? `Más de ${formatPercent(CATCH_UP_RATE_MAX, 0)}`
            : formatPercent(plan.catchUpRate),
        hint: 'Al año, con el mismo aporte',
      },
    ],
    reading: waitingReading(input, plan),
  }
}

/* ── risk and return ── */

const INFLATION_GROWTH = compound(ANNUAL_RETURNS.map((row) => row.cpi))

const assetLabel = (key: AssetKey) =>
  ASSETS.find((asset) => asset.key === key)?.label ?? key

const assetReturns = (key: AssetKey) => ANNUAL_RETURNS.map((row) => row[key])

/** "1990 a 2025", from the bundled table. */
export const returnsPeriod = () =>
  `${formatYear(ANNUAL_RETURNS[0].year)} a ${formatYear(RETURNS_LAST_YEAR)}`

/** Long-run return, volatility and worst year of one series of the bundled table. */
export const assetRecord = (key: AssetKey): AssetRecord => {
  const returns = assetReturns(key)
  const growth = compound(returns)
  const worst = ANNUAL_RETURNS.reduce((low, row) =>
    row[key] < low[key] ? row : low,
  )

  return {
    growth,
    nominal: annualised(growth, returns.length),
    real: annualised(growth / INFLATION_GROWTH, returns.length),
    volatility: deviation(returns) / 100,
    worst: worst[key] / 100,
    worstYear: worst.year,
    losingYears: returns.filter((value) => value < 0).length,
  }
}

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
        losing: `${formatNumber(record.losingYears)} de ${formatNumber(ANNUAL_RETURNS.length)}`,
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
    coopUnrecovered: `${formatColones(COOPESERVIDORES.unrecoveredMillions)} millones`,
    desyfinIntervened: formatDate(DESYFIN.intervened),
    desyfinPaid: formatDate(DESYFIN.coveredPaid),
    desyfinCovered: formatNumber(DESYFIN.coveredDepositors),
    desyfinExcessDepositors: formatNumber(DESYFIN.excessDepositors),
    desyfinFirstPayment: formatPercent(DESYFIN.excessFirstPayment, 2),
    netPeriod: formatPublished(NET_RATES_PERIOD),
    netCooperatives: formatPercent(NET_DEPOSIT_RATES.cooperatives, 2),
    netBanks: formatPercent(NET_DEPOSIT_RATES.banks, 2),
  }
}

/* ── horizon ── */

/** Compound yearly return (fraction) of every run of `window` years. */
export const rollingReturns = (percents: number[], window: number) =>
  Array.from(
    { length: Math.max(0, percents.length - window + 1) },
    (_, start) =>
      annualised(compound(percents.slice(start, start + window)), window),
  )

/** Worst and best of all the holding periods of one length for one series. */
export const horizonRange = (key: AssetKey, window: number): HorizonRange => {
  const returns = rollingReturns(assetReturns(key), window)
  if (returns.length === 0)
    return {
      window,
      periods: 0,
      worst: 0,
      best: 0,
      worstStart: ANNUAL_RETURNS[0].year,
      losing: 0,
    }

  const worst = Math.min(...returns)
  return {
    window,
    periods: returns.length,
    worst,
    best: Math.max(...returns),
    worstStart: ANNUAL_RETURNS[returns.indexOf(worst)].year,
    losing: returns.filter((value) => value < 0).length,
  }
}

/** "2008" or "1999 a 2018". */
const periodText = ({ window, worstStart }: HorizonRange) =>
  window === 1
    ? formatYear(worstStart)
    : `${formatYear(worstStart)} a ${formatYear(worstStart + window - 1)}`

const lossCount = (losing: number, total: number, unit: string) => {
  const of = `de los ${formatNumber(total)} ${unit}`
  if (losing === 0) return `ninguno ${of} terminó en pérdida`
  return losing === 1
    ? `uno ${of} terminó en pérdida`
    : `${formatNumber(losing)} ${of} terminaron en pérdida`
}

const horizonReading = (key: AssetKey, ranges: HorizonRange[]) => {
  const [year] = ranges
  const longest = lastOf(ranges)

  return `${assetLabel(key)}: de ${returnsPeriod()}, ${lossCount(year.losing, year.periods, 'años calendario')}; el peor fue ${periodText(year)}, con ${formatPercent(year.worst)}. Con plazos de ${formatYears(longest.window)}, ${lossCount(longest.losing, longest.periods, 'periodos')}, y el peor rindió ${formatPercent(longest.worst)} al año (${periodText(longest)}). Son pocos periodos y se superponen: el siguiente puede salir peor que el peor de este gráfico.`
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
          ? 'Peor año'
          : `Peor periodo de ${formatYears(range.window)}`,
      value: formatPercent(range.worst),
      hint:
        range.window === 1
          ? periodText(range)
          : `Por año, ${periodText(range)}`,
      tone: signTone(range.worst),
    })),
    reading: horizonReading(key, ranges),
    label: `Gráfico de barras: rendimiento anual compuesto del peor y del mejor periodo de ${assetLabel(key)} al mantenerlo ${joinList(HOLDING_WINDOWS.map((window) => formatNumber(window)))} años, de ${returnsPeriod()}.`,
    period: returnsPeriod(),
  }
}

/* ── colones or dollars ── */

/** Colones received after buying dollars at one rate and selling at another. */
export const colonesBack = (
  amount: number,
  entryRate: number,
  exitRate: number,
) => (amount / entryRate) * exitRate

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
  const start = `Con el dólar a ${formatColones(input.exitRate)}`

  if (winners.length === 0 && losers.length > 0) {
    const worst = losers.reduce((low, outcome) =>
      outcome.share < low.share ? outcome : low,
    )
    return `${start}, las ${formatNumber(outcomes.length)} compras valen menos colones de los que costaron. La más golpeada es la de ${worst.name}: ${formatColones(input.amount)} se volvieron ${formatDollars(worst.dollars, 2)} y hoy son ${formatColones(worst.final)}, ${formatPercent(-worst.share)} menos. Con un tipo de cambio de salida más alto, las compras más baratas pasan a ganar.`
  }
  if (losers.length === 0 && winners.length > 0) {
    const best = winners.reduce((high, outcome) =>
      outcome.share > high.share ? outcome : high,
    )
    return `${start}, las ${formatNumber(outcomes.length)} compras ganan en colones. La mejor es la de ${best.name}: ${formatColones(input.amount)} pasan a ${formatColones(best.final)}, ${formatPercent(best.share)} más. Con un tipo de cambio de salida más bajo, las compras más caras pasan a perder.`
  }
  if (winners.length === 0)
    return `${start}, todas las compras quedan igual que al inicio.`
  return `${start}, gana quien compró más barato que eso (${joinList(winners.map((outcome) => outcome.name))}) y pierde quien compró más caro (${joinList(losers.map((outcome) => outcome.name))}). Cada compra empata cuando el dólar vuelve al precio al que se hizo.`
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
      label: `${outcome.label}, a ${formatRate(outcome.rate)}`,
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
    ratesPeriod: formatPublished(RATES_PERIOD),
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
  `Caso ${formatNumber(((turn - 1) % ACTIVITY_CASES.length) + 1)} de ${formatNumber(ACTIVITY_CASES.length)}`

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
  if (picked === current.answer) return `Correcto. ${current.why}`
  const answer =
    ACTIVITY_OPTIONS.find((option) => option.id === current.answer) ??
    ACTIVITY_OPTIONS[0]
  return `Es ${answer.name}. ${current.why}`
}

export const activityStats = (
  right: number,
  total: number,
  streak: number,
): StatItem[] => [
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${formatNumber(right)} de ${formatNumber(total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(streak),
    tone: streak >= 3 ? 'good' : 'default',
  },
]
