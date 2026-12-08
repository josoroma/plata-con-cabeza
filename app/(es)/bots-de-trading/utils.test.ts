import { describe, expect, it } from 'vitest'

import {
  BOT_PARTS,
  FLAG_ADS,
  FLAG_CHOICES,
  GAP_DROP,
  GAP_SETUP,
  KEY_INITIAL,
  KEY_PLATFORM_NOTES,
  KEY_POINTS,
  KEY_THREATS,
  NO_CONTROLS,
  QUIZ,
  RUNAWAY_SETUP,
  SECTIONS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bots-de-trading/constants'
import type {
  ControlState,
  KeyOptionId,
  KeyState,
} from '@/app/(es)/bots-de-trading/types'
import {
  assessKey,
  buildPartChips,
  elapsedText,
  flagOptions,
  flagRound,
  gapBars,
  gapReading,
  gapScenario,
  gapTicks,
  runawayChartData,
  runawayPrices,
  runawayReading,
  runawayTicks,
  scoreAnswer,
  simulateGap,
  simulateRunaway,
  toggleKey,
} from '@/app/(es)/bots-de-trading/utils'

const only = (control: keyof ControlState): ControlState => ({
  ...NO_CONTROLS,
  [control]: true,
})

const buyCost = (price: number) =>
  RUNAWAY_SETUP.planShares * (price + RUNAWAY_SETUP.halfSpread) +
  RUNAWAY_SETUP.commission

const sellProceeds = (shares: number, price: number) =>
  shares * (price - RUNAWAY_SETUP.halfSpread) - RUNAWAY_SETUP.commission

describe('runawayPrices', () => {
  it('has one price per 10 seconds plus the close, pinned at both ends', () => {
    const prices = runawayPrices()
    expect(prices).toHaveLength(runawayTicks() + 1)
    expect(prices[0]).toBe(RUNAWAY_SETUP.startPrice)
    expect(prices[prices.length - 1]).toBe(RUNAWAY_SETUP.endPrice)
  })

  it('is the same path on every call', () => {
    expect(runawayPrices()).toBe(runawayPrices())
    expect(Math.min(...runawayPrices())).toBeGreaterThan(44)
  })
})

describe('simulateRunaway', () => {
  const prices = runawayPrices()
  const end = prices[prices.length - 1]

  it('runs the plan as one buy held to the end of the hour', () => {
    const plan = simulateRunaway(NO_CONTROLS, 10, false)
    expect(plan.filled).toBe(1)
    expect(plan.blocked).toBe(0)
    expect(plan.pnl).toBeCloseTo(
      RUNAWAY_SETUP.planShares * end - buyCost(prices[0]),
      6,
    )
  })

  it('without controls buys until the cash runs out and the broker rejects the rest', () => {
    const run = simulateRunaway(NO_CONTROLS, 10)
    let cash = RUNAWAY_SETUP.account
    let shares = 0
    for (const price of prices.slice(0, runawayTicks())) {
      if (buyCost(price) > cash) continue
      cash -= buyCost(price)
      shares += RUNAWAY_SETUP.planShares
    }

    expect(run.sent).toBe(runawayTicks())
    expect(run.filled * RUNAWAY_SETUP.planShares).toBe(shares)
    expect(run.rejected).toBe(run.sent - run.filled)
    expect(run.pnl).toBeCloseTo(cash + shares * end - RUNAWAY_SETUP.account, 6)
    expect(run.equity).toHaveLength(RUNAWAY_SETUP.minutes + 1)
  })

  it('with a position limit ends exactly like the plan', () => {
    const run = simulateRunaway(only('posicion'), 10)
    const plan = simulateRunaway(NO_CONTROLS, 10, false)
    expect(run.filled).toBe(1)
    expect(run.blocked).toBe(runawayTicks() - 1)
    expect(run.pnl).toBeCloseTo(plan.pnl, 6)
  })

  it('with a rate limit stops on the third order and leaves the position open', () => {
    const run = simulateRunaway(only('ritmo'), 10)
    expect(run.stopReason).toBe('ritmo')
    expect(run.stopTick).toBe(2)
    expect(run.openShares).toBe(2 * RUNAWAY_SETUP.planShares)
    expect(run.pnl).toBeCloseTo(
      run.openShares * end - buyCost(prices[0]) - buyCost(prices[1]),
      6,
    )
  })

  it('with a daily loss limit sells everything once the loss reaches it', () => {
    const run = simulateRunaway(only('perdida'), 10)
    expect(run.exitReason).toBe('perdida')
    expect(run.openShares).toBe(0)
    expect(run.pnl).toBeLessThanOrEqual(-RUNAWAY_SETUP.lossLimit)
    expect(run.pnl).toBeGreaterThan(-RUNAWAY_SETUP.lossLimit - 40)
  })

  it('with the kill switch sells everything after the reaction time', () => {
    const run = simulateRunaway(only('interruptor'), 10)
    const perMinute = 60 / RUNAWAY_SETUP.tickSeconds
    const exitTick = 1 + 10 * perMinute
    const spent = prices
      .slice(0, run.filled)
      .reduce((total, price) => total + buyCost(price), 0)

    expect(run.exitReason).toBe('interruptor')
    expect(run.exitTick).toBe(exitTick)
    expect(run.exitShares).toBe(9 * RUNAWAY_SETUP.planShares)
    expect(run.pnl).toBeCloseTo(
      sellProceeds(run.exitShares, prices[exitTick]) - spent,
      6,
    )
  })

  it('acts sooner with a faster reaction and later with a slower one', () => {
    const fast = simulateRunaway(only('interruptor'), 1)
    const slow = simulateRunaway(only('interruptor'), 30)
    expect(fast.exitTick).toBe(7)
    expect(fast.exitShares).toBe(7 * RUNAWAY_SETUP.planShares)
    expect(slow.exitTick).toBe(181)
    expect(slow.pnl).toBeLessThan(fast.pnl)
  })

  it('lets the kill switch close what the rate limit left open', () => {
    const run = simulateRunaway(
      { ...NO_CONTROLS, ritmo: true, interruptor: true },
      10,
    )
    expect(run.stopReason).toBe('ritmo')
    expect(run.exitReason).toBe('interruptor')
    expect(run.exitShares).toBe(2 * RUNAWAY_SETUP.planShares)
    expect(run.openShares).toBe(0)
  })

  it('gives the same chart for the same inputs', () => {
    const data = runawayChartData(only('perdida'), 10)
    expect(data).toEqual(runawayChartData(only('perdida'), 10))
    expect(data).toHaveLength(RUNAWAY_SETUP.minutes + 1)
    expect(data[0].plan).toBeCloseTo(RUNAWAY_SETUP.account - 1.4, 6)
  })

  it('writes a reading for every combination of controls', () => {
    const ids: (keyof ControlState)[] = [
      'posicion',
      'ritmo',
      'perdida',
      'interruptor',
    ]
    for (let mask = 0; mask < 16; mask++) {
      const controls = Object.fromEntries(
        ids.map((id, bit) => [id, Boolean(mask & (1 << bit))]),
      ) as ControlState
      const reading = runawayReading(controls, 10)
      expect(reading).toMatch(/Resultado de la hora/)
      expect(reading).not.toMatch(/undefined|NaN|null/)
    }
  })
})

describe('elapsedText', () => {
  it('reads seconds within the first minute and minutes after', () => {
    expect(elapsedText(0)).toBe('al arrancar')
    expect(elapsedText(2)).toBe('a los 20 segundos')
    expect(elapsedText(6)).toBe('al minuto')
    expect(elapsedText(61)).toBe('a los 10 minutos')
  })
})

describe('gapTicks', () => {
  it('keeps the calm half hour above every stop the slider allows', () => {
    for (const id of ['rebota', 'sigue'] as const) {
      const ticks = gapTicks(id)
      const calm = ticks.slice(0, GAP_SETUP.calmMinutes * 6)
      expect(ticks).toHaveLength(GAP_SETUP.minutes * GAP_SETUP.ticksPerMinute)
      expect(Math.min(...calm)).toBeGreaterThan(99)
      expect(ticks.slice(calm.length, calm.length + 6)).toEqual(GAP_DROP)
    }
  })

  it('builds one candle per minute', () => {
    const bars = gapBars(gapTicks('rebota'))
    expect(bars).toHaveLength(GAP_SETUP.minutes)
    for (const bar of bars) {
      expect(bar.h).toBeGreaterThanOrEqual(Math.max(bar.o, bar.c))
      expect(bar.l).toBeLessThanOrEqual(Math.min(bar.o, bar.c))
    }
  })
})

describe('simulateGap', () => {
  it('sells the stop at the first price past the gap', () => {
    const result = simulateGap(gapTicks('rebota'), 95, 0.5)
    expect(result.marketFill).toBe(91)
    expect(result.limit).toBe(94.5)
    expect(result.limitFill).toBe(94.5)
    expect(result.limitTick).toBeGreaterThan(result.triggerTick ?? 0)
  })

  it('leaves the stop-limit unsold when the price does not come back', () => {
    const result = simulateGap(gapTicks('sigue'), 95, 0.5)
    expect(result.marketFill).toBe(91)
    expect(result.limitFill).toBeNull()
    expect(gapReading(result)).toMatch(/no vendió/)
  })

  it('fills both orders at once when the limit is below the first price', () => {
    const result = simulateGap(gapTicks('sigue'), 99, 1.5)
    expect(result.marketFill).toBe(98)
    expect(result.limitFill).toBe(98)
    expect(result.limitTick).toBe(result.triggerTick)
  })

  it('returns the same scenario object for the same settings', () => {
    expect(gapScenario('rebota', 95, 0.5)).toBe(gapScenario('rebota', 95, 0.5))
    expect(gapScenario('rebota', 95, 0.5)).not.toBe(
      gapScenario('sigue', 95, 0.5),
    )
  })
})

describe('assessKey', () => {
  it('rates the starting key as the worst case', () => {
    const result = assessKey(KEY_INITIAL)
    expect(result.severity).toBe('grave')
    expect(result.reach).toBe('completo')
    expect(result.platformNotes).toEqual([
      KEY_PLATFORM_NOTES.binanceRetiro,
      KEY_PLATFORM_NOTES.krakenRetiro,
    ])
  })

  it('rates a read-and-trade key locked to an IP as medium', () => {
    const state: KeyState = {
      leer: true,
      operar: true,
      retirar: false,
      transferir: false,
      ip: true,
      vence: true,
    }
    const result = assessKey(state)
    expect(result.severity).toBe('medio')
    expect(result.platformNotes).toEqual([])
  })

  it('warns that a trade-only key cannot see its own orders', () => {
    const state: KeyState = {
      ...KEY_INITIAL,
      leer: false,
      retirar: false,
    }
    const result = assessKey(state)
    expect(result.reach).toBe('a-ciegas')
    expect(result.platformNotes).toEqual([KEY_PLATFORM_NOTES.binanceLectura])
  })

  it('says a key with no permissions can do nothing', () => {
    const none = Object.fromEntries(
      Object.keys(KEY_INITIAL).map((id) => [id, false]),
    ) as KeyState
    expect(assessKey(none).threats).toEqual([KEY_THREATS.nada])
    expect(assessKey(toggleKey<KeyOptionId>(none, 'leer')).severity).toBe(
      'bajo',
    )
  })
})

describe('flag drill', () => {
  it('deals four options, the answer once, and never a flag the ad also shows', () => {
    for (let turn = 1; turn <= FLAG_ADS.length * 2; turn++) {
      const round = flagRound(turn)
      expect(round.options).toHaveLength(FLAG_CHOICES)
      expect(new Set(round.options).size).toBe(FLAG_CHOICES)
      expect(round.options.filter((id) => id === round.ad.flag)).toHaveLength(1)
      for (const id of round.ad.alsoFits)
        expect(round.options).not.toContain(id)
      expect(flagRound(turn)).toEqual(round)
    }
  })

  it('marks the right and the picked option after an answer', () => {
    const round = flagRound(1)
    const wrong = round.options.find((id) => id !== round.ad.flag) ?? 'ninguna'
    const states = flagOptions(round, wrong, () => {}).map(
      (option) => option.state,
    )
    expect(states.filter((state) => state === 'correct')).toHaveLength(1)
    expect(states.filter((state) => state === 'wrong')).toHaveLength(1)
  })

  it('keeps score and streak', () => {
    const first = scoreAnswer({ right: 0, total: 0, streak: 0 }, true)
    const second = scoreAnswer(first, false)
    expect(first).toEqual({ right: 1, total: 1, streak: 1 })
    expect(second).toEqual({ right: 1, total: 2, streak: 0 })
  })
})

describe('lesson content', () => {
  it('numbers the parts in order', () => {
    const chips = buildPartChips('riesgo', () => {})
    expect(chips.map((chip) => chip.step)).toEqual([
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
    ])
    expect(chips.filter((chip) => chip.isActive)).toHaveLength(1)
    expect(chips).toHaveLength(BOT_PARTS.length)
  })

  it('has five key points and five questions of four options', () => {
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    for (const question of QUIZ) {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    }
    expect(SECTIONS[SECTIONS.length - 1].id).toBe('repaso')
  })

  it('uses a no-break space in every hand-typed thousand', () => {
    const texts = JSON.stringify([
      SECTIONS,
      SOURCES,
      TERMS,
      BOT_PARTS,
      FLAG_ADS,
      KEY_POINTS,
      QUIZ,
    ])
    expect(texts).not.toMatch(/\d \d{3}(?!\d)/)
  })
})
