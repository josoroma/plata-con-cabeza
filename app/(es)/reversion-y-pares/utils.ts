import {
  CARRY_CHART_RANGE,
  CLAIMS,
  CONTRARIAN_RETURNS,
  COSTA_RICA_RATES,
  EXCHANGE_LEVELS,
  FACTOR_FUNDS,
  NOT_SHOWN,
  PAIRS_MODEL,
  PATIENCE_MARKS,
  PATIENCE_YEARS,
  REVERSION_MODEL,
  VERDICT_OPTIONS,
} from '@/app/(es)/reversion-y-pares/constants'
import type {
  Band,
  CarryOutcome,
  CarryValues,
  Claim,
  ClaimOption,
  DrillScore,
  FactorFund,
  PairPrices,
  PairsRegime,
  PairsValues,
  PatienceValues,
  ReversionRegime,
  ReversionValues,
  RuleRun,
  Side,
  ThresholdRule,
  Trade,
  Verdict,
} from '@/app/(es)/reversion-y-pares/types'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem, StatTone } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import {
  formatColones,
  formatDate,
  formatDollars,
  formatNumber,
  formatPercent,
  formatPrice,
  formatSignedPercent,
} from '@/lib/format/utils'
import type { Bar, Marker, Scenario } from '@/lib/market/types'
import { gaussian, seeded } from '@/lib/sim/random'

/* ── shared maths ── */

const average = (values: number[]) =>
  values.reduce((sum, value) => sum + value, 0) / values.length

const sampleSpread = (values: number[], center: number) =>
  Math.sqrt(
    values.reduce((sum, value) => sum + (value - center) ** 2, 0) /
      (values.length - 1),
  )

/** A line chart only needs the close; the other prices repeat it. */
export const flatBar = (close: number): Bar => ({
  o: close,
  h: close,
  l: close,
  c: close,
  v: 0,
})

export const resultTone = (value: number): StatTone =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

export const isZero = (value: number) => Math.abs(value) < 1e-9

/** A loss too small to print as anything but zero, shown without a minus sign. */
export const roundedLoss = (value: number) => (value > -0.0005 ? 0 : value)

/** Moving mean and standard deviation of the last `window` values; null until there are enough. */
export const rollingBands = (
  values: number[],
  window: number,
): (Band | null)[] =>
  values.map((_, at) => {
    if (at < window - 1) return null
    const slice = values.slice(at - window + 1, at + 1)
    const mean = average(slice)
    return { mean, spread: sampleSpread(slice, mean) }
  })

/**
 * Trades a distance measured in standard deviations: long below −entry, short
 * above +entry, out once the distance is back inside ±exit. The signal is read
 * at a session's close and executed at the next close. Half the cost is
 * charged on the way in and half on the way out.
 */
export const runThresholdRule = (
  signal: (number | null)[],
  returns: number[],
  { entry, exit, cost }: ThresholdRule,
): RuleRun => {
  const half = cost / 2
  const equity = [100]
  const trades: Trade[] = []
  let account = 100
  let side: Side = 0
  let pending: Side | null = null
  let openAt = 0
  let base = 100
  let peak = 100
  let maxDrawdown = 0
  let worstOpen = 0
  let charges = 0

  for (let at = 0; at < returns.length; at++) {
    if (pending !== null && pending !== side) {
      if (side !== 0) {
        account *= 1 - half
        charges++
        trades.push({ side, openAt, closeAt: at, result: account / base - 1 })
      }
      if (pending !== 0) {
        base = account
        account *= 1 - half
        charges++
        openAt = at
      }
      side = pending
    }
    pending = null

    const distance = signal[at]
    if (distance !== null) {
      if (side === 0) {
        if (distance <= -entry) pending = 1
        else if (distance >= entry) pending = -1
      } else if (side === 1 && distance >= -exit) pending = 0
      else if (side === -1 && distance <= exit) pending = 0
    }

    account *= 1 + side * returns[at]
    equity.push(account)
    peak = Math.max(peak, account)
    maxDrawdown = Math.min(maxDrawdown, account / peak - 1)
    if (side !== 0) worstOpen = Math.min(worstOpen, account / base - 1)
  }

  if (side !== 0)
    trades.push({ side, openAt, closeAt: null, result: account / base - 1 })

  return {
    equity,
    trades,
    finalReturn: account / 100 - 1,
    maxDrawdown,
    worstOpen,
    charges,
  }
}

/**
 * Cost per complete trade that would leave a rule at zero, from its run before
 * costs. Costs and returns compound, so the answer does not depend on the
 * order of the trades. Null when the rule lost money before costs.
 */
export const breakEvenCost = (gross: RuleRun) => {
  const growth = 1 + gross.finalReturn
  if (growth <= 1 || gross.charges === 0) return null
  return 2 * (1 - growth ** (-1 / gross.charges))
}

/** Arrows for each trade: blue where it opened, green or red where it closed. */
export const tradeMarkers = (trades: Trade[]): Marker[] =>
  trades.flatMap((trade): Marker[] => {
    const opening: Marker = {
      at: trade.openAt,
      side: trade.side === 1 ? 'under' : 'over',
      tone: 'primary',
    }
    if (trade.closeAt === null) return [opening]
    return [
      opening,
      {
        at: trade.closeAt,
        side: trade.side === 1 ? 'over' : 'under',
        tone: trade.result >= 0 ? 'bull' : 'bear',
      },
    ]
  })

export const simpleReturns = (prices: number[]) =>
  prices.slice(1).map((price, at) => price / prices[at] - 1)

/* ── reversion lab ── */

/** A price pulled back to its starting level each session, or drifting after the break. */
export const reversionPrices = (regime: ReversionRegime) => {
  const { seed, sessions, breakAt, pull, noise, drift, start } = REVERSION_MODEL
  const random = seeded(seed)
  const anchor = Math.log(start)
  const prices = [start]
  let level = anchor
  for (let at = 1; at < sessions; at++) {
    const shock = noise * gaussian(random)
    level +=
      regime === 'tendencia' && at >= breakAt
        ? drift + shock
        : pull * (anchor - level) + shock
    prices.push(Math.exp(level))
  }
  return prices
}

export const distances = (values: number[], bands: (Band | null)[]) =>
  values.map((value, at) => {
    const band = bands[at]
    return band && band.spread > 0 ? (value - band.mean) / band.spread : null
  })

const reversionStats = (gross: RuleRun, net: RuleRun): StatItem[] => [
  {
    id: 'operaciones',
    label: 'Operaciones',
    value: formatNumber(net.trades.length),
  },
  {
    id: 'bruto',
    label: 'Antes de costos',
    value: formatSignedPercent(gross.finalReturn),
    tone: resultTone(gross.finalReturn),
  },
  {
    id: 'neto',
    label: 'Después de costos',
    value: formatSignedPercent(net.finalReturn),
    tone: resultTone(net.finalReturn),
  },
  {
    id: 'caida',
    label: 'Peor caída de la cuenta',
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
  const trades = formatNumber(net.trades.length)
  if (regime === 'tendencia')
    return `Desde la sesión ${formatNumber(REVERSION_MODEL.breakAt)}, la serie deja de volver a su media y la regla sigue apostando contra el movimiento. Terminó en ${formatSignedPercent(net.finalReturn)} después de costos, con una caída de la cuenta de hasta ${formatPercent(Math.abs(net.maxDrawdown))}. Nada en la regla le avisa que la media dejó de atraer al precio.`
  if (net.trades.length === 0)
    return 'Con ese umbral de entrada, el precio nunca se alejó lo suficiente de su media y la regla no operó. Baje la entrada para ver operaciones.'
  const breakEven = breakEvenCost(gross)
  if (breakEven === null)
    return `La regla hizo ${trades} operaciones y perdió ${formatPercent(Math.abs(gross.finalReturn))} aun antes de costos.`
  if (net.finalReturn > 0)
    return `La regla hizo ${trades} operaciones: ganó ${formatPercent(gross.finalReturn)} antes de costos y ${formatPercent(net.finalReturn)} después. Un costo de ${formatPercent(breakEven, 2)} por operación completa la dejaría en cero, porque cada operación gana poco y el costo se cobra en todas.`
  return `Antes de costos, la regla ganó ${formatPercent(gross.finalReturn)}, pero con ${formatPercent(cost, 2)} por operación completa los costos se llevaron todo: terminó en ${formatSignedPercent(net.finalReturn)}. El costo que la deja en cero es ${formatPercent(breakEven, 2)}.`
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
      ? [{ at: breakAt, side: 'over', tone: 'neutral', text: 'Cambio' }]
      : []

  const scenario: Scenario = {
    bars: prices.map((price) => flatBar(price)),
    lines: [
      {
        label: `Media de ${formatNumber(window)} sesiones`,
        tone: 'neutral',
        values: bands.map((band) => band?.mean ?? null),
      },
      {
        label: 'Banda de venta en corto',
        tone: 'bear',
        dashed: true,
        values: bands.map((band) =>
          band ? band.mean + values.entry * band.spread : null,
        ),
      },
      {
        label: 'Banda de compra',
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
        title: 'Cuenta de la regla',
        lines: [
          {
            label: 'Cuenta después de costos (100 al inicio)',
            tone: 'alt',
            values: net.equity,
          },
        ],
        levels: [{ price: 100, label: 'Inicio' }],
      },
    ],
  }

  return {
    scenario,
    stats: reversionStats(gross, net),
    reading: reversionReading(gross, net, values.cost, regime),
    label: `Precio de ejemplo durante ${formatNumber(sessions)} sesiones, con su media de ${formatNumber(window)} sesiones y las bandas de entrada. Abajo, la cuenta de la regla después de costos.`,
  }
}

export const reversionCaption = () => {
  const { sessions, breakAt, window } = REVERSION_MODEL
  return `Datos de ejemplo: una serie sintética de ${formatNumber(sessions)} sesiones que vuelve a un mismo nivel; en el otro escenario, desde la sesión ${formatNumber(breakAt)} deriva hacia abajo. La regla mide la media y la desviación estándar de las últimas ${formatNumber(window)} sesiones, lee la señal al cierre y opera al cierre siguiente. El costo se cobra mitad al abrir y mitad al cerrar.`
}

/** Average daily return of the contrarian rule in 1995, 2000 and 2007, as printed. */
export const reversionFacts = () => {
  const [first, middle, last] = CONTRARIAN_RETURNS.map((datum) =>
    formatPercent(Number(datum.rendimiento), 2),
  )
  return { first, middle, last }
}

/* ── pairs simulator ── */

/** Two stocks that share a market move; the gap between them is pulled to zero, or drifts after the break. */
export const pairPrices = (regime: PairsRegime): PairPrices => {
  const { seed, sessions, breakAt, market, gapNoise, pull, drift, start } =
    PAIRS_MODEL
  const random = seeded(seed)
  const a = [start]
  const b = [start]
  const gap = [0]
  let common = 0
  let distance = 0
  for (let at = 1; at < sessions; at++) {
    common += market * gaussian(random)
    const shock = gapNoise * gaussian(random)
    distance +=
      regime === 'rota' && at >= breakAt
        ? drift + shock
        : shock - pull * distance
    a.push(start * Math.exp(common + distance / 2))
    b.push(start * Math.exp(common - distance / 2))
    gap.push(distance)
  }
  return { a, b, gap }
}

/** The gap in standard deviations of the formation period; null before it ends. */
export const pairSignal = (gap: number[], formation: number) => {
  const sample = gap.slice(0, formation)
  const mean = average(sample)
  const spread = sampleSpread(sample, mean)
  return gap.map((value, at) =>
    at >= formation - 1 && spread > 0 ? (value - mean) / spread : null,
  )
}

/** Daily result of holding A and selling B short in equal amounts. */
export const pairReturns = ({ a, b }: PairPrices) =>
  a.slice(1).map((price, at) => price / a[at] - b[at + 1] / b[at])

const pairLevels = (entry: number, exit: number) => [
  { price: entry, label: 'Entrada' },
  { price: -entry, label: 'Entrada' },
  ...(isZero(exit)
    ? [{ price: 0, label: 'Salida' }]
    : [
        { price: exit, label: 'Salida' },
        { price: -exit, label: 'Salida' },
      ]),
]

const pairsStats = (run: RuleRun): StatItem[] => {
  const last = run.trades.at(-1)
  const isOpen = last?.closeAt === null
  return [
    {
      id: 'operaciones',
      label: 'Operaciones',
      value: formatNumber(run.trades.length),
    },
    {
      id: 'resultado',
      label: 'Resultado después de costos',
      value: formatSignedPercent(run.finalReturn),
      tone: resultTone(run.finalReturn),
    },
    {
      id: 'peor',
      label: 'Peor pérdida abierta',
      value: formatSignedPercent(roundedLoss(run.worstOpen)),
      tone: run.worstOpen < -0.1 ? 'bad' : 'default',
    },
    {
      id: 'final',
      label: 'Al final',
      value: isOpen ? 'Posición abierta' : 'Sin posición',
      tone: isOpen && last.result < 0 ? 'bad' : 'default',
    },
  ]
}

const pairsReading = (run: RuleRun, regime: PairsRegime) => {
  const trades = formatNumber(run.trades.length)
  const isOpen = run.trades.at(-1)?.closeAt === null
  if (run.trades.length === 0)
    return 'La distancia nunca pasó el umbral de entrada y la regla no operó. Baje la entrada para ver operaciones.'
  if (regime === 'rota')
    return `Desde la sesión ${formatNumber(PAIRS_MODEL.breakAt)}, la distancia deja de volver. La regla terminó en ${formatSignedPercent(run.finalReturn)} después de costos, con una pérdida abierta de hasta ${formatPercent(Math.abs(run.worstOpen))}${isOpen ? ', y la última posición sigue abierta a la espera de un reencuentro que no llega' : ''}. Sin un stop, nada en la regla le avisa que la relación dejó de existir.`
  return `La regla abrió ${trades} operaciones y terminó en ${formatSignedPercent(run.finalReturn)} después de costos. La peor pérdida con una posición abierta fue de ${formatPercent(Math.abs(roundedLoss(run.worstOpen)))}${isOpen ? ', y la última posición sigue abierta' : ': cada vez que el par se separó, volvió a juntarse'}.`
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
    { at: formation - 1, side: 'under', tone: 'neutral', text: 'Empieza' },
    ...(regime === 'rota'
      ? [
          {
            at: breakAt,
            side: 'over' as const,
            tone: 'neutral' as const,
            text: 'Se rompe',
          },
        ]
      : []),
  ]

  const scenario: Scenario = {
    bars: prices.a.map((price) => flatBar(price)),
    lines: [
      { label: 'Acción A', tone: 'primary', values: prices.a, width: 2 },
      { label: 'Acción B', tone: 'alt', values: prices.b, width: 2 },
    ],
    markers: [...tradeMarkers(run.trades), ...marks],
    panes: [
      {
        kind: 'lines',
        title: 'Distancia del par',
        lines: [
          {
            label: 'Distancia entre A y B, en desviaciones estándar',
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
    label: `Precios de ejemplo de las acciones A y B durante ${formatNumber(sessions)} sesiones. Abajo, la distancia entre ellas en desviaciones estándar, con los umbrales de entrada y de salida.`,
  }
}

export const pairsCaption = () => {
  const { formation, cost } = PAIRS_MODEL
  return `Datos de ejemplo: dos acciones sintéticas que comparten el movimiento del mercado, más una distancia entre ellas que tiende a volver a cero. Las primeras ${formatNumber(formation)} sesiones sirven para medir el promedio y la desviación estándar de esa distancia. La regla lee la señal al cierre, opera al cierre siguiente con montos iguales en las dos acciones y paga ${formatPercent(cost, 1)} por operación completa (supuesto).`
}

/* ── carry lab ── */

const afterTax = (rate: number, withholding: number) => rate * (1 - withholding)

/** Rise of the dollar over the year that leaves a colón and a dollar deposit even. */
export const carryBreakEven = (
  colones: number,
  dollars: number,
  withholding: number,
) =>
  (1 + afterTax(colones, withholding)) / (1 + afterTax(dollars, withholding)) -
  1

/** A year in a colón deposit against a year in a dollar deposit, both counted in colones. */
export const carryOutcome = ({
  amount,
  colones,
  dollars,
  withholding,
  exchange,
}: CarryValues): CarryOutcome => {
  const inColones = amount * (1 + afterTax(colones, withholding))
  const inDollars =
    amount * (1 + afterTax(dollars, withholding)) * (1 + exchange)
  return {
    colones: inColones,
    dollars: inDollars,
    difference: inColones - inDollars,
    breakEven: carryBreakEven(colones, dollars, withholding),
  }
}

export const carryCurve = (values: CarryValues): ChartDatum[] => {
  const { from, to, step } = CARRY_CHART_RANGE
  const count = Math.round((to - from) / step)
  return Array.from({ length: count + 1 }, (_, index) => {
    const exchange = from + index * step
    const outcome = carryOutcome({ ...values, exchange })
    return {
      variacion: exchange,
      colones: outcome.colones,
      dolares: outcome.dollars,
    }
  })
}

export const carryStats = (values: CarryValues): StatItem[] => {
  const outcome = carryOutcome(values)
  return [
    {
      id: 'colones',
      label: 'Ahorro en colones',
      value: formatColones(outcome.colones),
      hint: 'después de la retención',
    },
    {
      id: 'dolares',
      label: 'Ahorro en dólares, en colones',
      value: formatColones(outcome.dollars),
      hint: `con el dólar ${formatSignedPercent(values.exchange)}`,
    },
    {
      id: 'diferencia',
      label: 'Colones menos dólares',
      value: formatColones(outcome.difference),
      tone: 'accent',
    },
    {
      id: 'empate',
      label: 'Subida del dólar que empata',
      value: formatSignedPercent(outcome.breakEven, 2),
    },
  ]
}

export const carryReading = (values: CarryValues) => {
  const outcome = carryOutcome(values)
  const level = formatPercent(Math.abs(outcome.breakEven), 2)
  const tie =
    outcome.breakEven >= 0
      ? `El empate está en una subida del dólar de ${level} en el año.`
      : `El empate está en una caída del dólar de ${level} en el año.`
  if (Math.abs(outcome.difference) < 1)
    return `Con esa variación, los dos ahorros terminan prácticamente iguales. ${tie}`
  const winner =
    outcome.difference > 0 ? 'ahorrar en colones' : 'ahorrar en dólares'
  const move = isZero(values.exchange)
    ? 'Si el tipo de cambio termina igual'
    : `Si el dólar ${values.exchange > 0 ? 'sube' : 'baja'} ${formatPercent(Math.abs(values.exchange))}`
  return `${move}, ${winner} deja ${formatColones(Math.abs(outcome.difference))} más al cabo del año. ${tie} Un movimiento del tipo de cambio mayor que ese decide el resultado más que las tasas.`
}

export const carryAssumptions = () =>
  `Tasas iniciales: promedios de setiembre de 2026 para depósitos de 360 a 539 días. Retención inicial: ${formatPercent(COSTA_RICA_RATES.withholding, 0)}, la vigente al 6 de diciembre de 2026. La variación del dólar es un supuesto, no un pronóstico.`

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

/** Standard normal distribution function (Abramowitz and Stegun 26.2.17, error under 1e-7). */
export const normalCdf = (x: number) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(x))
  const density = Math.exp((-x * x) / 2) / Math.sqrt(2 * Math.PI)
  const tail =
    density *
    t *
    (0.31938153 +
      t *
        (-0.356563782 +
          t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  return x >= 0 ? 1 - tail : tail
}

/**
 * Chance that `years` of a premium with this yearly mean and volatility add up
 * to less than zero, if each year is independent and normally distributed.
 */
export const shortfallChance = (
  premium: number,
  volatility: number,
  years: number,
) => {
  if (volatility <= 0) return premium > 0 ? 0 : premium < 0 ? 1 : 0.5
  return normalCdf((-premium * Math.sqrt(years)) / volatility)
}

export const patienceCurve = ({
  premium,
  volatility,
}: PatienceValues): ChartDatum[] =>
  Array.from({ length: PATIENCE_YEARS }, (_, index) => ({
    anios: index + 1,
    probabilidad: shortfallChance(premium, volatility, index + 1),
  }))

export const patienceStats = ({
  premium,
  volatility,
}: PatienceValues): StatItem[] =>
  PATIENCE_MARKS.map((years) => ({
    id: `anios-${years}`,
    label: years === 1 ? 'A 1 año' : `A ${formatNumber(years)} años`,
    value: formatPercent(shortfallChance(premium, volatility, years)),
  }))

export const patienceReading = ({ premium, volatility }: PatienceValues) => {
  if (isZero(premium))
    return `Sin prima, la probabilidad se queda en ${formatPercent(0.5, 0)} a cualquier plazo: el tiempo no ayuda cuando no hay nada que cobrar.`
  return `Con una prima supuesta de ${formatPercent(premium)} al año y una volatilidad de ${formatPercent(volatility, 0)}, la prima acumulada en 10 años queda en negativo con una probabilidad de ${formatPercent(shortfallChance(premium, volatility, 10))}, y la acumulada en 20 años, con una de ${formatPercent(shortfallChance(premium, volatility, 20))}. Una década mala cabe dentro de una prima que sí existe.`
}

const cellsBy = (read: (fund: FactorFund) => string) =>
  Object.fromEntries(FACTOR_FUNDS.map((fund) => [fund.id, read(fund)]))

export const factorFundRows = (): CompareRow[] => [
  { id: 'factor', label: 'Factor', cells: cellsBy((fund) => fund.factor) },
  {
    id: 'gasto',
    label: 'Gasto anual',
    cells: cellsBy((fund) => formatPercent(fund.expense, 2)),
  },
  {
    id: 'activos',
    label: 'Activos netos',
    cells: cellsBy((fund) =>
      fund.assets === null
        ? NOT_SHOWN
        : `${formatDollars(fund.assets)} millones`,
    ),
  },
  {
    id: 'inicio',
    label: 'Inicio',
    cells: cellsBy((fund) =>
      fund.inception === null ? NOT_SHOWN : formatDate(fund.inception),
    ),
  },
  {
    id: 'acciones',
    label: 'Acciones en cartera',
    cells: cellsBy((fund) =>
      fund.holdings === null ? NOT_SHOWN : formatNumber(fund.holdings),
    ),
  },
  {
    id: 'rendimiento',
    label: 'Rendimiento en 2026',
    cells: cellsBy(
      (fund) =>
        `${formatSignedPercent(fund.yearReturn, 2)} al ${formatDate(fund.returnDate)}`,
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

export const scoreClaim = (score: DrillScore, isRight: boolean) => ({
  right: score.right + (isRight ? 1 : 0),
  total: score.total + 1,
  streak: isRight ? score.streak + 1 : 0,
})

export const claimStats = (score: DrillScore, turn: number): StatItem[] => [
  {
    id: 'caso',
    label: 'Afirmación',
    value: `${formatNumber(((turn - 1) % CLAIMS.length) + 1)} de ${formatNumber(CLAIMS.length)}`,
  },
  {
    id: 'aciertos',
    label: 'Aciertos',
    value: `${formatNumber(score.right)} de ${formatNumber(score.total)}`,
  },
  {
    id: 'racha',
    label: 'Racha',
    value: formatNumber(score.streak),
    tone: score.streak >= 3 ? 'good' : 'default',
  },
]

export const claimFeedback = (round: Claim, picked: Verdict | null) => {
  if (picked === null) return ''
  return picked === round.verdict
    ? `Correcto. ${round.reason}`
    : `Es «${verdictName(round.verdict)}». ${round.reason}`
}
