import { describe, expect, it } from 'vitest'

import {
  CLAIMS,
  COSTA_RICA_RATES,
  PAIRS_MODEL,
  REVERSION_MODEL,
} from '@/app/(es)/reversion-y-pares/constants'
import {
  breakEvenCost,
  carryBreakEven,
  carryCurve,
  carryOutcome,
  claimFeedback,
  claimOptions,
  claimRound,
  normalCdf,
  pairPrices,
  pairSignal,
  pairsView,
  reversionPrices,
  reversionView,
  rollingBands,
  runThresholdRule,
  scoreClaim,
  shortfallChance,
} from '@/app/(es)/reversion-y-pares/utils'

const noop = () => {}

describe('rollingBands', () => {
  it('waits for a full window, then gives the mean and sample deviation', () => {
    const bands = rollingBands([1, 2, 3, 4, 5], 3)
    expect(bands[0]).toBeNull()
    expect(bands[1]).toBeNull()
    expect(bands[2]?.mean).toBeCloseTo(2)
    expect(bands[2]?.spread).toBeCloseTo(1)
    expect(bands[4]?.mean).toBeCloseTo(4)
  })
})

describe('runThresholdRule', () => {
  // Below −2 at session 1 (buy at the close of 2), back inside −0.5 at 3 (sell at 4).
  const signal = [null, -2.5, -1, 0.2, 0.2, 0.2]
  const returns = [0.05, 0.05, 0.1, -0.02, 0.3]

  it('opens and closes one session after the signal', () => {
    const run = runThresholdRule(signal, returns, {
      entry: 2,
      exit: 0.5,
      cost: 0,
    })
    expect(run.trades).toEqual([
      { side: 1, openAt: 2, closeAt: 4, result: expect.closeTo(0.078, 10) },
    ])
    expect(run.finalReturn).toBeCloseTo(0.078, 10)
    expect(run.equity).toHaveLength(returns.length + 1)
    expect(run.charges).toBe(2)
    expect(run.worstOpen).toBe(0)
  })

  it('charges half the cost on each side', () => {
    const run = runThresholdRule(signal, returns, {
      entry: 2,
      exit: 0.5,
      cost: 0.01,
    })
    expect(run.finalReturn).toBeCloseTo(0.995 * 1.1 * 0.98 * 0.995 - 1, 10)
  })

  it('goes short above +entry and reports a position left open', () => {
    const run = runThresholdRule([2.5, 3, 3], [0, 0.1, 0.1], {
      entry: 2,
      exit: 0.5,
      cost: 0,
    })
    expect(run.trades).toHaveLength(1)
    expect(run.trades[0].side).toBe(-1)
    expect(run.trades[0].closeAt).toBeNull()
    expect(run.finalReturn).toBeCloseTo(0.9 * 0.9 - 1, 10)
    expect(run.worstOpen).toBeCloseTo(0.9 * 0.9 - 1, 10)
  })

  it('does nothing when the distance never reaches the entry', () => {
    const run = runThresholdRule([0, 1, -1], [0.1, -0.1, 0.1], {
      entry: 2,
      exit: 0.5,
      cost: 0.01,
    })
    expect(run.trades).toHaveLength(0)
    expect(run.finalReturn).toBe(0)
  })
})

describe('breakEvenCost', () => {
  it('finds the cost that takes the result back to zero', () => {
    const signal = [null, -2.5, -1, 0.2, 0.2, 0.2]
    const returns = [0.05, 0.05, 0.1, -0.02, 0.3]
    const rule = { entry: 2, exit: 0.5, cost: 0 }
    const cost = breakEvenCost(runThresholdRule(signal, returns, rule))
    expect(cost).not.toBeNull()
    const net = runThresholdRule(signal, returns, { ...rule, cost: cost ?? 0 })
    expect(net.finalReturn).toBeCloseTo(0, 10)
  })

  it('has nothing to break even when the rule lost before costs', () => {
    const run = runThresholdRule([-3, -3, 0], [0, -0.1, 0], {
      entry: 2,
      exit: 0.5,
      cost: 0,
    })
    expect(breakEvenCost(run)).toBeNull()
  })
})

describe('reversion lab', () => {
  const defaults = { entry: 2, exit: 0.5, cost: 0.002 }

  it('draws the same series every time', () => {
    expect(reversionPrices('resorte')).toEqual(reversionPrices('resorte'))
    expect(reversionPrices('resorte')).toHaveLength(REVERSION_MODEL.sessions)
  })

  it('shares the path up to the break', () => {
    const holding = reversionPrices('resorte')
    const broken = reversionPrices('tendencia')
    expect(broken.slice(0, REVERSION_MODEL.breakAt)).toEqual(
      holding.slice(0, REVERSION_MODEL.breakAt),
    )
  })

  it('earns a little while the price keeps coming back, and loses after the break', () => {
    const holding = reversionView(defaults, 'resorte')
    const broken = reversionView(defaults, 'tendencia')
    expect(holding.stats[0].value).not.toBe('0')
    expect(holding.stats[2].tone).toBe('good')
    expect(broken.stats[2].tone).toBe('bad')
  })

  it('loses its edge when each trade costs 1%', () => {
    const view = reversionView({ ...defaults, cost: 0.01 }, 'resorte')
    expect(view.stats[1].tone).toBe('good')
    expect(view.stats[2].tone).toBe('bad')
  })
})

describe('pairs simulator', () => {
  const defaults = { entry: 2, exit: 0.5 }

  it('builds two prices whose log ratio is the gap', () => {
    const { a, b, gap } = pairPrices('estable')
    expect(a).toHaveLength(PAIRS_MODEL.sessions)
    expect(Math.log(a[100] / b[100])).toBeCloseTo(gap[100], 10)
  })

  it('measures the gap only after the formation period', () => {
    const { gap } = pairPrices('estable')
    const signal = pairSignal(gap, PAIRS_MODEL.formation)
    expect(signal[PAIRS_MODEL.formation - 2]).toBeNull()
    expect(signal[PAIRS_MODEL.formation - 1]).not.toBeNull()
  })

  it('makes money while the pair holds and loses when it breaks', () => {
    const holding = pairsView(defaults, 'estable')
    const broken = pairsView(defaults, 'rota')
    expect(holding.stats[1].tone).toBe('good')
    expect(broken.stats[1].tone).toBe('bad')
    expect(broken.stats[2].tone).toBe('bad')
  })
})

describe('carry lab', () => {
  const september = {
    amount: 1_000_000,
    colones: COSTA_RICA_RATES.colonesDeposit,
    dollars: COSTA_RICA_RATES.dollarsDeposit,
    withholding: COSTA_RICA_RATES.withholding,
    exchange: 0,
  }

  it('pays the after-tax rate in each currency', () => {
    const outcome = carryOutcome(september)
    expect(outcome.colones).toBeCloseTo(1_048_450, 6)
    expect(outcome.dollars).toBeCloseTo(1_039_950, 6)
    expect(outcome.difference).toBeCloseTo(8_500, 6)
  })

  it('ties when the dollar rises by the break-even', () => {
    const breakEven = carryBreakEven(0.057, 0.047, 0.15)
    expect(breakEven).toBeCloseTo(1.04845 / 1.03995 - 1, 10)
    const outcome = carryOutcome({ ...september, exchange: breakEven })
    expect(outcome.difference).toBeCloseTo(0, 6)
  })

  it('leaves both deposits equal with no interest and no exchange move', () => {
    const outcome = carryOutcome({
      ...september,
      colones: 0,
      dollars: 0,
    })
    expect(outcome.difference).toBe(0)
    expect(outcome.breakEven).toBe(0)
  })

  it('keeps only the exchange move when the whole interest is withheld', () => {
    const outcome = carryOutcome({
      ...september,
      withholding: 1,
      exchange: -0.15,
    })
    expect(outcome.colones).toBe(1_000_000)
    expect(outcome.dollars).toBeCloseTo(850_000, 6)
  })

  it('draws the chart from −15% to +15%', () => {
    const curve = carryCurve(september)
    expect(curve).toHaveLength(31)
    expect(curve[0].variacion).toBeCloseTo(-0.15, 10)
    expect(curve[30].variacion).toBeCloseTo(0.15, 10)
  })
})

describe('patience lab', () => {
  it('matches known values of the normal distribution', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 7)
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 4)
    expect(normalCdf(-1)).toBeCloseTo(0.158655, 5)
  })

  it('gives the chance that a premium is still negative after some years', () => {
    expect(shortfallChance(0.03, 0.1, 1)).toBeCloseTo(0.382, 3)
    expect(shortfallChance(0.03, 0.1, 10)).toBeCloseTo(0.1714, 3)
    expect(shortfallChance(0.03, 0.1, 20)).toBeCloseTo(0.0899, 3)
  })

  it('stays at a coin toss with no premium, and at zero with no volatility', () => {
    expect(shortfallChance(0, 0.1, 20)).toBeCloseTo(0.5, 7)
    expect(shortfallChance(0.03, 0, 1)).toBe(0)
  })
})

describe('claim drill', () => {
  it('cycles through the claims', () => {
    expect(claimRound(1)).toBe(CLAIMS[0])
    expect(claimRound(CLAIMS.length + 1)).toBe(CLAIMS[0])
  })

  it('marks the right verdict and the wrong pick after an answer', () => {
    const round = CLAIMS[0]
    const wrong = round.verdict === 'ruido' ? 'dudosa' : 'ruido'
    const options = claimOptions(round, wrong, noop)
    expect(options.find((option) => option.id === round.verdict)?.state).toBe(
      'correct',
    )
    expect(options.find((option) => option.id === wrong)?.state).toBe('wrong')
    expect(options.every((option) => option.isDisabled)).toBe(true)
    expect(claimFeedback(round, wrong)).toContain(round.reason)
  })

  it('keeps score and streak', () => {
    const first = scoreClaim({ right: 0, total: 0, streak: 0 }, true)
    const second = scoreClaim(first, false)
    expect(first).toEqual({ right: 1, total: 1, streak: 1 })
    expect(second).toEqual({ right: 1, total: 2, streak: 0 })
  })
})
