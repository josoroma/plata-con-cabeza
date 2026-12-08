import { describe, expect, it } from 'vitest'

import { BOND_2022, YIELD_CURVES } from '@/app/(es)/bonos/constants'
import type { AfterTaxInputs, BondTerms } from '@/app/(es)/bonos/types'
import {
  afterTaxView,
  bondPrice,
  breakEvenAmount,
  cashflowChart,
  crDate,
  curveShape,
  curveSlope,
  durationEstimate,
  findCurve,
  findMaturity,
  findScenario,
  inflationView,
  interestAfterTax,
  macaulayDuration,
  modifiedDuration,
  priceLabView,
  priceTone,
  ratingDetail,
  repriceChange,
  seesawGeometry,
  shockView,
  wireRoundTrip,
} from '@/app/(es)/bonos/utils'

const bond = (
  coupon: number,
  years: number,
  marketYield: number,
): BondTerms => ({
  coupon,
  years,
  marketYield,
})

const statValue = (stats: { id: string; value: string }[], id: string) =>
  stats.find((stat) => stat.id === id)?.value

const AFTER_TAX: AfterTaxInputs = {
  amount: 10_000,
  months: 3,
  cdpRate: 0.028,
  treasuryRate: 0.0434,
  withholding: 0.15,
  costs: 60,
}

describe('bondPrice', () => {
  it('is 100 when the coupon equals the market yield', () => {
    expect(bondPrice(bond(0.05, 10, 0.05))).toBeCloseTo(100, 10)
    expect(bondPrice(bond(0.015, 2, 0.015))).toBeCloseTo(100, 10)
  })

  it('trades below 100 when the market asks for more than the coupon', () => {
    expect(bondPrice(bond(0.04, 10, 0.05))).toBeCloseTo(92.2054, 4)
  })

  it('trades above 100 when the market asks for less', () => {
    expect(bondPrice(bond(0.06, 10, 0.05))).toBeGreaterThan(100)
  })

  it('adds up every payment when the yield is zero', () => {
    expect(bondPrice(bond(0.04, 10, 0))).toBeCloseTo(140, 10)
  })

  it('discounts only the principal of a zero-coupon bond', () => {
    expect(bondPrice(bond(0, 10, 0.05))).toBeCloseTo(100 / 1.025 ** 20, 10)
    expect(bondPrice(bond(0, 10, 0.05))).toBeCloseTo(61.0271, 4)
  })

  it('prices the 2022 example at about 82 per 100', () => {
    expect(bondPrice(BOND_2022)).toBeCloseTo(82.065, 2)
  })
})

describe('duration', () => {
  it('equals the maturity for a zero-coupon bond', () => {
    expect(macaulayDuration(bond(0, 10, 0.05))).toBeCloseTo(10, 10)
  })

  it('is shorter than the maturity when coupons arrive along the way', () => {
    expect(macaulayDuration(bond(0.05, 2, 0.05))).toBeCloseTo(1.928, 3)
    expect(macaulayDuration(bond(0.05, 10, 0.05))).toBeCloseTo(7.9894, 4)
    expect(macaulayDuration(bond(0.05, 30, 0.05))).toBeCloseTo(15.8407, 4)
  })

  it('is longer for a lower coupon at the same maturity', () => {
    expect(modifiedDuration(bond(0.015, 10, 0.015))).toBeCloseTo(9.254, 3)
    expect(modifiedDuration(bond(0.05, 10, 0.05))).toBeCloseTo(7.7946, 4)
  })

  it('divides the Macaulay duration by one plus half the yield', () => {
    const terms = bond(0.05, 30, 0.05)
    expect(modifiedDuration(terms)).toBeCloseTo(
      macaulayDuration(terms) / 1.025,
      10,
    )
  })
})

describe('repriceChange and durationEstimate', () => {
  const tenYear = bond(0.05, 10, 0.05)

  it('reprices exactly after a one-point move', () => {
    expect(repriceChange(tenYear, 0.01)).toBeCloseTo(-0.074387, 6)
    expect(repriceChange(tenYear, -0.01)).toBeCloseTo(0.081757, 6)
  })

  it('applies the rule of thumb: duration times the move', () => {
    expect(durationEstimate(tenYear, 0.01)).toBeCloseTo(-0.077946, 6)
  })

  it('overstates losses and understates gains (convexity)', () => {
    for (const shift of [0.005, 0.01, 0.02]) {
      expect(durationEstimate(tenYear, shift)).toBeLessThan(
        repriceChange(tenYear, shift),
      )
      expect(durationEstimate(tenYear, -shift)).toBeLessThan(
        repriceChange(tenYear, -shift),
      )
    }
  })

  it('loses more on longer bonds for the same move', () => {
    const changes = [2, 10, 30].map((years) =>
      repriceChange(bond(0.05, years, 0.05), 0.01),
    )
    expect(changes[0]).toBeCloseTo(-0.018585, 5)
    expect(changes[2]).toBeCloseTo(-0.138378, 5)
    expect(changes[1]).toBeLessThan(changes[0])
    expect(changes[2]).toBeLessThan(changes[1])
  })

  it('stops the yield at zero', () => {
    const terms = bond(0.01, 30, 0.01)
    const atZero =
      bondPrice({ ...terms, marketYield: 0 }) / bondPrice(terms) - 1
    expect(repriceChange(terms, -0.03)).toBeCloseTo(atZero, 10)
    expect(durationEstimate(terms, -0.03)).toBeCloseTo(
      modifiedDuration(terms) * 0.01,
      10,
    )
  })
})

describe('price lab', () => {
  it('names where the bond trades against its face value', () => {
    expect(priceTone({ coupon: 0.05, years: 10, marketYield: 0.05 })).toBe(
      'par',
    )
    expect(priceTone({ coupon: 0.04, years: 10, marketYield: 0.05 })).toBe(
      'descuento',
    )
    expect(priceTone({ coupon: 0.06, years: 10, marketYield: 0.05 })).toBe(
      'prima',
    )
  })

  it('tilts the seesaw: rate end up, price end down at a discount', () => {
    const geometry = seesawGeometry({
      coupon: 0.02,
      years: 10,
      marketYield: 0.08,
    })
    expect(geometry.rateY).toBeLessThan(geometry.priceY)
    expect(geometry.priceText).toBe('Precio 59,23')
  })

  it('keeps the seesaw level at par', () => {
    const geometry = seesawGeometry({
      coupon: 0.05,
      years: 10,
      marketYield: 0.05,
    })
    expect(geometry.rateY).toBeCloseTo(geometry.priceY, 10)
  })

  it('reports the price and the gain a buyer locks in', () => {
    const view = priceLabView({ coupon: 0.04, years: 10, marketYield: 0.05 })
    expect(statValue(view.stats, 'precio')).toBe('92,21')
    expect(statValue(view.stats, 'frente')).toBe('−7,8%')
    expect(view.reading).toContain('gana 7,79 al vencimiento')
  })
})

describe('shockView', () => {
  it('replays 2022: a 10-year bond bought at 1.5% after a 2.36-point rise', () => {
    const view = shockView({ rate: 0.015, shift: 2.36 }, findMaturity('y10'))
    expect(statValue(view.stats, 'tasa')).toBe('3,86%')
    expect(statValue(view.stats, 'elegido')).toBe('−19,4%')
    expect(statValue(view.stats, 'regla')).toBe('−21,8%')
    expect(statValue(view.stats, 'corto')).toBe('−4,5%')
    expect(view.bars.map((bar) => bar.maturity)).toContain('10')
  })

  it('caps a cut at the yield the bond had', () => {
    const view = shockView({ rate: 0.01, shift: -3 }, findMaturity('y30'))
    expect(statValue(view.stats, 'tasa')).toBe('0,00%')
    expect(statValue(view.stats, 'elegido')).toBe('+30,0%')
    expect(view.reading).toContain('no baja de 0%')
  })

  it('says nothing moves when the rate stays put', () => {
    const view = shockView({ rate: 0.03, shift: 0 }, findMaturity('y5'))
    expect(view.bars.every((bar) => bar.change === 0)).toBe(true)
    expect(view.reading).toContain('ningún precio cambia')
  })
})

describe('yield curve', () => {
  it('classifies each dated curve by its 10-year minus 3-month slope', () => {
    const shapes = Object.fromEntries(
      YIELD_CURVES.map((curve) => [curve.value, curveShape(curve)]),
    )
    expect(shapes).toEqual({
      d2021: 'normal',
      d2022: 'invertida',
      d2023: 'invertida',
      d2024: 'plana',
      d2025: 'normal',
      d2026: 'normal',
    })
  })

  it('measures the latest slope in points', () => {
    expect(curveSlope(findCurve('d2026'))).toBeCloseTo(0.74, 10)
  })
})

describe('ratingDetail', () => {
  it('counts notches from the last investment-grade step', () => {
    expect(ratingDetail('aaa').reading).toContain('nueve escalones por encima')
    expect(ratingDetail('bbb-minus').reading).toContain(
      'último escalón del grado de inversión',
    )
    expect(ratingDetail('c').reading).toContain('11 escalones por debajo')
    expect(ratingDetail('d').reading).toContain('impago')
  })

  it('marks where the agencies placed Costa Rica', () => {
    const bbPlus = ratingDetail('bb-plus').reading
    expect(bbPlus).toContain('un escalón por debajo')
    expect(bbPlus).toContain('Fitch (BB+')
    const bb = ratingDetail('bb').reading
    expect(bb).toContain('dos escalones por debajo')
    expect(bb).toContain('S&P (BB')
    expect(bb).toContain('Moody’s (Ba2')
  })
})

describe('inflationView', () => {
  it('adds the assumed inflation to the real yield of the TIPS', () => {
    const view = inflationView({ inflation: 0.03 })
    expect(statValue(view.stats, 'tips')).toBe('5,95%')
    expect(statValue(view.stats, 'diferencia')).toBe('+0,87 puntos')
  })
})

describe('after-tax comparison', () => {
  it('takes tax and costs off simple interest', () => {
    const result = interestAfterTax({
      amount: 10_000,
      rate: 0.028,
      months: 3,
      tax: 0.15,
      costs: 0,
    })
    expect(result.gross).toBeCloseTo(70, 10)
    expect(result.tax).toBeCloseTo(10.5, 10)
    expect(result.net).toBeCloseTo(59.5, 10)
  })

  it('leaves less with the bill on US$10 000 for 3 months under the law in force', () => {
    const view = afterTaxView(AFTER_TAX, findScenario('vigente'))
    expect(view.bars[0].net).toBeCloseTo(59.5, 10)
    expect(view.bars[1].net).toBeCloseTo(48.5, 10)
    expect(statValue(view.stats, 'diferencia')).toBe('−$11,00')
    expect(breakEvenAmount(AFTER_TAX, 0)).toBeCloseTo(12_244.9, 1)
  })

  it('moves the break-even up if foreign interest were taxed at 15%', () => {
    const view = afterTaxView(AFTER_TAX, findScenario('proyecto'))
    expect(view.bars[1].net).toBeCloseTo(108.5 * 0.85 - 60, 10)
    expect(breakEvenAmount(AFTER_TAX, 0.15)).toBeCloseTo(18_335, 0)
  })

  it('finds no break-even when the bill pays less after tax', () => {
    expect(breakEvenAmount({ ...AFTER_TAX, treasuryRate: 0.02 }, 0)).toBeNull()
  })

  it('says any amount works when there are no costs', () => {
    const view = afterTaxView(
      { ...AFTER_TAX, costs: 0 },
      findScenario('vigente'),
    )
    expect(statValue(view.stats, 'equilibrio')).toBe('Cualquier monto')
  })

  it('charges the wire tariff with its floor and ceiling', () => {
    expect(wireRoundTrip(1_000)).toBe(46)
    expect(wireRoundTrip(10_000)).toBe(59)
    expect(wireRoundTrip(100_000)).toBe(109)
  })
})

describe('cashflowChart', () => {
  it('pays ten coupons of US$25 and the principal on the last date', () => {
    const chart = cashflowChart()
    expect(chart.data).toHaveLength(10)
    expect(chart.data.every((row) => row.coupon === 25)).toBe(true)
    expect(chart.data.at(-1)).toMatchObject({ payment: '5', principal: 1000 })
  })
})

describe('crDate', () => {
  it('prints the ninth month as written in Costa Rica', () => {
    expect(crDate('2026-09-17')).toBe('17 de setiembre de 2026')
  })
})
