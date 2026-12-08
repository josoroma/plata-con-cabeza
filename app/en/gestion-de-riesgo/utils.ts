import {
  GAP_EXAMPLE,
  JOURNAL_QUICK,
  JOURNAL_SMALL_SAMPLE,
  RECOVERY_LEVELS,
  RECOVERY_MAX_YEARS,
  STREAK_RUNS,
  STREAK_START,
  STREAK_TABLE_RISKS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import type {
  ChangeSizerField,
  Currency,
  JournalRow,
  JournalSummary,
  JournalTrade,
  KellyValues,
  LeverageInput,
  LeverageRun,
  LeverageValues,
  LossFigure,
  PositionInput,
  PositionSize,
  QuickAdd,
  RecoveryValues,
  SequenceDuel,
  SizerField,
  SizerInputs,
  StreakRuns,
  StreakValues,
  StreakView,
  ViewPanel,
} from '@/app/(es)/gestion-de-riesgo/types'
import {
  duelSequence,
  journalTone,
  kellySummary,
  roundShare,
  share,
  simulateStreaks,
  streakLoss,
  toneOf,
} from '@/app/(es)/gestion-de-riesgo/utils'
import {
  CFD_LOSS_FIGURES,
  DUEL_CHART_LABEL,
  DUEL_LEGEND,
  DUEL_SERIES,
  FAN_CHART_LABEL,
  FAN_LEGEND,
  FAN_SERIES,
  INDEX_DRAWDOWNS,
  SIZER_FIELDS,
} from '@/app/en/gestion-de-riesgo/constants'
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
} from '@/lib/format-en/utils'
import { Tape } from '@/lib/market/tape'
import type { Scenario } from '@/lib/market/types'
import {
  expectancy,
  recoveryGain,
  recoveryYears,
  streakProbability,
} from '@/lib/sim/trading'

// The English text of the lesson. Position sizing, simulations, the leverage
// run, Kelly and the journal maths come from the Spanish route's utils, so
// both editions compute and draw the same numbers.

/** Shown in a stat that has nothing to report yet. */
const NO_VALUE = 'n/a'

const unitsLabel = (units: number) =>
  units === 1 ? '1 unit' : `${formatNumber(units)} units`

/** "+2.1R": a result in multiples of the money risked. */
const formatR = (value: number, digits = 1) =>
  `${value > 0 ? '+' : ''}${formatNumber(value, digits)}R`

/** A risk setting with only the decimals it needs: 2%, 0.5%, 0.25%. */
const riskPercent = (value: number) => {
  const hundredths = Math.round(value * 10000)
  const digits = hundredths % 100 === 0 ? 0 : hundredths % 10 === 0 ? 1 : 2
  return formatPercent(value, digits)
}

/* ── position size ── */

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
      label: 'Units',
      value: hasDistance ? formatNumber(size.units) : NO_VALUE,
      hint: hasDistance
        ? `Before rounding: ${formatNumber(size.exactUnits, 2)}`
        : undefined,
      tone: hasUnits ? 'accent' : 'default',
    },
    {
      id: 'valor',
      label: 'Position value',
      value: hasUnits ? formatValue(size.value, format) : NO_VALUE,
      hint: hasUnits
        ? `${formatPercent(size.accountShare, 0)} of the account`
        : undefined,
      tone: size.status === 'apalancada' ? 'bad' : 'default',
    },
    {
      id: 'riesgo',
      label: 'Money at risk',
      value: hasUnits ? formatValue(size.atRisk, format) : NO_VALUE,
      hint: hasUnits
        ? `${formatPercent(size.riskShare, 2)} of the account`
        : undefined,
    },
    {
      id: 'distancia',
      label: 'Distance to the stop',
      value: hasDistance ? formatValue(size.distance, format) : NO_VALUE,
      hint: hasDistance
        ? `${formatPercent(size.distanceShare)} of the entry price`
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
    return 'Enter the account, the entry price and the stop price as numbers greater than zero.'
  if (size.status === 'sin-distancia')
    return 'The stop is at the same price as the entry. With no distance between the two there is no loss to measure and no size to calculate.'

  const budget = `With ${formatValue(input.account, format)} in the account and ${riskPercent(input.risk)} risk, this trade can lose ${formatValue(size.budget, format)}.`
  const perUnit = formatValue(size.distance, format)

  if (size.status === 'sin-unidades')
    return input.commission >= size.budget
      ? `${budget} The commissions (${formatValue(input.commission, format)}) take that whole budget before a single unit is bought.`
      : `${budget} Each unit risks ${perUnit}, so the budget does not cover one whole unit. With an instrument that accepts fractions it would be ${formatNumber(size.exactUnits, 2)} units.`

  const costs = input.commission > 0 ? ', commissions included' : ''
  const short =
    size.side === 'venta'
      ? ' The stop is above the entry, so the calculation is for a short sale.'
      : ''

  return `${budget} Each unit risks ${perUnit}, so there is room for ${unitsLabel(size.units)}. If the stop fills at its price, the loss is ${formatValue(size.atRisk, format)}${costs}: that is 1R on this trade.${short}`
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
      ? 'the account cannot pay for even one unit'
      : `there is room for ${unitsLabel(size.cashUnits)}, with ${formatValue(size.cashRisk, format)} at risk (${formatPercent(share(size.cashRisk, input.account), 2)} of the account)`

  return `The position is worth ${formatValue(size.value, format)}, ${formatNumber(size.accountShare, 1)} times the money in the account: it can only be opened with borrowed money. Without a loan, ${cash}.`
}

/* ── stops ── */

/**
 * Bought at the entry, stop below, then a session that opens under the stop.
 * Same tape as the Spanish route, with English labels.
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
      { price: entry, label: 'Entry', tone: 'primary' },
      { price: stop, label: 'Stop', tone: 'bear', dashed: true },
    ],
    markers: [
      { at: bought, side: 'under', text: 'Buy', tone: 'primary' },
      { at: gapped, side: 'over', text: `Opens at ${open}`, tone: 'bear' },
    ],
  }
}

const GAP_SCENE = buildGapScene()

export const gapScene = () => GAP_SCENE

/* ── loss and recovery ── */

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

export const recoveryStats = ({ loss, rate }: RecoveryValues): StatItem[] => [
  {
    id: 'perdida',
    label: 'Loss',
    value: formatPercent(-loss, 0),
    tone: 'bad',
  },
  {
    id: 'ganancia',
    label: 'Gain to get back',
    value: formatSignedPercent(recoveryGain(loss)),
    tone: 'accent',
  },
  {
    id: 'queda',
    label: 'Left of every ₡100',
    value: formatColones(100 * (1 - loss)),
  },
  {
    id: 'anos',
    label: 'Years to recover',
    value: formatNumber(recoveryYears(loss, rate), 1),
    hint: `At an assumed ${formatPercent(rate)} a year`,
  },
]

export const recoveryReading = ({ loss, rate }: RecoveryValues) => {
  const years = recoveryYears(loss, rate)
  const beyond =
    years > RECOVERY_MAX_YEARS
      ? `, more than the ${formatNumber(RECOVERY_MAX_YEARS)} the chart shows`
      : ''

  return `After losing ${formatPercent(loss, 0)}, what is left has to gain ${formatPercent(recoveryGain(loss))} to get back to the starting point. With an assumed return of ${formatPercent(rate)} a year, and no deposits or withdrawals, that takes ${formatNumber(years, 1)} years${beyond}. The return is an assumption to do the arithmetic: nobody has it guaranteed.`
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

export const streakLossRows = (): CompareRow[] =>
  STREAK_TABLE_RISKS.map((risk) => ({
    id: `riesgo-${Math.round(risk * 100)}`,
    label: `${formatPercent(risk, 0)} per trade`,
    cells: {
      diez: formatPercent(-streakLoss(risk, 10)),
      veinte: formatPercent(-streakLoss(risk, 20)),
      volver: formatSignedPercent(recoveryGain(streakLoss(risk, 20))),
    },
  }))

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
      label: 'Expectancy per trade',
      value: formatR(edge, 2),
      tone: toneOf(edge),
    },
    {
      id: 'racha',
      label: `Streak of ${formatNumber(streak)} losses or more`,
      value: formatPercent(
        streakProbability(trades, 1 - values.winRate, streak),
        0,
      ),
      hint: `Probability in ${formatNumber(trades)} trades`,
    },
    {
      id: 'ruina',
      label: `Drawdown of ${formatPercent(values.drawdown, 0)} or more`,
      value: formatPercent(runs.hitShare, 0),
      hint: `Of ${formatNumber(STREAK_RUNS)} simulated paths`,
      tone: runs.hitShare >= 0.25 ? 'bad' : 'default',
    },
    {
      id: 'mediana',
      label: 'Median result',
      value: formatSignedPercent(runs.median / STREAK_START - 1, 0),
      hint: 'On the starting account',
    },
  ]
}

export const streakReading = (values: StreakValues, runs: StreakRuns) => {
  const edge = expectancy(values)
  const trades = Math.round(values.trades)
  const streak = Math.round(values.streak)
  const method = `With a ${formatPercent(values.winRate, 0)} win rate and wins ${formatNumber(values.payoff, 1)} times the size of the loss, the method`
  const fallen = `${formatPercent(runs.hitShare, 0)} of the ${formatNumber(STREAK_RUNS)} paths went through a drawdown of ${formatPercent(values.drawdown, 0)} or more`

  if (edge <= 0)
    return `${method} ${edge < 0 ? `loses ${formatNumber(-edge, 2)}R per trade on average` : 'neither makes nor loses money on average'}. No position size fixes that: risking less only makes the fall slower. With ${riskPercent(values.risk)} per trade, ${fallen}.`

  return `${method} makes ${formatNumber(edge, 2)}R per trade on average. Even so, a streak of ${formatNumber(streak)} losses in a row has a ${formatPercent(streakProbability(trades, 1 - values.winRate, streak), 0)} probability of showing up in ${formatNumber(trades)} trades, and with ${riskPercent(values.risk)} risk per trade, ${fallen}.`
}

export const duelStats = (duel: SequenceDuel): StatItem[] => [
  {
    id: 'caida-baja',
    label: 'Worst drawdown at 1%',
    value: formatPercent(-duel.low.drawdown),
  },
  {
    id: 'caida-alta',
    label: 'Worst drawdown at 5%',
    value: formatPercent(-duel.high.drawdown),
    tone: 'bad',
  },
  {
    id: 'final-bajo',
    label: 'Result at 1%',
    value: formatSignedPercent(duel.low.final / STREAK_START - 1, 0),
    tone: toneOf(duel.low.final - STREAK_START),
  },
  {
    id: 'final-alto',
    label: 'Result at 5%',
    value: formatSignedPercent(duel.high.final / STREAK_START - 1, 0),
    tone: toneOf(duel.high.final - STREAK_START),
  },
]

export const duelReading = (duel: SequenceDuel) => {
  const sequence = `The sequence has ${formatNumber(duel.wins)} wins and ${formatNumber(duel.losses)} losses, with a streak of up to ${formatNumber(duel.longestStreak)} losses in a row.`
  const low = `At 1% per trade, the worst drawdown was ${formatPercent(duel.low.drawdown)} and the account ended at ${formatSignedPercent(duel.low.final / STREAK_START - 1, 0)}.`
  const high = `At 5%, the same results in the same order made it fall ${formatPercent(duel.high.drawdown)}, a drawdown that called for a gain of ${formatPercent(recoveryGain(duel.high.drawdown))} to get back, and it ended at ${formatSignedPercent(duel.high.final / STREAK_START - 1, 0)}.`
  const verdict =
    duel.high.final > duel.low.final
      ? 'Risking more ended better because the simulation knows the method’s edge exactly; in a real account that edge is an estimate.'
      : 'With the same results, risking 5% ended worse than risking 1%.'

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

export const leverageStats = (
  { leverage }: LeverageValues,
  run: LeverageRun,
): StatItem[] => [
  {
    id: 'llamada',
    label: 'Margin call',
    value: leverage > 1 ? formatPercent(-run.callDrop) : 'None',
    hint:
      leverage > 1
        ? 'Adverse move from the entry'
        : 'Without a loan there is no margin to top up',
    tone: 'accent',
  },
  {
    id: 'cero',
    label: 'Account at zero',
    value: formatPercent(-run.wipeDrop),
    hint: 'Adverse move from the entry',
  },
  {
    id: 'ejemplo',
    label: 'In the example',
    value: run.liquidatedAt === null ? 'Still open' : 'Liquidated',
    hint:
      run.liquidatedAt === null
        ? `The largest drop was ${formatPercent(run.maxDrop)}`
        : `In session ${formatNumber(run.liquidatedAt)}`,
    tone: run.liquidatedAt === null ? 'good' : 'bad',
  },
  {
    id: 'saldo',
    label: 'Left of the deposit',
    value: formatPercent(run.finalEquity),
    hint: `Without leverage: ${formatPercent(run.unleveredFinal)}`,
    tone: run.finalEquity < 0.5 ? 'bad' : 'default',
  },
]

export const leverageReading = (
  { leverage, isProtected }: LeverageInput,
  run: LeverageRun,
) => {
  const unlevered = formatPercent(run.unleveredFinal)

  if (leverage <= 1)
    return `Without leverage the account follows the price: it falls ${formatPercent(run.maxDrop)} at the worst point and ends with ${unlevered} of the deposit. There is no loan, so nobody can force the sale.`

  const call = `With leverage of ${formatNumber(leverage)} to 1, the margin call comes when the price falls ${formatPercent(run.callDrop)}`

  if (run.liquidatedAt === null)
    return `${call}. The example path falls ${formatPercent(run.maxDrop)} at most, so the position stays open and ends with ${formatPercent(run.finalEquity)} of the deposit, against ${unlevered} without leverage.`

  const sale = `the platform sells in session ${formatNumber(run.liquidatedAt)}, with the price down ${formatPercent(run.liquidationDrop)}`
  const lead = run.isGap
    ? `${call}, and at that point ${formatPercent(run.equityAtCall)} of the deposit would have been left. The gap jumped over that level: ${sale}`
    : `${call}. At that point ${sale}`

  if (run.rawEquity < 0)
    return isProtected
      ? `${lead}, and the loss exceeds the deposit. With negative balance protection the account ends at zero and the platform absorbs the rest.`
      : `${lead}, and the loss exceeds the deposit: the account ends at ${formatPercent(run.rawEquity)} and that difference is a debt to the platform.`

  return `${lead}, and ${formatPercent(run.finalEquity)} of the deposit is left. The same purchase without leverage ends with ${unlevered}.`
}

const lossShare = ({ low, high, isFloor }: LossFigure) =>
  high === undefined
    ? `${isFloor ? 'More than ' : ''}${formatPercent(low, 0)}`
    : `${formatPercent(low, 0)} to ${formatPercent(high, 0)}`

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

export const kellyStats = (values: KellyValues): StatItem[] => {
  const summary = kellySummary(values)
  const hasEdge = summary.full > 0

  return [
    {
      id: 'kelly',
      label: 'Full Kelly',
      value: formatPercent(summary.full),
      hint: hasEdge
        ? 'Of the account per trade'
        : 'With no edge, the bet is zero',
      tone: hasEdge ? 'accent' : 'bad',
    },
    {
      id: 'medio',
      label: 'Half Kelly',
      value: formatPercent(summary.half),
      hint: hasEdge
        ? `Keeps ${formatPercent(summary.halfShare, 0)} of the growth`
        : undefined,
      tone: hasEdge ? 'good' : 'default',
    },
    {
      id: 'cero',
      label: 'Zero growth',
      value: hasEdge ? formatPercent(summary.zero) : NO_VALUE,
      hint: hasEdge ? 'Risking more makes the account shrink' : undefined,
    },
    {
      id: 'sensibilidad',
      label: `Kelly at a ${formatPercent(summary.shiftedRate, 0)} win rate`,
      value: formatPercent(summary.shiftedFull),
      hint: 'A win rate five points lower',
    },
  ]
}

export const kellyReading = (values: KellyValues) => {
  const summary = kellySummary(values)
  const method = `With a ${formatPercent(values.winRate, 0)} win rate and wins ${formatNumber(values.payoff, 1)} times the size of the loss`

  if (summary.full <= 0)
    return `${method}, the method has no edge and Kelly gives zero. The whole curve is below zero: any fraction you risk makes the account shrink in the long run.`

  const full = formatPercent(summary.full)
  const drift =
    summary.shiftedFull <= 0
      ? 'Kelly would be zero and everything at risk would be too much'
      : summary.shiftedGrowth < 0
        ? `Kelly would drop to ${formatPercent(summary.shiftedFull)} and risking ${full} would make the account shrink`
        : `Kelly would drop to ${formatPercent(summary.shiftedFull)} and risking ${full} would go past the peak`

  return `${method}, Kelly gives ${full} of the account per trade. Risking half keeps ${formatPercent(summary.halfShare, 0)} of the growth. If the real win rate were ${formatPercent(summary.shiftedRate, 0)}, ${drift}.`
}

/* ── journal ── */

export const journalStats = (summary: JournalSummary): StatItem[] => {
  const hasTrades = summary.count > 0

  return [
    {
      id: 'operaciones',
      label: 'Trades',
      value: formatNumber(summary.count),
      hint: hasTrades
        ? `${formatNumber(summary.wins)} with a profit`
        : undefined,
    },
    {
      id: 'aciertos',
      label: 'Win rate',
      value: hasTrades ? formatPercent(summary.winRate, 0) : NO_VALUE,
    },
    {
      id: 'esperanza',
      label: 'Expectancy',
      value: hasTrades ? formatR(summary.expectancy, 2) : NO_VALUE,
      hint: 'Average per trade',
      tone: toneOf(summary.expectancy),
    },
    {
      id: 'acumulado',
      label: 'Cumulative result',
      value: hasTrades ? formatR(summary.total) : NO_VALUE,
      hint: hasTrades ? `Worst trade: ${formatR(summary.worst)}` : undefined,
      tone: toneOf(summary.total),
    },
  ]
}

export const journalReading = (summary: JournalSummary) => {
  if (summary.count === 0)
    return 'The journal is empty. Record the result of each trade in multiples of R: what you made or lost, divided by what you were risking.'

  const sizes =
    summary.averageWin > 0 && summary.averageLoss < 0
      ? ` Wins average ${formatR(summary.averageWin)} and losses ${formatR(summary.averageLoss)}.`
      : ''
  const overshoot =
    summary.worst < -1.5
      ? ` The worst trade cost ${formatR(summary.worst)}, more than the stop should have allowed.`
      : ''
  const sample =
    summary.count < JOURNAL_SMALL_SAMPLE
      ? ` With fewer than ${formatNumber(JOURNAL_SMALL_SAMPLE)} trades, a single large win still changes the average.`
      : ''

  const count =
    summary.count === 1
      ? 'In 1 trade'
      : `In ${formatNumber(summary.count)} trades`

  return `${count} you won ${formatPercent(summary.winRate, 0)} of the time and the average was ${formatR(summary.expectancy, 2)} per trade.${sizes}${overshoot}${sample}`
}

export const buildJournalRows = (
  trades: JournalTrade[],
  onRemove: (id: number) => void,
): JournalRow[] =>
  trades.map((trade, index) => ({
    id: trade.id,
    text: formatR(trade.r),
    tone: journalTone(trade.r),
    removeLabel: `Remove trade ${formatNumber(index + 1)}, ${formatR(trade.r)}`,
    onRemove: () => onRemove(trade.id),
  }))

export const buildQuickAdds = (onAdd: (r: number) => void): QuickAdd[] =>
  JOURNAL_QUICK.map((r) => ({
    id: `r${r}`,
    text: formatR(r, 0),
    onSelect: () => onAdd(r),
  }))
