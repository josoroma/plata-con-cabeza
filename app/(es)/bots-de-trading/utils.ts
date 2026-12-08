import {
  BOT_PARTS,
  FLAG_ADS,
  FLAG_CATEGORIES,
  FLAG_CHOICES,
  GAP_DROP,
  GAP_PATHS,
  GAP_SETUP,
  KEY_NO_NOTES,
  KEY_PLATFORM_NOTES,
  KEY_REACH,
  KEY_THREATS,
  NO_CONTROLS,
  RUNAWAY_SETUP,
  SEVERITY_STYLES,
  STOP_REASON_TEXT,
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
  StopReason,
  ToggleItem,
  ToggleOption,
} from '@/app/(es)/bots-de-trading/types'
import type { ChartDatum } from '@/lib/charts/types'
import type { StatItem } from '@/lib/controls/types'
import { formatDollars, formatNumber } from '@/lib/format/utils'
import type { Bar, Marker, Scenario } from '@/lib/market/types'
import { gaussian, seeded, shuffle } from '@/lib/sim/random'

/** Built once: the price paths never change, and the candle chart redraws when its scenario object changes. */
const priceCache = new Map<string, number[]>()
const scenarioCache = new Map<string, Scenario>()

export const roundCents = (value: number) => Math.round(value * 100) / 100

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

/* A set of on/off switches */

export const toggleKey = <Id extends string>(
  state: Record<Id, boolean>,
  id: Id,
): Record<Id, boolean> => ({ ...state, [id]: !state[id] })

export const buildToggleItems = <Id extends string>(
  options: ToggleOption<Id>[],
  state: Record<Id, boolean>,
  onToggle: (id: Id) => void,
): ToggleItem[] =>
  options.map((option) => ({
    id: option.id,
    label: option.label,
    hint: option.hint,
    isChecked: state[option.id],
    onToggle: () => onToggle(option.id),
  }))

/* Runaway bot */

export const ticksPerMinute = () => 60 / RUNAWAY_SETUP.tickSeconds

/** Ticks in the hour; the price list has one more, the closing price. */
export const runawayTicks = () => RUNAWAY_SETUP.minutes * ticksPerMinute()

/**
 * One price every 10 seconds: flat for a while, then a slow slide to the end
 * price. The seeded noise is a bridge, pinned at zero at both ends, so the
 * path starts and ends exactly where the setup says.
 */
export const runawayPrices = () => {
  const cached = priceCache.get('runaway')
  if (cached) return cached

  const { startPrice, endPrice, flatMinutes, noise, seed } = RUNAWAY_SETUP
  const last = runawayTicks()
  const flat = flatMinutes * ticksPerMinute()
  const random = seeded(seed)
  const walk = [0]
  for (let tick = 1; tick <= last; tick++)
    walk.push(walk[tick - 1] + noise * gaussian(random))

  const prices = walk.map((step, tick) => {
    const trend =
      tick <= flat
        ? startPrice
        : startPrice + ((endPrice - startPrice) * (tick - flat)) / (last - flat)
    return roundCents(trend + step - (walk[last] * tick) / last)
  })
  priceCache.set('runaway', prices)
  return prices
}

/**
 * One hour of a bot that should buy 20 shares once. With the bug it forgets
 * that it bought and repeats the buy every 10 seconds. Each control acts in a
 * fixed order on every tick: the kill switch a person throws, the daily loss
 * limit, the position limit, the order-rate limit and, last, the broker's own
 * credit check, which rejects a buy only when the cash runs out.
 */
export const simulateRunaway = (
  controls: ControlState,
  reactionMinutes: number,
  hasBug = true,
): RunawayResult => {
  const setup = RUNAWAY_SETUP
  const prices = runawayPrices()
  const perMinute = ticksPerMinute()
  const last = runawayTicks()
  const equity: number[] = []

  let cash = setup.account
  let shares = 0
  let sent = 0
  let filled = 0
  let rejected = 0
  let sentThisMinute = 0
  let alertTick: number | null = null
  let stopTick: number | null = null
  let stopReason: StopReason | null = null
  let exitTick: number | null = null
  let exitReason: StopReason | null = null
  let exitShares = 0

  for (let tick = 0; tick < last; tick++) {
    const price = prices[tick]
    if (tick % perMinute === 0) sentThisMinute = 0

    const isKillDue =
      controls.interruptor &&
      alertTick !== null &&
      exitTick === null &&
      tick >= alertTick + reactionMinutes * perMinute
    const isLossHit =
      !isKillDue &&
      stopReason === null &&
      controls.perdida &&
      cash + shares * price - setup.account <= -setup.lossLimit
    if (isKillDue || isLossHit) {
      const reason: StopReason = isKillDue ? 'interruptor' : 'perdida'
      if (shares > 0) {
        cash += shares * (price - setup.halfSpread) - setup.commission
        exitShares = shares
        shares = 0
      }
      exitTick = tick
      exitReason = reason
      if (stopReason === null) {
        stopTick = tick
        stopReason = reason
      }
    }

    const wantsToBuy = stopReason === null && (hasBug || tick === 0)
    if (wantsToBuy && !(controls.posicion && shares >= setup.planShares)) {
      if (controls.ritmo && sentThisMinute >= setup.rateLimit) {
        stopTick = tick
        stopReason = 'ritmo'
      } else {
        const cost =
          setup.planShares * (price + setup.halfSpread) + setup.commission
        sent += 1
        sentThisMinute += 1
        if (cost > cash) rejected += 1
        else {
          cash -= cost
          shares += setup.planShares
          filled += 1
          if (alertTick === null && shares > setup.planShares) alertTick = tick
        }
      }
    }

    if (tick % perMinute === 0) equity.push(cash + shares * price)
  }
  equity.push(cash + shares * prices[last])

  return {
    equity,
    pnl: equity[equity.length - 1] - setup.account,
    sent,
    filled,
    rejected,
    blocked: (hasBug ? last : 1) - sent,
    openShares: shares,
    stopTick,
    stopReason,
    exitTick,
    exitReason,
    exitShares,
  }
}

export const runawayChartData = (
  controls: ControlState,
  reactionMinutes: number,
): ChartDatum[] => {
  const plan = simulateRunaway(NO_CONTROLS, reactionMinutes, false)
  const none = simulateRunaway(NO_CONTROLS, reactionMinutes)
  const chosen = simulateRunaway(controls, reactionMinutes)

  return chosen.equity.map((value, minute) => ({
    minuto: minute,
    plan: roundCents(plan.equity[minute]),
    none: roundCents(none.equity[minute]),
    chosen: roundCents(value),
  }))
}

/** "a los 20 segundos", "a los 10 minutos". */
export const elapsedText = (tick: number) => {
  const perMinute = ticksPerMinute()
  if (tick === 0) return 'al arrancar'
  if (tick < perMinute)
    return `a los ${formatNumber(tick * RUNAWAY_SETUP.tickSeconds)} segundos`
  const minutes = Math.floor(tick / perMinute)
  return minutes === 1 ? 'al minuto' : `a los ${formatNumber(minutes)} minutos`
}

export const runawayStats = (result: RunawayResult): StatItem[] => [
  {
    id: 'resultado',
    label: 'Resultado de la hora',
    value: formatDollars(result.pnl),
    tone: result.pnl < 0 ? 'bad' : 'good',
  },
  {
    id: 'enviadas',
    label: 'Compras enviadas',
    value: formatNumber(result.sent),
    hint: `${formatNumber(result.rejected)} rechazadas por el bróker`,
  },
  {
    id: 'frenadas',
    label: 'Frenadas por el bot',
    value: formatNumber(result.blocked),
    hint:
      result.stopReason === null
        ? undefined
        : `Lo apagó ${STOP_REASON_TEXT[result.stopReason]}`,
    tone: result.blocked > 0 ? 'good' : 'default',
  },
  {
    id: 'compradas',
    label: 'Acciones compradas',
    value: formatNumber(result.filled * RUNAWAY_SETUP.planShares),
    hint: `El plan era ${formatNumber(RUNAWAY_SETUP.planShares)}`,
    tone: result.filled > 1 ? 'bad' : result.filled === 1 ? 'good' : 'default',
  },
]

/** "el doble del plan", "9 veces el plan". */
export const timesPlan = (shares: number) => {
  const times = shares / RUNAWAY_SETUP.planShares
  if (times === 1) return 'lo mismo que el plan'
  if (times === 2) return 'el doble del plan'
  return `${formatNumber(times)} veces el plan`
}

export const buyingText = (controls: ControlState, result: RunawayResult) => {
  const plan = RUNAWAY_SETUP.planShares
  const bought = result.filled * plan
  if (controls.posicion)
    return `La posición máxima frenó la segunda compra y las ${formatNumber(result.blocked - 1)} que siguieron, así que el bot se quedó con las ${formatNumber(plan)} acciones del plan.`
  if (result.stopReason === 'ritmo' && result.stopTick !== null)
    return `El tope de órdenes apagó el bot ${elapsedText(result.stopTick)}, al intentar la tercera compra del minuto. Ya tenía ${formatNumber(bought)} acciones, ${timesPlan(bought)}.`
  const broker =
    result.rejected > 0
      ? ` El control de crédito del bróker rechazó otras ${formatNumber(result.rejected)}, pero solo porque ya no quedaba efectivo.`
      : ''
  return `El bot compró ${formatNumber(bought)} acciones, ${timesPlan(bought)}.${broker}`
}

export const exitText = (result: RunawayResult) => {
  if (result.exitTick === null || result.exitShares === 0)
    return result.openShares > RUNAWAY_SETUP.planShares
      ? ` Nadie vendió: las ${formatNumber(result.openShares)} acciones bajaron con el precio el resto de la hora.`
      : ''
  const when = elapsedText(result.exitTick)
  const isBeforeSlide =
    result.exitTick <= RUNAWAY_SETUP.flatMinutes * ticksPerMinute()
  return result.exitReason === 'interruptor'
    ? ` Usted activó el interruptor ${when} y vendió las ${formatNumber(result.exitShares)} acciones, también las ${formatNumber(RUNAWAY_SETUP.planShares)} del plan${isBeforeSlide ? ', antes de que el precio empezara a bajar' : ''}.`
    : ` La pérdida máxima del día vendió las ${formatNumber(result.exitShares)} acciones ${when} y apagó el bot.`
}

export const runawayReading = (
  controls: ControlState,
  reactionMinutes: number,
) => {
  const result = simulateRunaway(controls, reactionMinutes)
  const plan = simulateRunaway(NO_CONTROLS, reactionMinutes, false)
  const outcome = ` Resultado de la hora: ${formatDollars(result.pnl)}; el plan sin el error terminó en ${formatDollars(plan.pnl)}.`
  return `${buyingText(controls, result)}${exitText(result)}${outcome}`
}

export const runawayAssumptions = () => {
  const setup = RUNAWAY_SETUP
  return `Datos de ejemplo, no de un mercado real: una cuenta de efectivo con ${formatDollars(setup.account)} y una acción que pasa de ${formatDollars(setup.startPrice)} a ${formatDollars(setup.endPrice)} en la hora, después de ${formatNumber(setup.flatMinutes)} minutos sin tendencia. Cada compra paga ${formatDollars(setup.halfSpread, 2)} sobre el precio, cada venta recibe ${formatDollars(setup.halfSpread, 2)} menos y cada orden cuesta ${formatDollars(setup.commission)} de comisión.`
}

/* API key permissions */

export const assessKey = (state: KeyState): KeyAssessment => {
  const canMove = state.retirar || state.transferir
  const severity = canMove
    ? state.ip
      ? 'alto'
      : 'grave'
    : state.operar
      ? state.ip
        ? 'medio'
        : 'alto'
      : state.leer
        ? 'bajo'
        : 'ninguno'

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
    reach: state.operar ? (state.leer ? 'completo' : 'a-ciegas') : 'ninguno',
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
      label: 'Daño posible',
      value: severity.label,
      tone: severity.tone,
    },
    {
      id: 'bot',
      label: 'El bot funciona',
      value: reach.label,
      hint: reach.hint,
      tone: assessment.reach === 'completo' ? 'good' : 'bad',
    },
    {
      id: 'desde',
      label: 'Desde dónde',
      value: state.ip ? 'Su servidor' : 'Cualquier lugar',
      tone: state.ip ? 'good' : 'default',
    },
    {
      id: 'hasta',
      label: 'Hasta cuándo',
      value: state.vence ? 'Hasta que vence' : 'Hasta que la borre',
      tone: state.vence ? 'good' : 'default',
    },
  ]
}

/* Stop orders in a gap */

/**
 * One price every 10 seconds for an hour: a calm half hour around the start
 * price, one minute of drop with each price below the last, the hand-placed
 * minutes after it, then a drift to the scenario's end price.
 */
export const gapTicks = (id: GapScenarioId) => {
  const cached = priceCache.get(id)
  if (cached) return cached

  const { start, ticksPerMinute, calmMinutes, minutes, calmNoise } = GAP_SETUP
  const path = GAP_PATHS[id]
  const random = seeded(GAP_SETUP.seed)
  const ticks: number[] = []

  let offset = 0
  for (let tick = 0; tick < calmMinutes * ticksPerMinute; tick++) {
    offset = 0.8 * offset + calmNoise * gaussian(random)
    ticks.push(roundCents(start + offset))
  }
  ticks.push(...GAP_DROP, ...path.after.flat())

  const from = ticks[ticks.length - 1]
  const remaining = minutes * ticksPerMinute - ticks.length
  let wobble = 0
  for (let step = 1; step <= remaining; step++) {
    wobble = 0.8 * wobble + path.noise * gaussian(random)
    ticks.push(
      roundCents(from + ((path.target - from) * step) / remaining + wobble),
    )
  }
  priceCache.set(id, ticks)
  return ticks
}

/** One candle per minute from the 10-second prices. */
export const gapBars = (ticks: number[]): Bar[] => {
  const size = GAP_SETUP.ticksPerMinute
  return Array.from({ length: Math.ceil(ticks.length / size) }, (_, index) => {
    const minute = ticks.slice(index * size, (index + 1) * size)
    return {
      o: minute[0],
      h: Math.max(...minute),
      l: Math.min(...minute),
      c: minute[minute.length - 1],
      v: 0,
    }
  })
}

/**
 * A sell stop at `stop` and a sell stop-limit with the same stop and its limit
 * `distance` lower. Once triggered, the stop sells at the first price it finds.
 * The stop-limit sells at that price only if it is at or above the limit;
 * otherwise it rests and sells at the limit when the price comes back to it.
 */
export const simulateGap = (
  ticks: number[],
  stop: number,
  distance: number,
): GapResult => {
  const limit = roundCents(stop - distance)
  const low = Math.min(...ticks)
  const triggerIndex = ticks.findIndex((price) => price <= stop)
  const triggerTick = triggerIndex === -1 ? null : triggerIndex
  const marketFill = triggerTick === null ? null : ticks[triggerTick]

  const restingIndex =
    triggerTick === null
      ? -1
      : ticks.findIndex((price, tick) => tick > triggerTick && price >= limit)
  const fillsAtOnce = marketFill !== null && marketFill >= limit
  const limitTick = fillsAtOnce
    ? triggerTick
    : restingIndex === -1
      ? null
      : restingIndex

  return {
    stop,
    limit,
    triggerTick,
    marketFill,
    limitFill: fillsAtOnce ? marketFill : limitTick === null ? null : limit,
    limitTick,
    low,
    lowTick: ticks.indexOf(low),
    finalPrice: ticks[ticks.length - 1],
  }
}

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
      text: 'Mercado',
      tone: 'bear',
    })
  if (result.limitTick !== null)
    markers.push({
      at: minuteOf(result.limitTick),
      side: 'over',
      text: 'Límite',
      tone: 'primary',
    })
  const scenario: Scenario = {
    bars: gapBars(ticks),
    levels: [
      { price: result.stop, label: 'Stop', tone: 'bear' },
      { price: result.limit, label: 'Límite', tone: 'neutral', dashed: true },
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
      ? `, rebota y termina la hora en ${formatDollars(end, 2)}`
      : ` y sigue bajando hasta ${formatDollars(end, 2)}`
  return `Velas de un minuto durante una hora de ejemplo. El precio pasa de unos ${formatDollars(GAP_SETUP.start)} a ${formatDollars(low, 2)} en un minuto${after}. Dos líneas marcan el stop y el límite.`
}

export const gapAssumptions = () =>
  `Datos de ejemplo, no de un mercado real. Cada vela es un minuto, y el simulador mira un precio cada ${formatNumber(60 / GAP_SETUP.ticksPerMinute)} segundos. Las dos órdenes venden ${formatNumber(GAP_SETUP.shares)} acciones con el mismo stop y no pagan comisiones.`

export const gapStats = (result: GapResult): StatItem[] => [
  {
    id: 'mercado',
    label: 'Stop a mercado',
    value:
      result.marketFill === null
        ? 'Sin vender'
        : formatDollars(result.marketFill, 2),
    hint:
      result.marketFill === null
        ? 'El precio no tocó el stop'
        : `${formatDollars(result.marketFill - result.stop, 2)} contra el stop`,
    tone: result.marketFill === null ? 'default' : 'bad',
  },
  {
    id: 'limite',
    label: 'Stop-límite',
    value:
      result.limitFill === null
        ? 'Sin vender'
        : formatDollars(result.limitFill, 2),
    hint:
      result.limitFill === null
        ? `El precio no volvió a ${formatDollars(result.limit, 2)}`
        : `Límite en ${formatDollars(result.limit, 2)}`,
    tone: result.limitFill === null ? 'bad' : 'good',
  },
  {
    id: 'minimo',
    label: 'Mínimo de la caída',
    value: formatDollars(result.low, 2),
  },
  {
    id: 'final',
    label: 'Precio al final de la hora',
    value: formatDollars(result.finalPrice, 2),
  },
]

export const gapReading = (result: GapResult) => {
  const shares = GAP_SETUP.shares
  if (result.marketFill === null || result.triggerTick === null)
    return `El precio no tocó el stop de ${formatDollars(result.stop, 2)}, así que ninguna de las dos órdenes vendió.`

  const market = result.marketFill * shares
  const opening = `Con ${formatNumber(shares)} acciones, el stop a mercado vendió todo en ${formatDollars(market)}, a ${formatDollars(result.marketFill, 2)} por acción: el primer precio que encontró después de tocarse el stop.`

  if (result.limitFill === null) {
    const held = result.finalPrice * shares
    return `${opening} El stop-límite no vendió, porque el precio no volvió a ${formatDollars(result.limit, 2)}. Al final de la hora, sus acciones valían ${formatDollars(held)}, ${formatDollars(market - held)} menos, y la orden seguía esperando.`
  }

  const limit = result.limitFill * shares
  if (result.limitTick === result.triggerTick)
    return `${opening} Con el límite por debajo de ese precio, el stop-límite vendió igual, en ${formatDollars(limit)}: en esta caída, el límite no cambió nada.`

  const minutes = Math.round(
    ((result.limitTick ?? result.triggerTick) - result.triggerTick) /
      GAP_SETUP.ticksPerMinute,
  )
  const wait =
    minutes < 1
      ? 'en menos de un minuto'
      : minutes === 1
        ? 'un minuto después'
        : `${formatNumber(minutes)} minutos después`
  return `${opening} El stop-límite esperó y vendió ${wait}, cuando el precio volvió a ${formatDollars(result.limit, 2)}: ${formatDollars(limit)}, ${formatDollars(limit - market)} más. Si el precio no hubiera vuelto, seguiría con las acciones.`
}

/* Red-flag drill */

export const findFlag = (id: FlagId) =>
  FLAG_CATEGORIES.find((category) => category.id === id) ?? FLAG_CATEGORIES[0]

export const flagRound = (turn: number): FlagRound => {
  const ad = FLAG_ADS[(turn - 1) % FLAG_ADS.length]
  const random = seeded(turn * 7919 + 101)
  const others = shuffle(
    FLAG_CATEGORIES.map((category) => category.id).filter(
      (id) => id !== ad.flag && !ad.alsoFits.includes(id),
    ),
    random,
  ).slice(0, FLAG_CHOICES - 1)

  return { ad, options: shuffle([ad.flag, ...others], random) }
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
    ? `Correcto: «${flag.name}». ${flag.lesson}`
    : `La respuesta era «${flag.name}». ${flag.lesson}`
}

export const flagSources = (round: FlagRound, picked: FlagId | null) =>
  picked === null ? [] : findFlag(round.ad.flag).sources

export const scoreAnswer = (
  score: DrillScore,
  isRight: boolean,
): DrillScore => ({
  right: score.right + (isRight ? 1 : 0),
  total: score.total + 1,
  streak: isRight ? score.streak + 1 : 0,
})

export const flagStats = (score: DrillScore, turn: number): StatItem[] => [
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
  {
    id: 'anuncio',
    label: 'Anuncio',
    value: `${formatNumber(((turn - 1) % FLAG_ADS.length) + 1)} de ${formatNumber(FLAG_ADS.length)}`,
  },
]
