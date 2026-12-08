import {
  CFD_LOSS_FIGURES,
  CURRENCIES,
  DUEL_CHART_LABEL,
  DUEL_HIGH_RISK,
  DUEL_LEGEND,
  DUEL_LOW_RISK,
  DUEL_SERIES,
  FAN_CHART_LABEL,
  FAN_LEGEND,
  FAN_SERIES,
  GAP_EXAMPLE,
  GAP_THRESHOLD,
  INDEX_DRAWDOWNS,
  JOURNAL_MAX_R,
  JOURNAL_MAX_TRADES,
  JOURNAL_QUICK,
  JOURNAL_SMALL_SAMPLE,
  KELLY_FLAT_SPAN,
  KELLY_MAX_FRACTION,
  KELLY_SHIFT,
  KELLY_SPAN,
  KELLY_STEPS,
  LEGEND_DASHES,
  LEGEND_SWATCHES,
  LEVERAGE_PATH,
  RECOVERY_LEVELS,
  RECOVERY_MAX_YEARS,
  SIZER_FIELDS,
  STREAK_CHART_POINTS,
  STREAK_RUNS,
  STREAK_SAMPLE_PATHS,
  STREAK_SEED,
  STREAK_START,
  STREAK_TABLE_RISKS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import type {
  ChangeSizerField,
  Currency,
  CurrencyId,
  GapExample,
  JournalRow,
  JournalSummary,
  JournalTone,
  JournalTrade,
  KellySummary,
  KellyValues,
  LegendEntry,
  LeverageInput,
  LeverageRun,
  LeverageValues,
  LossFigure,
  PositionInput,
  PositionSize,
  ProtectionId,
  QuickAdd,
  RecoveryValues,
  SequenceDuel,
  SizerField,
  SizerFieldId,
  SizerInputs,
  StreakRuns,
  StreakValues,
  StreakView,
  ViewPanel,
} from '@/app/(es)/gestion-de-riesgo/types'
import { CHART_COLORS } from '@/lib/charts/constants'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import type { CompareRow } from '@/lib/course/types'
import type { ValueFormat } from '@/lib/format/types'
import {
  formatColones,
  formatNumber,
  formatPercent,
  formatSignedPercent,
  formatValue,
} from '@/lib/format/utils'
import { Tape } from '@/lib/market/tape'
import type { Scenario } from '@/lib/market/types'
import { quantile, seeded } from '@/lib/sim/random'
import type { Edge } from '@/lib/sim/trading'
import {
  equityPath,
  expectancy,
  kelly,
  maxDrawdown,
  outcomes,
  recoveryGain,
  recoveryYears,
  streakProbability,
} from '@/lib/sim/trading'

/** Absorbs binary rounding, so 50 / 2.5 counts as 20 units and not 19. */
const EPSILON = 1e-9
/** Shown in a stat that has nothing to report yet. */
const NO_VALUE = 'n/d'

export const share = (part: number, whole: number) =>
  whole > 0 ? part / whole : 0

const unitsLabel = (units: number) =>
  units === 1 ? '1 unidad' : `${formatNumber(units)} unidades`

/** "+2,1R": a result in multiples of the money risked. */
const formatR = (value: number, digits = 1) =>
  `${value > 0 ? '+' : ''}${formatNumber(value, digits)}R`

export const toneOf = (value: number) =>
  value > 0 ? 'good' : value < 0 ? 'bad' : 'default'

/** A risk setting with only the decimals it needs: 2%, 0,5%, 0,25%. */
const riskPercent = (value: number) => {
  const hundredths = Math.round(value * 10000)
  const digits = hundredths % 100 === 0 ? 0 : hundredths % 10 === 0 ? 1 : 2
  return formatPercent(value, digits)
}

/** Tailwind classes of the small line drawn next to a legend label. */
export const legendSwatch = ({ color, dashed }: LegendEntry) =>
  dashed ? LEGEND_DASHES[color] : LEGEND_SWATCHES[color]

/* ── position size ── */

export const findCurrency = (id: CurrencyId) =>
  CURRENCIES.find((item) => item.value === id) ?? CURRENCIES[0]

/** Each currency keeps its own typed values, so switching back restores them. */
export const sizerDefaults = (): Record<CurrencyId, SizerInputs> => ({
  dollars: { ...findCurrency('dollars').defaults },
  colones: { ...findCurrency('colones').defaults },
})

export const updateSizerInputs = (
  inputs: Record<CurrencyId, SizerInputs>,
  currency: CurrencyId,
  field: SizerFieldId,
  value: string,
): Record<CurrencyId, SizerInputs> => ({
  ...inputs,
  [currency]: { ...inputs[currency], [field]: value },
})

/** Reads a typed amount; anything that is not a positive number counts as 0. */
export const parseAmount = (text: string) => {
  const value = Number(text.trim().replace(',', '.'))
  return Number.isFinite(value) && value > 0 ? value : 0
}

export const toPositionInput = (
  inputs: SizerInputs,
  risk: number,
): PositionInput => ({
  account: parseAmount(inputs.account),
  risk,
  entry: parseAmount(inputs.entry),
  stop: parseAmount(inputs.stop),
  commission: parseAmount(inputs.commission),
})

/**
 * Units that keep the loss at the stop inside the risk budget, rounded down.
 * Commissions come out of the budget first.
 */
export const positionSize = ({
  account,
  risk,
  entry,
  stop,
  commission,
}: PositionInput): PositionSize => {
  const budget = account * risk
  const distance = Math.abs(entry - stop)
  const base: PositionSize = {
    status: 'incompleto',
    side: stop > entry ? 'venta' : 'compra',
    budget,
    distance,
    distanceShare: share(distance, entry),
    exactUnits: 0,
    units: 0,
    value: 0,
    atRisk: 0,
    riskShare: 0,
    accountShare: 0,
    cashUnits: 0,
    cashRisk: 0,
  }

  if (account <= 0 || entry <= 0 || stop <= 0) return base
  if (distance === 0) return { ...base, status: 'sin-distancia' }

  const exactUnits = Math.max(0, budget - commission) / distance
  const units = Math.floor(exactUnits + EPSILON)
  const cashUnits = Math.floor(account / entry + EPSILON)
  const sized: PositionSize = {
    ...base,
    status: 'sin-unidades',
    exactUnits,
    cashUnits,
    cashRisk: cashUnits * distance + commission,
  }

  if (units < 1) return sized

  const value = units * entry
  const atRisk = units * distance + commission

  return {
    ...sized,
    status: value > account + EPSILON ? 'apalancada' : 'ok',
    units,
    value,
    atRisk,
    riskShare: atRisk / account,
    accountShare: value / account,
  }
}

export const buildSizerFields = (
  inputs: SizerInputs,
  currency: Currency,
  onChange: ChangeSizerField,
): SizerField[] =>
  SIZER_FIELDS.map((field) => ({
    id: field.id,
    label: field.label,
    value: inputs[field.id],
    step: currency.steps[field.id],
    prefix: currency.symbol,
    onChange: (event) => onChange(field.id, event.target.value),
  }))

export const sizerStats = (
  size: PositionSize,
  format: ValueFormat,
): StatItem[] => {
  const hasUnits = size.status === 'ok' || size.status === 'apalancada'
  const hasDistance = hasUnits || size.status === 'sin-unidades'

  return [
    {
      id: 'unidades',
      label: 'Unidades',
      value: hasDistance ? formatNumber(size.units) : NO_VALUE,
      hint: hasDistance
        ? `Sin redondear: ${formatNumber(size.exactUnits, 2)}`
        : undefined,
      tone: hasUnits ? 'accent' : 'default',
    },
    {
      id: 'valor',
      label: 'Valor de la posición',
      value: hasUnits ? formatValue(size.value, format) : NO_VALUE,
      hint: hasUnits
        ? `${formatPercent(size.accountShare, 0)} de la cuenta`
        : undefined,
      tone: size.status === 'apalancada' ? 'bad' : 'default',
    },
    {
      id: 'riesgo',
      label: 'Plata en riesgo',
      value: hasUnits ? formatValue(size.atRisk, format) : NO_VALUE,
      hint: hasUnits
        ? `${formatPercent(size.riskShare, 2)} de la cuenta`
        : undefined,
    },
    {
      id: 'distancia',
      label: 'Distancia al stop',
      value: hasDistance ? formatValue(size.distance, format) : NO_VALUE,
      hint: hasDistance
        ? `${formatPercent(size.distanceShare)} del precio de entrada`
        : undefined,
    },
  ]
}

export const sizerReading = (
  size: PositionSize,
  input: PositionInput,
  format: ValueFormat,
) => {
  if (size.status === 'incompleto')
    return 'Escriba la cuenta, el precio de entrada y el precio del stop con números mayores que cero.'
  if (size.status === 'sin-distancia')
    return 'El stop está en el mismo precio que la entrada. Sin distancia entre los dos no hay pérdida que medir ni tamaño que calcular.'

  const budget = `Con ${formatValue(input.account, format)} en la cuenta y ${riskPercent(input.risk)} de riesgo, esta operación puede perder ${formatValue(size.budget, format)}.`
  const perUnit = formatValue(size.distance, format)

  if (size.status === 'sin-unidades')
    return input.commission >= size.budget
      ? `${budget} Las comisiones (${formatValue(input.commission, format)}) se llevan todo ese presupuesto antes de comprar una sola unidad.`
      : `${budget} Cada unidad arriesga ${perUnit}, así que no alcanza para una unidad entera. Con un instrumento que acepte fracciones serían ${formatNumber(size.exactUnits, 2)} unidades.`

  const costs = input.commission > 0 ? ', comisiones incluidas' : ''
  const short =
    size.side === 'venta'
      ? ' El stop está por encima de la entrada, así que el cálculo corresponde a una venta en corto.'
      : ''

  return `${budget} Cada unidad arriesga ${perUnit}, así que caben ${unitsLabel(size.units)}. Si el stop se ejecuta en su precio, la pérdida es ${formatValue(size.atRisk, format)}${costs}: eso es 1R en esta operación.${short}`
}

/** Says what the account can afford when the sized position needs a loan. */
export const sizerWarning = (
  size: PositionSize,
  input: PositionInput,
  format: ValueFormat,
) => {
  if (size.status !== 'apalancada') return ''

  const cash =
    size.cashUnits < 1
      ? 'no alcanza ni para una unidad'
      : `caben ${unitsLabel(size.cashUnits)}, que arriesgan ${formatValue(size.cashRisk, format)} (${formatPercent(share(size.cashRisk, input.account), 2)} de la cuenta)`

  return `La posición vale ${formatValue(size.value, format)}, ${formatNumber(size.accountShare, 1)} veces la plata de la cuenta: solo se abre con plata prestada. Sin préstamo ${cash}.`
}

/* ── stops ── */

/**
 * Bought at the entry, stop below, then a session that opens under the stop.
 * Built once: the tape is seeded, so server and browser draw the same bars.
 */
const buildGapScene = (): Scenario => {
  const { entry, stop, open } = GAP_EXAMPLE
  const tape = new Tape(47.2, 43)
  tape.to(48.6, 6).to(entry, 5)
  const bought = tape.i
  tape.chop(4, 0.35).to(48.4, 4)
  tape.bar({ gap: open - tape.c, body: -0.7, up: 0.35, dn: 0.4, vol: 2.4 })
  const gapped = tape.i
  tape.to(42.8, 5)

  return {
    bars: tape.bars,
    levels: [
      { price: entry, label: 'Entrada', tone: 'primary' },
      { price: stop, label: 'Stop', tone: 'bear', dashed: true },
    ],
    markers: [
      { at: bought, side: 'under', text: 'Compra', tone: 'primary' },
      { at: gapped, side: 'over', text: `Abre en ${open}`, tone: 'bear' },
    ],
  }
}

const GAP_SCENE = buildGapScene()

export const gapScene = () => GAP_SCENE

/** Loss per unit when the stop fills at the opening price after the gap, in R. */
export const gapLossR = ({ entry, stop, open }: GapExample) =>
  (open - entry) / (entry - stop)

/* ── loss and recovery ── */

export const roundShare = (value: number) => Math.round(value * 100) / 100

/** Gain needed after each reference loss, with the chosen loss highlighted. */
export const recoveryBars = (loss: number): ChartDatum[] => {
  const picked = roundShare(loss)

  return [...new Set([...RECOVERY_LEVELS, picked])]
    .sort((a, b) => a - b)
    .map((level) => ({
      level: formatPercent(level, 0),
      gain: recoveryGain(level),
      fill: level === picked ? CHART_COLORS.bear : CHART_COLORS.muted,
    }))
}

/** What is left of the account, compounding at `rate` until it is whole again. */
export const recoveryPath = ({ loss, rate }: RecoveryValues): ChartDatum[] => {
  const years = Math.min(
    RECOVERY_MAX_YEARS,
    Math.max(3, Math.ceil(recoveryYears(loss, rate)) + 1),
  )

  return Array.from({ length: years + 1 }, (_, year) => ({
    year,
    value: (1 - loss) * (1 + rate) ** year,
  }))
}

export const recoveryStats = ({ loss, rate }: RecoveryValues): StatItem[] => [
  {
    id: 'perdida',
    label: 'Pérdida',
    value: formatPercent(-loss, 0),
    tone: 'bad',
  },
  {
    id: 'ganancia',
    label: 'Ganancia para volver',
    value: formatSignedPercent(recoveryGain(loss)),
    tone: 'accent',
  },
  {
    id: 'queda',
    label: 'De cada ₡100 quedan',
    value: formatColones(100 * (1 - loss)),
  },
  {
    id: 'anos',
    label: 'Años para recuperar',
    value: formatNumber(recoveryYears(loss, rate), 1),
    hint: `Al ${formatPercent(rate)} anual supuesto`,
  },
]

export const recoveryReading = ({ loss, rate }: RecoveryValues) => {
  const years = recoveryYears(loss, rate)
  const beyond =
    years > RECOVERY_MAX_YEARS
      ? `, más de los ${formatNumber(RECOVERY_MAX_YEARS)} que muestra el gráfico`
      : ''

  return `Después de perder ${formatPercent(loss, 0)}, lo que queda tiene que ganar ${formatPercent(recoveryGain(loss))} para volver al punto de partida. Con un rendimiento supuesto de ${formatPercent(rate)} al año, sin aportes ni retiros, eso toma ${formatNumber(years, 1)} años${beyond}. El rendimiento es un supuesto para hacer la cuenta: nadie lo tiene asegurado.`
}

export const drawdownRows = (): CompareRow[] =>
  INDEX_DRAWDOWNS.map((item) => ({
    id: item.id,
    label: item.label,
    cells: {
      periodo: item.period,
      caida: formatPercent(-item.loss, 2),
      ganancia: formatSignedPercent(recoveryGain(item.loss)),
      recuperacion: item.recovery,
    },
  }))

/* ── losing streaks and risk of ruin ── */

/** Share of the account gone after `losses` losing trades in a row. */
export const streakLoss = (risk: number, losses: number) =>
  1 - (1 - risk) ** losses

export const streakLossRows = (): CompareRow[] =>
  STREAK_TABLE_RISKS.map((risk) => ({
    id: `riesgo-${Math.round(risk * 100)}`,
    label: `${formatPercent(risk, 0)} por operación`,
    cells: {
      diez: formatPercent(-streakLoss(risk, 10)),
      veinte: formatPercent(-streakLoss(risk, 20)),
      volver: formatSignedPercent(recoveryGain(streakLoss(risk, 20))),
    },
  }))

export const longestLosingStreak = (wins: boolean[]) => {
  let longest = 0
  let current = 0
  for (const win of wins) {
    current = win ? 0 : current + 1
    longest = Math.max(longest, current)
  }
  return longest
}

/**
 * Each run has its own seed, so a run keeps the same draws when the reader
 * changes the risk, and only gets longer when they add trades.
 */
const runOutcomes = (values: StreakValues, sample: number, run: number) =>
  outcomes(
    Math.round(values.trades),
    values.winRate,
    seeded(STREAK_SEED + sample * 7919 + run * 613),
  )

/** Trade numbers to draw: evenly spaced, always including the last one. */
const chartIndexes = (trades: number) => {
  const step = Math.max(1, Math.ceil(trades / STREAK_CHART_POINTS))
  const indexes = Array.from(
    { length: Math.floor(trades / step) + 1 },
    (_, index) => index * step,
  )
  return indexes[indexes.length - 1] === trades ? indexes : [...indexes, trades]
}

/** Runs the method STREAK_RUNS times and summarises where the accounts go. */
export const simulateStreaks = (
  values: StreakValues,
  sample: number,
): StreakRuns => {
  const paths = Array.from({ length: STREAK_RUNS }, (_, run) =>
    equityPath(
      runOutcomes(values, sample, run),
      values.payoff,
      values.risk,
      STREAK_START,
    ),
  )
  const finals = paths
    .map((path) => path[path.length - 1])
    .sort((a, b) => a - b)
  const hits = paths.filter(
    (path) => maxDrawdown(path) >= values.drawdown - EPSILON,
  )

  const fan = chartIndexes(Math.round(values.trades)).map((index) => {
    const column = paths.map((path) => path[index]).sort((a, b) => a - b)
    const datum: ChartDatum = {
      trade: index,
      p10: quantile(column, 0.1),
      median: quantile(column, 0.5),
      p90: quantile(column, 0.9),
    }
    paths.slice(0, STREAK_SAMPLE_PATHS).forEach((path, position) => {
      datum[`path${position + 1}`] = path[index]
    })
    return datum
  })

  return {
    fan,
    hitShare: hits.length / STREAK_RUNS,
    median: quantile(finals, 0.5),
    p10: quantile(finals, 0.1),
    p90: quantile(finals, 0.9),
  }
}

export const streakStats = (
  values: StreakValues,
  runs: StreakRuns,
): StatItem[] => {
  const edge = expectancy(values)
  const trades = Math.round(values.trades)
  const streak = Math.round(values.streak)

  return [
    {
      id: 'esperanza',
      label: 'Esperanza por operación',
      value: formatR(edge, 2),
      tone: toneOf(edge),
    },
    {
      id: 'racha',
      label: `Racha de ${formatNumber(streak)} pérdidas o más`,
      value: formatPercent(
        streakProbability(trades, 1 - values.winRate, streak),
        0,
      ),
      hint: `Probabilidad en ${formatNumber(trades)} operaciones`,
    },
    {
      id: 'ruina',
      label: `Caída de ${formatPercent(values.drawdown, 0)} o más`,
      value: formatPercent(runs.hitShare, 0),
      hint: `De ${formatNumber(STREAK_RUNS)} trayectorias simuladas`,
      tone: runs.hitShare >= 0.25 ? 'bad' : 'default',
    },
    {
      id: 'mediana',
      label: 'Resultado mediano',
      value: formatSignedPercent(runs.median / STREAK_START - 1, 0),
      hint: 'Sobre la cuenta inicial',
    },
  ]
}

export const streakReading = (values: StreakValues, runs: StreakRuns) => {
  const edge = expectancy(values)
  const trades = Math.round(values.trades)
  const streak = Math.round(values.streak)
  const method = `Con ${formatPercent(values.winRate, 0)} de aciertos y ganancias de ${formatNumber(values.payoff, 1)} veces la pérdida, el método`
  const fallen = `${formatPercent(runs.hitShare, 0)} de las ${formatNumber(STREAK_RUNS)} trayectorias pasaron por una caída de ${formatPercent(values.drawdown, 0)} o más`

  if (edge <= 0)
    return `${method} ${edge < 0 ? `pierde en promedio ${formatNumber(-edge, 2)}R por operación` : 'no gana ni pierde en promedio'}. Ningún tamaño de posición corrige eso: arriesgar menos solo hace más lenta la caída. Con ${riskPercent(values.risk)} por operación, ${fallen}.`

  return `${method} gana en promedio ${formatNumber(edge, 2)}R por operación. Aun así, una racha de ${formatNumber(streak)} pérdidas seguidas tiene ${formatPercent(streakProbability(trades, 1 - values.winRate, streak), 0)} de probabilidad de aparecer en ${formatNumber(trades)} operaciones, y con ${riskPercent(values.risk)} de riesgo por operación, ${fallen}.`
}

/** The first run of the sample, sized at 1% and at 5%. */
export const duelSequence = (
  values: StreakValues,
  sample: number,
): SequenceDuel => {
  const wins = runOutcomes(values, sample, 0)
  const low = equityPath(wins, values.payoff, DUEL_LOW_RISK, STREAK_START)
  const high = equityPath(wins, values.payoff, DUEL_HIGH_RISK, STREAK_START)
  const won = wins.filter(Boolean).length

  return {
    data: low.map((value, trade) => ({ trade, low: value, high: high[trade] })),
    wins: won,
    losses: wins.length - won,
    longestStreak: longestLosingStreak(wins),
    low: { final: low[low.length - 1], drawdown: maxDrawdown(low) },
    high: { final: high[high.length - 1], drawdown: maxDrawdown(high) },
  }
}

export const duelStats = (duel: SequenceDuel): StatItem[] => [
  {
    id: 'caida-baja',
    label: 'Peor caída con 1%',
    value: formatPercent(-duel.low.drawdown),
  },
  {
    id: 'caida-alta',
    label: 'Peor caída con 5%',
    value: formatPercent(-duel.high.drawdown),
    tone: 'bad',
  },
  {
    id: 'final-bajo',
    label: 'Resultado con 1%',
    value: formatSignedPercent(duel.low.final / STREAK_START - 1, 0),
    tone: toneOf(duel.low.final - STREAK_START),
  },
  {
    id: 'final-alto',
    label: 'Resultado con 5%',
    value: formatSignedPercent(duel.high.final / STREAK_START - 1, 0),
    tone: toneOf(duel.high.final - STREAK_START),
  },
]

export const duelReading = (duel: SequenceDuel) => {
  const sequence = `La secuencia tiene ${formatNumber(duel.wins)} aciertos y ${formatNumber(duel.losses)} fallos, con una racha de hasta ${formatNumber(duel.longestStreak)} pérdidas seguidas.`
  const low = `Con 1% por operación, la peor caída fue de ${formatPercent(duel.low.drawdown)} y la cuenta terminó en ${formatSignedPercent(duel.low.final / STREAK_START - 1, 0)}.`
  const high = `Con 5%, los mismos resultados en el mismo orden la hicieron caer ${formatPercent(duel.high.drawdown)}, una caída que pedía ganar ${formatPercent(recoveryGain(duel.high.drawdown))} para volver, y terminó en ${formatSignedPercent(duel.high.final / STREAK_START - 1, 0)}.`
  const verdict =
    duel.high.final > duel.low.final
      ? 'Arriesgar más terminó mejor porque la simulación conoce la ventaja del método con exactitud; en una cuenta real esa ventaja es una estimación.'
      : 'Con los mismos resultados, arriesgar 5% terminó peor que arriesgar 1%.'

  return `${sequence} ${low} ${high} ${verdict}`
}

/** Chart, stats and reading of the view the reader picked; only that one is computed. */
export const streakPanel = (
  view: StreakView,
  values: StreakValues,
  sample: number,
): ViewPanel => {
  if (view === 'comparacion') {
    const duel = duelSequence(values, sample)
    return {
      chart: {
        label: DUEL_CHART_LABEL,
        data: duel.data,
        series: DUEL_SERIES,
        legend: DUEL_LEGEND,
      },
      stats: duelStats(duel),
      reading: duelReading(duel),
    }
  }

  const runs = simulateStreaks(values, sample)
  return {
    chart: {
      label: FAN_CHART_LABEL,
      data: runs.fan,
      series: FAN_SERIES,
      legend: FAN_LEGEND,
    },
    stats: streakStats(values, runs),
    reading: streakReading(values, runs),
  }
}

/* ── leverage and liquidation ── */

/**
 * Adverse move that takes the account down to the maintenance requirement.
 * Maintenance is a share of the initial margin rate, applied to the current
 * value of the position: with 2:1 and 50% it is the 25% of market value that
 * US margin accounts use.
 */
export const marginCallDrop = ({ leverage, maintenance }: LeverageValues) =>
  leverage <= 1 ? 1 : (1 - maintenance) / (leverage - maintenance)

/** Adverse move that leaves nothing of the deposit. */
export const wipeoutDrop = (leverage: number) => 1 / leverage

export const toLeverageInput = (
  values: LeverageValues,
  protection: ProtectionId,
): LeverageInput => ({ ...values, isProtected: protection === 'con' })

/**
 * A long position opened at the first price of the example path and held with
 * `leverage`. The platform sells at the close of the first session in which
 * the account is below the requirement, whatever that close is.
 */
export const leverageRun = ({
  leverage,
  maintenance,
  isProtected,
}: LeverageInput): LeverageRun => {
  const ratios = LEVERAGE_PATH.map((price) => price / LEVERAGE_PATH[0])
  const equities = ratios.map((ratio) => 1 + leverage * (ratio - 1))
  const floors = ratios.map((ratio) => maintenance * ratio)
  const breach =
    leverage > 1
      ? equities.findIndex(
          (equity, session) => equity < floors[session] - EPSILON,
        )
      : -1
  const isLiquidated = breach >= 0
  const last = ratios.length - 1
  const rawEquity = equities[isLiquidated ? breach : last]
  const finalEquity =
    isLiquidated && isProtected ? Math.max(0, rawEquity) : rawEquity
  const callDrop = marginCallDrop({ leverage, maintenance })

  return {
    data: ratios.map((ratio, session) => ({
      session,
      unlevered: ratio,
      levered:
        isLiquidated && session >= breach ? finalEquity : equities[session],
      floor:
        leverage > 1 && (!isLiquidated || session <= breach)
          ? floors[session]
          : null,
    })),
    callDrop,
    wipeDrop: wipeoutDrop(leverage),
    equityAtCall: 1 - leverage * callDrop,
    liquidatedAt: isLiquidated ? breach : null,
    liquidationDrop: isLiquidated ? 1 - ratios[breach] : 0,
    isGap:
      breach > 0 && ratios[breach] / ratios[breach - 1] - 1 <= -GAP_THRESHOLD,
    rawEquity,
    finalEquity,
    unleveredFinal: ratios[last],
    maxDrop: 1 - Math.min(...ratios),
  }
}

export const leverageStats = (
  { leverage }: LeverageValues,
  run: LeverageRun,
): StatItem[] => [
  {
    id: 'llamada',
    label: 'Llamada de margen',
    value: leverage > 1 ? formatPercent(-run.callDrop) : 'No hay',
    hint:
      leverage > 1
        ? 'Movimiento en contra desde la entrada'
        : 'Sin préstamo no hay margen que reponer',
    tone: 'accent',
  },
  {
    id: 'cero',
    label: 'Cuenta en cero',
    value: formatPercent(-run.wipeDrop),
    hint: 'Movimiento en contra desde la entrada',
  },
  {
    id: 'ejemplo',
    label: 'En el ejemplo',
    value: run.liquidatedAt === null ? 'Sigue abierta' : 'Liquidada',
    hint:
      run.liquidatedAt === null
        ? `La caída máxima fue de ${formatPercent(run.maxDrop)}`
        : `En la sesión ${formatNumber(run.liquidatedAt)}`,
    tone: run.liquidatedAt === null ? 'good' : 'bad',
  },
  {
    id: 'saldo',
    label: 'Queda del depósito',
    value: formatPercent(run.finalEquity),
    hint: `Sin apalancar: ${formatPercent(run.unleveredFinal)}`,
    tone: run.finalEquity < 0.5 ? 'bad' : 'default',
  },
]

export const leverageReading = (
  { leverage, isProtected }: LeverageInput,
  run: LeverageRun,
) => {
  const unlevered = formatPercent(run.unleveredFinal)

  if (leverage <= 1)
    return `Sin apalancamiento la cuenta sigue al precio: baja ${formatPercent(run.maxDrop)} en el peor momento y termina con ${unlevered} del depósito. No hay préstamo, así que nadie puede forzar la venta.`

  const call = `Con apalancamiento de ${formatNumber(leverage)} a 1, la llamada de margen llega cuando el precio cae ${formatPercent(run.callDrop)}`

  if (run.liquidatedAt === null)
    return `${call}. El recorrido de ejemplo cae ${formatPercent(run.maxDrop)} como máximo, así que la posición sigue abierta y termina con ${formatPercent(run.finalEquity)} del depósito, contra ${unlevered} sin apalancar.`

  const sale = `la plataforma vende en la sesión ${formatNumber(run.liquidatedAt)}, con el precio ${formatPercent(run.liquidationDrop)} abajo`
  const lead = run.isGap
    ? `${call}, y ahí habría quedado ${formatPercent(run.equityAtCall)} del depósito. El hueco se saltó ese nivel: ${sale}`
    : `${call}. Ahí ${sale}`

  if (run.rawEquity < 0)
    return isProtected
      ? `${lead}, y la pérdida supera el depósito. Con protección de saldo negativo la cuenta queda en cero y la plataforma absorbe el resto.`
      : `${lead}, y la pérdida supera el depósito: la cuenta queda en ${formatPercent(run.rawEquity)} y esa diferencia es una deuda con la plataforma.`

  return `${lead}, y queda ${formatPercent(run.finalEquity)} del depósito. La misma compra sin apalancar termina con ${unlevered}.`
}

const lossShare = ({ low, high, isFloor }: LossFigure) =>
  high === undefined
    ? `${isFloor ? 'Más de ' : ''}${formatPercent(low, 0)}`
    : `${formatPercent(low, 0)} a ${formatPercent(high, 0)}`

export const cfdLossRows = (): CompareRow[] =>
  CFD_LOSS_FIGURES.map((figure) => ({
    id: figure.id,
    label: figure.who,
    cells: {
      que: figure.what,
      periodo: figure.period,
      pierden: lossShare(figure),
    },
  }))

/* ── Kelly ── */

/** Expected log growth per trade when risking `fraction` of the account. */
export const logGrowth = ({ winRate, payoff }: Edge, fraction: number) =>
  winRate * Math.log(1 + fraction * payoff) +
  (1 - winRate) * Math.log(1 - fraction)

/** Where the growth curve crosses zero again, to the right of Kelly. */
const zeroGrowthFraction = (edge: Edge, full: number) => {
  if (full <= 0) return 0
  let low = full
  let high = 1 - 1e-12
  for (let step = 0; step < 60; step += 1) {
    const middle = (low + high) / 2
    if (logGrowth(edge, middle) > 0) low = middle
    else high = middle
  }
  return (low + high) / 2
}

export const kellySummary = ({
  winRate,
  payoff,
}: KellyValues): KellySummary => {
  const edge = { winRate, payoff }
  const full = Math.max(0, kelly(edge))
  const shifted = { winRate: Math.max(0, winRate - KELLY_SHIFT), payoff }

  return {
    full,
    half: full / 2,
    halfShare: full > 0 ? logGrowth(edge, full / 2) / logGrowth(edge, full) : 0,
    zero: zeroGrowthFraction(edge, full),
    shiftedRate: shifted.winRate,
    shiftedFull: Math.max(0, kelly(shifted)),
    shiftedGrowth: logGrowth(shifted, full),
  }
}

/**
 * Growth against the fraction risked. The grid is a multiple of Kelly, so half
 * Kelly, Kelly and twice Kelly are always exact points of the curve.
 */
export const kellyCurve = (values: KellyValues): ChartDatum[] => {
  const { full } = kellySummary(values)
  const hasEdge = full > 0
  const step = (hasEdge ? full : KELLY_FLAT_SPAN / 2) / KELLY_STEPS
  const limit = hasEdge
    ? Math.min(full * KELLY_SPAN, KELLY_MAX_FRACTION)
    : KELLY_FLAT_SPAN

  return Array.from(
    { length: Math.floor(limit / step + EPSILON) + 1 },
    (_, index) => {
      const growth = logGrowth(values, index * step)
      return {
        fraction: index * step,
        growth,
        safe: hasEdge && index <= KELLY_STEPS / 2 ? growth : null,
        over: !hasEdge || index >= KELLY_STEPS ? growth : null,
      }
    },
  )
}

export const kellyStats = (values: KellyValues): StatItem[] => {
  const summary = kellySummary(values)
  const hasEdge = summary.full > 0

  return [
    {
      id: 'kelly',
      label: 'Kelly completo',
      value: formatPercent(summary.full),
      hint: hasEdge
        ? 'De la cuenta por operación'
        : 'Sin ventaja, la apuesta es cero',
      tone: hasEdge ? 'accent' : 'bad',
    },
    {
      id: 'medio',
      label: 'Medio Kelly',
      value: formatPercent(summary.half),
      hint: hasEdge
        ? `Conserva ${formatPercent(summary.halfShare, 0)} del crecimiento`
        : undefined,
      tone: hasEdge ? 'good' : 'default',
    },
    {
      id: 'cero',
      label: 'Crecimiento cero',
      value: hasEdge ? formatPercent(summary.zero) : NO_VALUE,
      hint: hasEdge ? 'Arriesgar más hace decrecer la cuenta' : undefined,
    },
    {
      id: 'sensibilidad',
      label: `Kelly con ${formatPercent(summary.shiftedRate, 0)} de aciertos`,
      value: formatPercent(summary.shiftedFull),
      hint: 'Cinco puntos menos de aciertos',
    },
  ]
}

export const kellyReading = (values: KellyValues) => {
  const summary = kellySummary(values)
  const method = `Con ${formatPercent(values.winRate, 0)} de aciertos y ganancias de ${formatNumber(values.payoff, 1)} veces la pérdida`

  if (summary.full <= 0)
    return `${method}, el método no tiene ventaja y Kelly da cero. Toda la curva queda bajo cero: cualquier fracción que se arriesgue hace decrecer la cuenta a largo plazo.`

  const full = formatPercent(summary.full)
  const drift =
    summary.shiftedFull <= 0
      ? 'Kelly sería cero y todo lo arriesgado sobraría'
      : summary.shiftedGrowth < 0
        ? `Kelly bajaría a ${formatPercent(summary.shiftedFull)} y arriesgar ${full} haría decrecer la cuenta`
        : `Kelly bajaría a ${formatPercent(summary.shiftedFull)} y arriesgar ${full} sería pasarse del pico`

  return `${method}, Kelly da ${full} de la cuenta por operación. Arriesgar la mitad conserva ${formatPercent(summary.halfShare, 0)} del crecimiento. Si la tasa de aciertos real fuera ${formatPercent(summary.shiftedRate, 0)}, ${drift}.`
}

/* ── journal ── */

const isTrade = (item: unknown): item is JournalTrade =>
  typeof item === 'object' &&
  item !== null &&
  'id' in item &&
  'r' in item &&
  typeof item.id === 'number' &&
  typeof item.r === 'number' &&
  Number.isFinite(item.id) &&
  Number.isFinite(item.r)

/** Whatever is in localStorage, reduced to a valid list of trades. */
export const sanitizeTrades = (stored: unknown): JournalTrade[] =>
  Array.isArray(stored) ? stored.filter(isTrade).slice(-JOURNAL_MAX_TRADES) : []

/** Size of a typed result, in R and without sign; null when it is not a number. */
export const parseResult = (text: string) => {
  const value = Number(text.trim().replace(',', '.'))
  if (text.trim() === '' || !Number.isFinite(value)) return null
  return Math.round(Math.min(Math.abs(value), JOURNAL_MAX_R) * 100) / 100
}

/** The typed size with the sign of the button pressed; a flat trade stays 0. */
export const signedResult = (size: number, sign: 1 | -1) =>
  size === 0 ? 0 : sign * size

export const addTrade = (trades: JournalTrade[], r: number): JournalTrade[] =>
  [
    ...trades,
    { id: trades.reduce((top, trade) => Math.max(top, trade.id), 0) + 1, r },
  ].slice(-JOURNAL_MAX_TRADES)

export const removeTrade = (trades: JournalTrade[], id: number) =>
  trades.filter((trade) => trade.id !== id)

const average = (values: number[]) =>
  values.length === 0
    ? 0
    : values.reduce((sum, value) => sum + value, 0) / values.length

export const journalSummary = (trades: JournalTrade[]): JournalSummary => {
  const results = trades.map((trade) => trade.r)
  const wins = results.filter((r) => r > 0)
  const losses = results.filter((r) => r < 0)

  return {
    count: results.length,
    wins: wins.length,
    winRate: share(wins.length, results.length),
    expectancy: average(results),
    total: results.reduce((sum, r) => sum + r, 0),
    averageWin: average(wins),
    averageLoss: average(losses),
    worst: results.length === 0 ? 0 : Math.min(...results),
  }
}

/** Running total of R, starting from zero before the first trade. */
export const journalCurve = (trades: JournalTrade[]): ChartDatum[] => {
  let total = 0
  return [
    { n: 0, total: 0 },
    ...trades.map((trade, index) => {
      total += trade.r
      return { n: index + 1, total }
    }),
  ]
}

export const journalStats = (summary: JournalSummary): StatItem[] => {
  const hasTrades = summary.count > 0

  return [
    {
      id: 'operaciones',
      label: 'Operaciones',
      value: formatNumber(summary.count),
      hint: hasTrades
        ? `${formatNumber(summary.wins)} con ganancia`
        : undefined,
    },
    {
      id: 'aciertos',
      label: 'Tasa de aciertos',
      value: hasTrades ? formatPercent(summary.winRate, 0) : NO_VALUE,
    },
    {
      id: 'esperanza',
      label: 'Esperanza',
      value: hasTrades ? formatR(summary.expectancy, 2) : NO_VALUE,
      hint: 'Promedio por operación',
      tone: toneOf(summary.expectancy),
    },
    {
      id: 'acumulado',
      label: 'Resultado acumulado',
      value: hasTrades ? formatR(summary.total) : NO_VALUE,
      hint: hasTrades ? `Peor operación: ${formatR(summary.worst)}` : undefined,
      tone: toneOf(summary.total),
    },
  ]
}

export const journalReading = (summary: JournalSummary) => {
  if (summary.count === 0)
    return 'La bitácora está vacía. Anote el resultado de cada operación en múltiplos de R: lo que ganó o perdió, dividido entre lo que arriesgaba.'

  const sizes =
    summary.averageWin > 0 && summary.averageLoss < 0
      ? ` Las ganancias promedian ${formatR(summary.averageWin)} y las pérdidas ${formatR(summary.averageLoss)}.`
      : ''
  const overshoot =
    summary.worst < -1.5
      ? ` La peor operación costó ${formatR(summary.worst)}, más de lo que el stop debía permitir.`
      : ''
  const sample =
    summary.count < JOURNAL_SMALL_SAMPLE
      ? ` Con menos de ${formatNumber(JOURNAL_SMALL_SAMPLE)} operaciones, una sola ganancia grande todavía cambia el promedio.`
      : ''

  const count =
    summary.count === 1
      ? 'En 1 operación'
      : `En ${formatNumber(summary.count)} operaciones`

  return `${count} acertó ${formatPercent(summary.winRate, 0)} de las veces y el promedio fue de ${formatR(summary.expectancy, 2)} por operación.${sizes}${overshoot}${sample}`
}

export const journalTone = (r: number): JournalTone =>
  r > 0 ? 'win' : r < 0 ? 'loss' : 'flat'

export const buildJournalRows = (
  trades: JournalTrade[],
  onRemove: (id: number) => void,
): JournalRow[] =>
  trades.map((trade, index) => ({
    id: trade.id,
    text: formatR(trade.r),
    tone: journalTone(trade.r),
    removeLabel: `Quitar la operación ${formatNumber(index + 1)}, ${formatR(trade.r)}`,
    onRemove: () => onRemove(trade.id),
  }))

export const buildQuickAdds = (onAdd: (r: number) => void): QuickAdd[] =>
  JOURNAL_QUICK.map((r) => ({
    id: `r${r}`,
    text: formatR(r, 0),
    onSelect: () => onAdd(r),
  }))
