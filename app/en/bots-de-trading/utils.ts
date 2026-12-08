import {
  GAP_DROP,
  GAP_SETUP,
  NO_CONTROLS,
  RUNAWAY_SETUP,
} from '@/app/(es)/bots-de-trading/constants'
import type {
  BotPartId,
  ControlState,
  DrillScore,
  FlagId,
  FlagOption,
  FlagRound,
  GapResult,
  GapScenarioId,
  KeyAssessment,
  KeyState,
  PartChip,
  RunawayResult,
} from '@/app/(es)/bots-de-trading/types'
import {
  assessKey as assessSpanishKey,
  flagRound as spanishFlagRound,
  gapBars,
  gapTicks,
  simulateGap,
  simulateRunaway,
  ticksPerMinute,
} from '@/app/(es)/bots-de-trading/utils'
import {
  BOT_PARTS,
  FLAG_ADS,
  FLAG_CATEGORIES,
  KEY_NO_NOTES,
  KEY_PLATFORM_NOTES,
  KEY_REACH,
  KEY_THREATS,
  SEVERITY_STYLES,
  STOP_REASON_TEXT,
} from '@/app/en/bots-de-trading/constants'
import type { StatItem } from '@/lib/controls/types'
import { formatDollars, formatNumber } from '@/lib/format-en/utils'
import type { Marker, Scenario } from '@/lib/market/types'

// The English text of the lesson. Price paths, simulations and drill rounds
// come from the Spanish route's utils, so both editions show the same numbers.

/** The candle chart redraws when its scenario object changes, so each one is built once. */
const scenarioCache = new Map<string, Scenario>()

/* Parts of a bot */

export const findPart = (id: BotPartId) =>
  BOT_PARTS.find((part) => part.id === id) ?? BOT_PARTS[0]

export const buildPartChips = (
  activeId: BotPartId,
  onSelect: (id: BotPartId) => void,
): PartChip[] =>
  BOT_PARTS.map((part, index) => ({
    id: part.id,
    step: formatNumber(index + 1),
    name: part.name,
    isActive: part.id === activeId,
    onSelect: () => onSelect(part.id),
  }))

/* Runaway bot */

/** "after 20 seconds", "after 10 minutes". */
export const elapsedText = (tick: number) => {
  const perMinute = ticksPerMinute()
  if (tick === 0) return 'at the start'
  if (tick < perMinute)
    return `after ${formatNumber(tick * RUNAWAY_SETUP.tickSeconds)} seconds`
  const minutes = Math.floor(tick / perMinute)
  return minutes === 1
    ? 'after one minute'
    : `after ${formatNumber(minutes)} minutes`
}

export const runawayStats = (result: RunawayResult): StatItem[] => [
  {
    id: 'resultado',
    label: 'Result for the hour',
    value: formatDollars(result.pnl),
    tone: result.pnl < 0 ? 'bad' : 'good',
  },
  {
    id: 'enviadas',
    label: 'Buys sent',
    value: formatNumber(result.sent),
    hint: `${formatNumber(result.rejected)} rejected by the broker`,
  },
  {
    id: 'frenadas',
    label: 'Stopped by the bot',
    value: formatNumber(result.blocked),
    hint:
      result.stopReason === null
        ? undefined
        : `Shut down by ${STOP_REASON_TEXT[result.stopReason]}`,
    tone: result.blocked > 0 ? 'good' : 'default',
  },
  {
    id: 'compradas',
    label: 'Shares bought',
    value: formatNumber(result.filled * RUNAWAY_SETUP.planShares),
    hint: `The plan was ${formatNumber(RUNAWAY_SETUP.planShares)}`,
    tone: result.filled > 1 ? 'bad' : result.filled === 1 ? 'good' : 'default',
  },
]

/** "twice the plan", "9 times the plan". */
export const timesPlan = (shares: number) => {
  const times = shares / RUNAWAY_SETUP.planShares
  if (times === 1) return 'the same as the plan'
  if (times === 2) return 'twice the plan'
  return `${formatNumber(times)} times the plan`
}

export const buyingText = (controls: ControlState, result: RunawayResult) => {
  const plan = RUNAWAY_SETUP.planShares
  const bought = result.filled * plan
  if (controls.posicion)
    return `The maximum position stopped the second buy and the ${formatNumber(result.blocked - 1)} that followed, so the bot ended up with the ${formatNumber(plan)} shares in the plan.`
  if (result.stopReason === 'ritmo' && result.stopTick !== null)
    return `The order cap shut the bot down ${elapsedText(result.stopTick)}, when it tried the third buy of the minute. It already had ${formatNumber(bought)} shares, ${timesPlan(bought)}.`
  const broker =
    result.rejected > 0
      ? ` The broker’s credit check rejected another ${formatNumber(result.rejected)}, but only because there was no cash left.`
      : ''
  return `The bot bought ${formatNumber(bought)} shares, ${timesPlan(bought)}.${broker}`
}

export const exitText = (result: RunawayResult) => {
  if (result.exitTick === null || result.exitShares === 0)
    return result.openShares > RUNAWAY_SETUP.planShares
      ? ` Nobody sold: the ${formatNumber(result.openShares)} shares fell with the price for the rest of the hour.`
      : ''
  const when = elapsedText(result.exitTick)
  const isBeforeSlide =
    result.exitTick <= RUNAWAY_SETUP.flatMinutes * ticksPerMinute()
  return result.exitReason === 'interruptor'
    ? ` You threw the kill switch ${when} and sold the ${formatNumber(result.exitShares)} shares, including the ${formatNumber(RUNAWAY_SETUP.planShares)} in the plan${isBeforeSlide ? ', before the price started to fall' : ''}.`
    : ` The maximum daily loss sold the ${formatNumber(result.exitShares)} shares ${when} and shut the bot down.`
}

export const runawayReading = (
  controls: ControlState,
  reactionMinutes: number,
) => {
  const result = simulateRunaway(controls, reactionMinutes)
  const plan = simulateRunaway(NO_CONTROLS, reactionMinutes, false)
  const outcome = ` Result for the hour: ${formatDollars(result.pnl)}; the plan without the bug ended at ${formatDollars(plan.pnl)}.`
  return `${buyingText(controls, result)}${exitText(result)}${outcome}`
}

export const runawayAssumptions = () => {
  const setup = RUNAWAY_SETUP
  return `Example data, not from a real market: a cash account with ${formatDollars(setup.account)} and a stock that goes from ${formatDollars(setup.startPrice)} to ${formatDollars(setup.endPrice)} over the hour, after ${formatNumber(setup.flatMinutes)} minutes with no trend. Each buy pays ${formatDollars(setup.halfSpread, 2)} above the price, each sale gets ${formatDollars(setup.halfSpread, 2)} less and each order costs ${formatDollars(setup.commission)} in commission.`
}

/* API key permissions */

/** Severity and reach come from the Spanish route; the threats and notes are English text. */
export const assessKey = (state: KeyState): KeyAssessment => {
  const { severity, reach } = assessSpanishKey(state)
  const canMove = state.retirar || state.transferir

  const threats = [
    ...(canMove ? [state.ip ? KEY_THREATS.moverConIp : KEY_THREATS.mover] : []),
    ...(state.operar
      ? [state.ip ? KEY_THREATS.operarConIp : KEY_THREATS.operar]
      : []),
    ...(state.leer ? [KEY_THREATS.leer] : []),
  ]

  const platformNotes = [
    ...(state.retirar && !state.ip ? [KEY_PLATFORM_NOTES.binanceRetiro] : []),
    ...(state.operar && !state.ip && !state.retirar
      ? [KEY_PLATFORM_NOTES.binanceLectura]
      : []),
    ...(state.retirar ? [KEY_PLATFORM_NOTES.krakenRetiro] : []),
  ]

  return {
    severity,
    reach,
    threats: threats.length > 0 ? threats : [KEY_THREATS.nada],
    platformNotes,
  }
}

export const keyNotes = (state: KeyState) => {
  const notes = assessKey(state).platformNotes
  return notes.length > 0 ? notes : [KEY_NO_NOTES]
}

export const keyStats = (state: KeyState): StatItem[] => {
  const assessment = assessKey(state)
  const severity = SEVERITY_STYLES[assessment.severity]
  const reach = KEY_REACH[assessment.reach]
  return [
    {
      id: 'dano',
      label: 'Possible damage',
      value: severity.label,
      tone: severity.tone,
    },
    {
      id: 'bot',
      label: 'The bot works',
      value: reach.label,
      hint: reach.hint,
      tone: assessment.reach === 'completo' ? 'good' : 'bad',
    },
    {
      id: 'desde',
      label: 'From where',
      value: state.ip ? 'Your server' : 'Anywhere',
      tone: state.ip ? 'good' : 'default',
    },
    {
      id: 'hasta',
      label: 'Until when',
      value: state.vence ? 'Until it expires' : 'Until you delete it',
      tone: state.vence ? 'good' : 'default',
    },
  ]
}

/* Stop orders in a gap */

export const gapScenario = (
  id: GapScenarioId,
  stop: number,
  distance: number,
): Scenario => {
  const key = `${id}:${stop}:${distance}`
  const cached = scenarioCache.get(key)
  if (cached) return cached

  const ticks = gapTicks(id)
  const result = simulateGap(ticks, stop, distance)
  const minuteOf = (tick: number) => Math.floor(tick / GAP_SETUP.ticksPerMinute)
  const markers: Marker[] = []
  if (result.triggerTick !== null)
    markers.push({
      at: minuteOf(result.triggerTick),
      side: 'under',
      text: 'Market',
      tone: 'bear',
    })
  if (result.limitTick !== null)
    markers.push({
      at: minuteOf(result.limitTick),
      side: 'over',
      text: 'Limit',
      tone: 'primary',
    })
  const scenario: Scenario = {
    bars: gapBars(ticks),
    levels: [
      { price: result.stop, label: 'Stop', tone: 'bear' },
      { price: result.limit, label: 'Limit', tone: 'neutral', dashed: true },
    ],
    markers,
  }
  scenarioCache.set(key, scenario)
  return scenario
}

export const gapChartLabel = (id: GapScenarioId) => {
  const ticks = gapTicks(id)
  const low = Math.min(...GAP_DROP)
  const end = ticks[ticks.length - 1]
  const after =
    id === 'rebota'
      ? `, rebounds and ends the hour at ${formatDollars(end, 2)}`
      : ` and keeps falling to ${formatDollars(end, 2)}`
  return `One-minute candles over an example hour. The price goes from about ${formatDollars(GAP_SETUP.start)} to ${formatDollars(low, 2)} in one minute${after}. Two lines mark the stop and the limit.`
}

export const gapAssumptions = () =>
  `Example data, not from a real market. Each candle is one minute, and the simulator looks at one price every ${formatNumber(60 / GAP_SETUP.ticksPerMinute)} seconds. Both orders sell ${formatNumber(GAP_SETUP.shares)} shares with the same stop and pay no commissions.`

export const gapStats = (result: GapResult): StatItem[] => [
  {
    id: 'mercado',
    label: 'Stop-market',
    value:
      result.marketFill === null
        ? 'Not sold'
        : formatDollars(result.marketFill, 2),
    hint:
      result.marketFill === null
        ? 'The price did not touch the stop'
        : `${formatDollars(result.marketFill - result.stop, 2)} against the stop`,
    tone: result.marketFill === null ? 'default' : 'bad',
  },
  {
    id: 'limite',
    label: 'Stop-limit',
    value:
      result.limitFill === null
        ? 'Not sold'
        : formatDollars(result.limitFill, 2),
    hint:
      result.limitFill === null
        ? `The price did not return to ${formatDollars(result.limit, 2)}`
        : `Limit at ${formatDollars(result.limit, 2)}`,
    tone: result.limitFill === null ? 'bad' : 'good',
  },
  {
    id: 'minimo',
    label: 'Low of the drop',
    value: formatDollars(result.low, 2),
  },
  {
    id: 'final',
    label: 'Price at the end of the hour',
    value: formatDollars(result.finalPrice, 2),
  },
]

export const gapReading = (result: GapResult) => {
  const shares = GAP_SETUP.shares
  if (result.marketFill === null || result.triggerTick === null)
    return `The price did not touch the ${formatDollars(result.stop, 2)} stop, so neither order sold.`

  const market = result.marketFill * shares
  const opening = `With ${formatNumber(shares)} shares, the stop-market order sold everything for ${formatDollars(market)}, at ${formatDollars(result.marketFill, 2)} per share: the first price it found after the stop was touched.`

  if (result.limitFill === null) {
    const held = result.finalPrice * shares
    return `${opening} The stop-limit order did not sell, because the price did not return to ${formatDollars(result.limit, 2)}. At the end of the hour, your shares were worth ${formatDollars(held)}, ${formatDollars(market - held)} less, and the order was still waiting.`
  }

  const limit = result.limitFill * shares
  if (result.limitTick === result.triggerTick)
    return `${opening} With the limit below that price, the stop-limit order sold all the same, for ${formatDollars(limit)}: in this drop, the limit changed nothing.`

  const minutes = Math.round(
    ((result.limitTick ?? result.triggerTick) - result.triggerTick) /
      GAP_SETUP.ticksPerMinute,
  )
  const wait =
    minutes < 1
      ? 'in less than a minute'
      : minutes === 1
        ? 'one minute later'
        : `${formatNumber(minutes)} minutes later`
  return `${opening} The stop-limit order waited and sold ${wait}, when the price returned to ${formatDollars(result.limit, 2)}: ${formatDollars(limit)}, ${formatDollars(limit - market)} more. If the price had not come back, you would still hold the shares.`
}

/* Red-flag drill */

export const findFlag = (id: FlagId) =>
  FLAG_CATEGORIES.find((category) => category.id === id) ?? FLAG_CATEGORIES[0]

/** The Spanish round, with the English text of the same ad. */
export const flagRound = (turn: number): FlagRound => {
  const round = spanishFlagRound(turn)
  return {
    ...round,
    ad: FLAG_ADS.find((ad) => ad.id === round.ad.id) ?? FLAG_ADS[0],
  }
}

export const flagOptions = (
  round: FlagRound,
  picked: FlagId | null,
  onPick: (id: FlagId) => void,
): FlagOption[] =>
  round.options.map((id) => ({
    id,
    name: findFlag(id).name,
    state:
      picked === null
        ? 'idle'
        : id === round.ad.flag
          ? 'correct'
          : id === picked
            ? 'wrong'
            : 'idle',
    isDisabled: picked !== null,
    onSelect: () => onPick(id),
  }))

export const flagFeedback = (round: FlagRound, picked: FlagId | null) => {
  if (picked === null) return ''
  const flag = findFlag(round.ad.flag)
  return picked === round.ad.flag
    ? `Correct: “${flag.name}.” ${flag.lesson}`
    : `The answer was “${flag.name}.” ${flag.lesson}`
}

export const flagSources = (round: FlagRound, picked: FlagId | null) =>
  picked === null ? [] : findFlag(round.ad.flag).sources

export const flagStats = (score: DrillScore, turn: number): StatItem[] => [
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
  {
    id: 'anuncio',
    label: 'Ad',
    value: `${formatNumber(((turn - 1) % FLAG_ADS.length) + 1)} of ${formatNumber(FLAG_ADS.length)}`,
  },
]
