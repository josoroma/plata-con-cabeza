import { describe, expect, it } from 'vitest'

import {
  BNCR_WIRE,
  BROKERS,
  CRITERIA,
  DECISION_INITIAL,
  DECISION_QUESTIONS,
  FGD_CAP,
  INVESTMENT_OPTIONS,
  KEY_POINTS,
  PRODUCTS,
  QUIZ,
  SECTIONS,
  SOURCES,
  TERMS,
} from '@/app/(es)/costa-rica/constants'
import type { NetReturnInput } from '@/app/(es)/costa-rica/types'
import {
  breakEvenReturn,
  brokerGroups,
  buildProductChips,
  comparisonView,
  decisionCards,
  estateCurve,
  estateTax,
  findProduct,
  fxBars,
  fxResult,
  guaranteeResult,
  guaranteeView,
  netReturnPath,
  productFacts,
  tentativeEstateTax,
  wireBars,
  wireFee,
  wirePlan,
} from '@/app/(es)/costa-rica/utils'

/* Worked by hand: 10 000 dollars for one year. */
const ONE_YEAR: NetReturnInput = {
  amount: 10_000,
  years: 1,
  cdpRate: 0.05,
  fundReturn: 0.07,
  dividendYield: 0.02,
  fundFee: 0.001,
  dividendWithholding: 0.3,
}

describe('wireFee', () => {
  it('charges the floor on small wires', () => {
    // 0,35% × 500 + 7 = 8,75, below the US$22 floor.
    expect(wireFee(500)).toBe(22)
    expect(wireFee(100)).toBe(22)
  })

  it('charges percent plus fixed between the floor and the cap', () => {
    // 0,35% × 6 000 + 7 = 28.
    expect(wireFee(6_000)).toBeCloseTo(28, 10)
    expect(wireFee(10_000)).toBeCloseTo(42, 10)
  })

  it('stops at the cap on large wires', () => {
    // 0,35% × 100 000 + 7 = 357, above the US$85 cap.
    expect(wireFee(100_000)).toBe(85)
    expect(wireFee(1_000_000)).toBe(85)
  })

  it('charges nothing when nothing is sent', () => {
    expect(wireFee(0)).toBe(0)
    expect(wireFee(-50)).toBe(0)
  })

  it('takes another schedule', () => {
    expect(wireFee(1_000, { percent: 0.01, fixed: 5, min: 0, max: 100 })).toBe(
      15,
    )
  })
})

describe('wirePlan', () => {
  it('reproduces the quiz example: twelve wires against one', () => {
    const plan = wirePlan({ yearly: 6_000, transfers: 12 })

    expect(plan.each).toBe(500)
    expect(plan.feeEach).toBe(22)
    expect(plan.feeTotal).toBe(264)
    expect(plan.share).toBeCloseTo(0.044, 10)
    expect(plan.feeSingle).toBeCloseTo(28, 10)
    expect(plan.shareSingle).toBeCloseTo(28 / 6_000, 10)
  })

  it('matches the single wire when there is only one', () => {
    const plan = wirePlan({ yearly: 6_000, transfers: 1 })

    expect(plan.feeTotal).toBeCloseTo(plan.feeSingle, 10)
  })

  it('reports no share when nothing is sent', () => {
    const plan = wirePlan({ yearly: 0, transfers: 12 })

    expect(plan.feeTotal).toBe(0)
    expect(plan.share).toBe(0)
    expect(plan.shareSingle).toBe(0)
  })

  it('caps every wire of a large yearly amount', () => {
    const plan = wirePlan({ yearly: 1_200_000, transfers: 12 })

    expect(plan.feeEach).toBe(BNCR_WIRE.max)
    expect(plan.feeTotal).toBe(12 * BNCR_WIRE.max)
  })
})

describe('wireBars', () => {
  it('adds the chosen frequency to the reference ones, sorted and highlighted', () => {
    const bars = wireBars({ yearly: 6_000, transfers: 3 })
    const counts = bars.map((bar) => bar.envios)

    expect(counts).toEqual([1, 2, 3, 4, 6, 12, 24])
    expect(bars.filter((bar) => bar.fill === 'var(--bear)')).toHaveLength(1)
    expect(bars[2].costo).toBeCloseTo(3 * 22, 10)
  })
})

describe('guaranteeResult', () => {
  it('leaves the excess over the cap to the liquidation', () => {
    const result = guaranteeResult({
      amount: 20_000_000,
      entities: 1,
      recovery: 0.5,
      kind: 'fgd',
    })

    expect(result.insured).toBe(FGD_CAP)
    expect(result.stateBacked).toBe(0)
    expect(result.exposed).toBe(14_000_000)
    expect(result.recovered).toBe(7_000_000)
    expect(result.lost).toBe(7_000_000)
  })

  it('covers everything once each entity holds less than the cap', () => {
    const result = guaranteeResult({
      amount: 20_000_000,
      entities: 4,
      recovery: 0,
      kind: 'fgd',
    })

    expect(result.perEntity).toBe(5_000_000)
    expect(result.insured).toBe(20_000_000)
    expect(result.exposed).toBe(0)
    expect(result.lost).toBe(0)
  })

  it('counts the cap once per entity', () => {
    const result = guaranteeResult({
      amount: 20_000_000,
      entities: 3,
      recovery: 0,
      kind: 'fgd',
    })

    expect(result.insured).toBe(18_000_000)
    expect(result.exposed).toBe(2_000_000)
  })

  it('backs the excess in a state bank and splits over two at most', () => {
    const result = guaranteeResult({
      amount: 20_000_000,
      entities: 6,
      recovery: 0,
      kind: 'estatal',
    })

    expect(result.entities).toBe(2)
    expect(result.perEntity).toBe(10_000_000)
    expect(result.insured).toBe(12_000_000)
    expect(result.stateBacked).toBe(8_000_000)
    expect(result.exposed).toBe(0)
    expect(result.lost).toBe(0)
  })

  it('protects nothing outside the fund', () => {
    const result = guaranteeResult({
      amount: 20_000_000,
      entities: 2,
      recovery: 0.25,
      kind: 'fuera',
    })

    expect(result.insured).toBe(0)
    expect(result.exposed).toBe(20_000_000)
    expect(result.lost).toBe(15_000_000)
  })

  it('reproduces the quiz example: a cooperative and the BCR', () => {
    const cooperative = guaranteeResult({
      amount: 10_000_000,
      entities: 1,
      recovery: 0,
      kind: 'fgd',
    })
    const stateBank = guaranteeResult({
      amount: 10_000_000,
      entities: 1,
      recovery: 0,
      kind: 'estatal',
    })

    expect(cooperative.insured).toBe(6_000_000)
    expect(cooperative.exposed).toBe(4_000_000)
    expect(stateBank.insured).toBe(6_000_000)
    expect(stateBank.stateBacked).toBe(4_000_000)
  })

  it('handles an empty deposit', () => {
    const result = guaranteeResult({
      amount: 0,
      entities: 1,
      recovery: 0.5,
      kind: 'fgd',
    })

    expect(result.insured).toBe(0)
    expect(result.lost).toBe(0)
  })
})

describe('guaranteeView', () => {
  it('drops empty slices and keeps the pieces adding up to the deposit', () => {
    const view = guaranteeView({
      amount: 20_000_000,
      entities: 1,
      recovery: 0.5,
      kind: 'fgd',
    })
    const total = view.slices.reduce((sum, slice) => sum + slice.value, 0)

    expect(view.slices.map((slice) => slice.id)).toEqual([
      'fgd',
      'recuperado',
      'perdido',
    ])
    expect(total).toBe(20_000_000)
    expect(view.reading).toContain('Repartido en 4 entidades')
  })
})

describe('tentativeEstateTax', () => {
  it('follows the 26 USC 2001(c) table at each bracket edge', () => {
    expect(tentativeEstateTax(10_000)).toBeCloseTo(1_800, 6)
    expect(tentativeEstateTax(20_000)).toBeCloseTo(3_800, 6)
    expect(tentativeEstateTax(40_000)).toBeCloseTo(8_200, 6)
    expect(tentativeEstateTax(60_000)).toBeCloseTo(13_000, 6)
    expect(tentativeEstateTax(80_000)).toBeCloseTo(18_200, 6)
    expect(tentativeEstateTax(100_000)).toBeCloseTo(23_800, 6)
    expect(tentativeEstateTax(150_000)).toBeCloseTo(38_800, 6)
    expect(tentativeEstateTax(250_000)).toBeCloseTo(70_800, 6)
    expect(tentativeEstateTax(500_000)).toBeCloseTo(155_800, 6)
    expect(tentativeEstateTax(750_000)).toBeCloseTo(248_300, 6)
    expect(tentativeEstateTax(1_000_000)).toBeCloseTo(345_800, 6)
    expect(tentativeEstateTax(2_000_000)).toBeCloseTo(745_800, 6)
  })
})

describe('estateTax', () => {
  it('is zero up to US$60 000, where the credit covers the tax', () => {
    expect(estateTax(0, 'eeuu').tax).toBe(0)
    expect(estateTax(0, 'eeuu').effective).toBe(0)
    expect(estateTax(60_000, 'eeuu').tax).toBeCloseTo(0, 6)
  })

  it('reproduces the US$200 000 example', () => {
    const result = estateTax(200_000, 'eeuu')

    expect(result.tax).toBeCloseTo(41_800, 6)
    expect(result.effective).toBeCloseTo(0.209, 10)
    expect(result.excess).toBe(140_000)
    expect(result.marginalShare).toBeCloseTo(41_800 / 140_000, 10)
  })

  it('reaches US$332 800 at one million', () => {
    expect(estateTax(1_000_000, 'eeuu').tax).toBeCloseTo(332_800, 6)
  })

  it('leaves an Irish-domiciled fund out', () => {
    const result = estateTax(500_000, 'irlanda')

    expect(result.taxable).toBe(0)
    expect(result.tax).toBe(0)
  })

  it('draws one point every US$50 000 up to one million', () => {
    const curve = estateCurve()

    expect(curve).toHaveLength(21)
    expect(curve[4]).toEqual({ saldo: 200_000, eeuu: 41_800, irlanda: 0 })
  })
})

describe('fxResult', () => {
  it('reproduces the quiz example: January 2026 to 4 December 2026', () => {
    const result = fxResult({
      startRate: 497.07,
      endRate: 442.68,
      dollarReturn: 0.04,
    })

    expect(result.dollars).toBeCloseTo(2_011.79, 2)
    expect(result.proceeds).toBeCloseTo(926_202, 0)
    expect(result.rateChange).toBeCloseTo(-0.1094, 4)
    expect(result.colonReturn).toBeCloseTo(-0.0738, 4)
    expect(result.breakEven).toBeCloseTo(0.1229, 4)
  })

  it('gives back the colones when nothing moves', () => {
    const result = fxResult({ startRate: 500, endRate: 500, dollarReturn: 0 })

    expect(result.colonReturn).toBeCloseTo(0, 12)
    expect(result.breakEven).toBe(0)
  })

  it('shows the whole fall from the June 2022 high', () => {
    const result = fxResult({
      startRate: 696.76,
      endRate: 442.68,
      dollarReturn: 0,
    })

    expect(result.colonReturn).toBeCloseTo(442.68 / 696.76 - 1, 12)
  })

  it('lets a dearer dollar absorb a loss in dollars', () => {
    const result = fxResult({ startRate: 500, endRate: 600, dollarReturn: 0 })

    expect(result.breakEven).toBeCloseTo(-1 / 6, 12)
    expect(result.colonReturn).toBeCloseTo(0.2, 12)
  })

  it('does not divide by zero', () => {
    const result = fxResult({ startRate: 0, endRate: 0, dollarReturn: 0.1 })

    expect(result.dollars).toBe(0)
    expect(result.breakEven).toBe(0)
  })
})

describe('fxBars', () => {
  it('lists the four dated rates and the selling rate', () => {
    const bars = fxBars('ene-2026', 442.68)

    expect(bars.map((bar) => bar.tipo)).toEqual([
      696.76, 597.34, 523.46, 497.07, 442.68,
    ])
    expect(bars[3].fill).toBe('var(--signal)')
  })
})

describe('netReturnPath', () => {
  it('reproduces the one-year example worked by hand', () => {
    const result = netReturnPath(ONE_YEAR)

    // CDP: 500 of interest, 75 withheld.
    expect(result.cdpTax).toBeCloseTo(75, 10)
    expect(result.cdpFinal).toBeCloseTo(10_425, 10)
    // Fund: 42 to wire out, 9 958 invested.
    expect(result.wireOut).toBeCloseTo(42, 10)
    expect(result.dividendTax).toBeCloseTo(59.748, 10)
    expect(result.fundFees).toBeCloseTo(9.958, 10)
    // 9 958 × 1,07 − 59,748 − 9,958 = 10 585,354, minus 42 to bring it home.
    expect(result.fundFinal).toBeCloseTo(10_543.354, 8)
    expect(result.points[1].gross).toBeCloseTo(10_700, 10)
    expect(result.cdpYearly).toBeCloseTo(0.0425, 10)
  })

  it('compounds the CDP after withholding', () => {
    const result = netReturnPath({ ...ONE_YEAR, years: 2 })

    expect(result.cdpFinal).toBeCloseTo(10_000 * 1.0425 ** 2, 8)
    expect(result.points).toHaveLength(3)
  })

  it('charges both wires even if the money comes straight back', () => {
    const result = netReturnPath({ ...ONE_YEAR, years: 0 })

    expect(result.points).toHaveLength(1)
    expect(result.fundFinal).toBeCloseTo(10_000 - 42 - 42, 10)
    expect(result.cdpFinal).toBe(10_000)
  })

  it('uses the wire floor and cap at the extremes', () => {
    expect(netReturnPath({ ...ONE_YEAR, amount: 100 }).wireOut).toBe(22)
    expect(netReturnPath({ ...ONE_YEAR, amount: 1_000_000 }).wireOut).toBe(85)
  })

  it('stays at zero with nothing invested', () => {
    const result = netReturnPath({ ...ONE_YEAR, amount: 0, years: 5 })

    expect(result.cdpFinal).toBe(0)
    expect(result.fundFinal).toBe(0)
    expect(result.wireIn).toBe(0)
    expect(result.cdpYearly).toBe(0)
  })

  it('never shows a negative balance', () => {
    const result = netReturnPath({ ...ONE_YEAR, amount: 50, fundReturn: 0 })

    expect(result.fundFinal).toBe(0)
  })
})

describe('breakEvenReturn', () => {
  it('finds the fund return that ends level with the CDP', () => {
    const input = { ...ONE_YEAR, years: 10 }
    const rate = breakEvenReturn(input)
    const level = netReturnPath({ ...input, fundReturn: rate })

    expect(level.fundFinal).toBeCloseTo(level.cdpFinal, 4)
    expect(rate).toBeGreaterThan(input.cdpRate * 0.85)
  })
})

describe('comparisonView', () => {
  it('shows one criterion for the chosen origin', () => {
    const view = comparisonView('costos', 'local')

    expect(view.columns.map((column) => column.id)).toEqual(['costos'])
    expect(view.rows.every((row) => row.cells.costos.length > 0)).toBe(true)
    expect(view.rows).toHaveLength(
      INVESTMENT_OPTIONS.filter((option) => option.origin === 'local').length,
    )
    expect(view.caption).toContain('costos')
  })

  it('shows every criterion and every option on demand', () => {
    const view = comparisonView('todos', 'todas')

    expect(view.columns).toHaveLength(CRITERIA.length)
    expect(view.rows).toHaveLength(INVESTMENT_OPTIONS.length)
    expect(view.isWide).toBe(true)
  })
})

describe('decisionCards', () => {
  it('shows the answer picked for each question and reports changes', () => {
    const calls: [string, string][] = []
    const cards = decisionCards(DECISION_INITIAL, (id, value) => {
      calls.push([id, value])
    })

    expect(cards.map((card) => card.value)).toEqual(
      DECISION_QUESTIONS.map((question) => DECISION_INITIAL[question.id]),
    )
    cards[0].onChange(['menos-1000'])
    cards[0].onChange([])
    expect(calls).toEqual([['monto', 'menos-1000']])
  })

  it('cites a source for every answer', () => {
    const options = DECISION_QUESTIONS.flatMap((question) => question.options)

    expect(options.every((option) => option.sources.length > 0)).toBe(true)
  })
})

describe('regulator explorer', () => {
  it('builds one chip per product and four facts per product', () => {
    const picked: string[] = []
    const chips = buildProductChips('fondo', (id) => picked.push(id))

    expect(chips).toHaveLength(PRODUCTS.length)
    expect(chips.filter((chip) => chip.isActive)).toHaveLength(1)
    chips[0].onSelect()
    expect(picked).toEqual(['cdp'])
    expect(productFacts(findProduct('seguro'))).toHaveLength(4)
  })

  it('cites every product', () => {
    expect(PRODUCTS.every((product) => product.sources.length > 0)).toBe(true)
  })
})

describe('brokerGroups', () => {
  it('places every broker in its evidence group, in order', () => {
    const groups = brokerGroups()

    expect(groups.map((group) => group.id)).toEqual([
      'confirmado',
      'probable',
      'sin-confirmar',
      'no',
    ])
    expect(groups.flatMap((group) => group.entries)).toHaveLength(
      BROKERS.length,
    )
    expect(BROKERS.every((broker) => broker.sources.length > 0)).toBe(true)
  })
})

describe('lesson content', () => {
  it('ends with the review and has unique section ids', () => {
    const ids = SECTIONS.map((section) => section.id)

    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.at(-1)).toBe('repaso')
  })

  it('has five key points and five questions with four options each', () => {
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    QUIZ.forEach((question) => {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    })
  })

  it('dates and links every source', () => {
    Object.values(SOURCES).forEach((source) => {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.published).toMatch(/^\d{4}(-\d{2}){0,2}$/)
      expect(source.accessed).toBe('2026-12-06')
    })
  })

  it('keeps source and term ids unique', () => {
    const sources = Object.values(SOURCES).map((source) => source.id)
    const terms = Object.values(TERMS).map((term) => term.id)

    expect(new Set(sources).size).toBe(sources.length)
    expect(new Set(terms).size).toBe(terms.length)
  })

  it('fills every cell of the comparison', () => {
    const criteria = CRITERIA.map((criterion) => criterion.id).sort()

    INVESTMENT_OPTIONS.forEach((option) => {
      expect(Object.keys(option.cells).sort()).toEqual(criteria)
      expect(Object.values(option.cells).every(Boolean)).toBe(true)
    })
  })
})
