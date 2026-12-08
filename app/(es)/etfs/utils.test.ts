import { describe, expect, it } from 'vitest'

import {
  ARBITRAGE_FIELDS,
  ARBITRAGE_SHARES,
  DOMICILE_FIELDS,
  ETF_FUNDS,
  FEE_FIELDS,
  SHEET_LINES,
  SHEET_QUESTIONS,
  SOURCES,
  TERMS,
} from '@/app/(es)/etfs/constants'
import {
  arbitragePath,
  arbitrageView,
  buildSheetOptions,
  closedFundFacts,
  costFacts,
  domicileComparison,
  domicileExampleRows,
  domicileFacts,
  domicileView,
  estateTax,
  evidenceFacts,
  feeDrag,
  feeDragView,
  filterFunds,
  finderSummary,
  fundRows,
  sheetFeedback,
  sheetQuestion,
} from '@/app/(es)/etfs/utils'
import { initialValues } from '@/lib/controls/utils'
import { formatDollars, formatNumber, formatPercent } from '@/lib/format/utils'

const FEE_DEFAULTS = initialValues(FEE_FIELDS)
const ARBITRAGE_DEFAULTS = initialValues(ARBITRAGE_FIELDS)
const DOMICILE_DEFAULTS = initialValues(DOMICILE_FIELDS)

describe('feeDrag', () => {
  it('matches a case worked by hand', () => {
    const result = feeDrag({
      initial: 10_000,
      monthly: 0,
      years: 1,
      rate: 0.07,
      feeA: 0,
      feeB: 0.01,
    })
    expect(result.finalA).toBeCloseTo(10_700, 6)
    // 10 000 × 1.07 × 0.99
    expect(result.finalB).toBeCloseTo(10_593, 6)
    expect(result.gap).toBeCloseTo(107, 6)
    expect(result.share).toBeCloseTo(0.01, 10)
    expect(result.contributed).toBe(10_000)
  })

  it('shows a visible gap with the default settings', () => {
    const result = feeDrag(FEE_DEFAULTS)
    expect(result.finalA).toBeGreaterThan(result.finalB)
    expect(result.contributed).toBe(5_000 + 200 * 12 * 30)
    expect(result.share).toBeGreaterThan(0.15)
    expect(result.share).toBeLessThan(0.19)
    expect(result.data).toHaveLength(31)
  })

  it('finds no gap when the fees are equal, whichever fund is dearer', () => {
    const same = feeDrag({ ...FEE_DEFAULTS, feeA: 0.005, feeB: 0.005 })
    expect(same.gap).toBe(0)
    expect(same.share).toBe(0)

    const swapped = feeDrag({ ...FEE_DEFAULTS, feeA: 0.01, feeB: 0.0007 })
    expect(swapped.gap).toBeCloseTo(feeDrag(FEE_DEFAULTS).gap, 6)
  })

  it('handles the zero case and the ends of every slider', () => {
    const empty = feeDrag({ ...FEE_DEFAULTS, initial: 0, monthly: 0 })
    expect(empty.finalA).toBe(0)
    expect(empty.share).toBe(0)
    expect(
      feeDragView({ ...FEE_DEFAULTS, initial: 0, monthly: 0 }).reading,
    ).toContain('no hay saldo')

    for (const field of FEE_FIELDS)
      for (const value of [field.min, field.max]) {
        const result = feeDrag({ ...FEE_DEFAULTS, [field.id]: value })
        expect(Number.isFinite(result.finalA)).toBe(true)
        expect(Number.isFinite(result.finalB)).toBe(true)
        expect(result.finalA).toBeGreaterThanOrEqual(0)
        expect(result.share).toBeGreaterThanOrEqual(0)
        expect(result.share).toBeLessThan(1)
      }
  })
})

describe('arbitragePath', () => {
  it('pulls a premium down to the cost of arbitrage by creating shares', () => {
    const path = arbitragePath(ARBITRAGE_DEFAULTS)
    const last = path[path.length - 1]
    expect(path[0].gap).toBe(0.008)
    expect(path[0].price).toBeCloseTo(100.8, 10)
    expect(path[0].pays).toBe(true)
    expect(last.gap).toBeCloseTo(ARBITRAGE_DEFAULTS.cost, 10)
    expect(last.pays).toBe(false)
    expect(last.shares).toBeGreaterThan(ARBITRAGE_SHARES)
    path.slice(1).forEach((round, index) => {
      expect(round.gap).toBeLessThan(path[index].gap)
      expect(round.traded).toBeGreaterThan(0)
    })
  })

  it('pulls a discount up by redeeming shares', () => {
    const path = arbitragePath({ gap: -0.01, cost: 0.002 })
    const last = path[path.length - 1]
    expect(last.gap).toBeCloseTo(-0.002, 10)
    expect(last.shares).toBeLessThan(ARBITRAGE_SHARES)
  })

  it('does nothing when the gap is inside the cost band', () => {
    expect(arbitragePath({ gap: 0.001, cost: 0.001 })).toHaveLength(1)
    expect(arbitragePath({ gap: -0.002, cost: 0.005 })).toHaveLength(1)
    expect(arbitragePath({ gap: 0, cost: 0.001 })).toHaveLength(1)
    expect(arbitragePath({ gap: 0, cost: 0.001 })[0].pays).toBe(false)
  })

  it('settles within a few rounds at the widest gap', () => {
    for (const gap of [-0.015, 0.015]) {
      const path = arbitragePath({ gap, cost: 0.0005 })
      expect(path.length).toBeLessThanOrEqual(8)
      expect(path[path.length - 1].pays).toBe(false)
    }
  })

  it('clamps the step and says when there is nothing left to do', () => {
    const path = arbitragePath(ARBITRAGE_DEFAULTS)
    const first = arbitrageView(path, 0, ARBITRAGE_DEFAULTS.cost)
    const end = arbitrageView(path, 99, ARBITRAGE_DEFAULTS.cost)
    expect(first.canAdvance).toBe(true)
    expect(first.geometry.trail).toHaveLength(0)
    expect(end.canAdvance).toBe(false)
    expect(end.geometry.trail).toHaveLength(path.length - 1)
    expect(end.geometry.priceX).toBeLessThan(first.geometry.priceX)
    expect(end.geometry.priceX).toBeGreaterThan(end.geometry.navX)
  })
})

describe('estateTax', () => {
  it('is zero up to the US$60 000 threshold', () => {
    expect(estateTax(0)).toBe(0)
    expect(estateTax(5_000)).toBe(0)
    expect(estateTax(60_000)).toBe(0)
  })

  it('reproduces the worked examples in the research notes', () => {
    expect(estateTax(200_000)).toBeCloseTo(41_800, 6)
    expect(estateTax(500_000)).toBeCloseTo(142_800, 6)
    expect(estateTax(1_000_000)).toBeCloseTo(332_800, 6)
  })

  it('charges 40% above one million', () => {
    expect(estateTax(1_100_000) - estateTax(1_000_000)).toBeCloseTo(40_000, 6)
  })
})

describe('domicileComparison', () => {
  it('matches the withholding arithmetic worked by hand', () => {
    const result = domicileComparison({
      dividendYield: 0.0112,
      balance: 100_000,
      years: 10,
    })
    expect(result.usYearly).toBeCloseTo(336, 6)
    expect(result.irishYearly).toBeCloseTo(168, 6)
    expect(result.totalGap).toBeCloseTo(1_680, 6)
    expect(result.crossesThreshold).toBe(true)
    expect(result.estateTax).toBeCloseTo(10_800, 6)
    expect(result.data).toHaveLength(11)
    expect(result.data[10]).toEqual({ year: 10, eeuu: 3_360, irlanda: 1_680 })
  })

  it('flags the estate threshold only above US$60 000', () => {
    const at = domicileComparison({ ...DOMICILE_DEFAULTS, balance: 60_000 })
    const over = domicileComparison({ ...DOMICILE_DEFAULTS, balance: 65_000 })
    expect(at.crossesThreshold).toBe(false)
    expect(at.estateTax).toBe(0)
    expect(over.crossesThreshold).toBe(true)
    expect(over.estateTax).toBeCloseTo(1_300, 6)
  })

  it('handles zero yield and the ends of every slider', () => {
    const none = domicileComparison({ ...DOMICILE_DEFAULTS, dividendYield: 0 })
    expect(none.usYearly).toBe(0)
    expect(none.totalGap).toBe(0)
    expect(
      domicileView({ ...DOMICILE_DEFAULTS, dividendYield: 0 }).reading,
    ).toContain('Sin dividendos')

    for (const field of DOMICILE_FIELDS)
      for (const value of [field.min, field.max]) {
        const result = domicileComparison({
          ...DOMICILE_DEFAULTS,
          [field.id]: value,
        })
        expect(result.usYearly).toBeGreaterThanOrEqual(result.irishYearly)
        expect(Number.isFinite(result.estateTax)).toBe(true)
      }
  })

  it('rebuilds the worked example table', () => {
    const rows = domicileExampleRows()
    const dollars = rows.find((row) => row.id === 'dolares')
    const tax = rows.find((row) => row.id === 'retencion')
    expect(dollars?.cells).toEqual({
      voo: formatDollars(366),
      cspx: formatDollars(238),
      spyl: formatDollars(198),
    })
    expect(tax?.cells.voo).toBe(formatPercent(0.00336, 3))
    expect(tax?.cells.cspx).toBe(formatPercent(0.00168, 3))
  })
})

describe('fund finder', () => {
  const all = { exposure: 'todas', domicile: 'todos', policy: 'todas' } as const

  it('lists every fund when nothing is filtered', () => {
    expect(filterFunds(all)).toHaveLength(ETF_FUNDS.length)
    expect(fundRows(filterFunds(all))).toHaveLength(ETF_FUNDS.length)
  })

  it('finds no accumulating fund domiciled in the United States', () => {
    const filters = { ...all, domicile: 'eeuu', policy: 'acumula' } as const
    expect(filterFunds(filters)).toHaveLength(0)
    expect(finderSummary(filters, [])).toContain('Estados Unidos')
  })

  it('combines the three filters', () => {
    const funds = filterFunds({
      exposure: 'sp500',
      domicile: 'irlanda',
      policy: 'reparte',
    })
    expect(funds.map((fund) => fund.id)).toEqual(['vusa'])
  })

  it('covers every exposure in both domiciles', () => {
    for (const exposure of [
      'sp500',
      'nasdaq100',
      'mundo',
      'desarrollados',
      'emergentes',
      'bonos',
    ] as const)
      for (const domicile of ['eeuu', 'irlanda'] as const)
        expect(
          filterFunds({ ...all, exposure, domicile }).length,
        ).toBeGreaterThan(0)
  })

  it('keeps the SPY fee unrounded and flags aggregator rows', () => {
    const rows = fundRows(ETF_FUNDS)
    expect(rows.find((row) => row.id === 'spy')?.fee).toBe(
      formatPercent(0.000945, 4),
    )
    expect(rows.find((row) => row.id === 'voo')?.isUnconfirmed).toBe(true)
    expect(rows.find((row) => row.id === 'ivv')?.isUnconfirmed).toBe(false)
  })

  it('has unique ids, a dated source per fund and fees below 1%', () => {
    expect(new Set(ETF_FUNDS.map((fund) => fund.id)).size).toBe(
      ETF_FUNDS.length,
    )
    for (const fund of ETF_FUNDS) {
      expect(fund.source.url).toMatch(/^https:\/\//)
      expect(fund.source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(fund.fee).toBeGreaterThan(0)
      expect(fund.fee).toBeLessThan(0.01)
      expect(fund.domicile === 'eeuu' ? fund.policy : 'reparte').toBe('reparte')
    }
  })
})

describe('fact-sheet drill', () => {
  const noop = () => {}

  it('asks only about lines that exist on the sheet', () => {
    const ids = SHEET_LINES.map((line) => line.id)
    for (const question of SHEET_QUESTIONS)
      for (const answer of question.answers) expect(ids).toContain(answer)
  })

  it('repeats the series after the last question', () => {
    expect(sheetQuestion(SHEET_QUESTIONS.length)).toBe(SHEET_QUESTIONS[0])
  })

  it('marks a right pick, and shows the answer after a wrong one', () => {
    const question = SHEET_QUESTIONS[0]
    const right = buildSheetOptions(question, 'gastos', noop)
    expect(right.find((line) => line.id === 'gastos')?.state).toBe('correct')
    expect(right.every((line) => line.isDisabled)).toBe(true)
    expect(sheetFeedback(question, 'gastos')).toMatch(/^Correcto/)

    const wrong = buildSheetOptions(question, 'moneda', noop)
    expect(wrong.find((line) => line.id === 'moneda')?.state).toBe('wrong')
    expect(wrong.find((line) => line.id === 'gastos')?.state).toBe('correct')
    expect(sheetFeedback(question, null)).toBe('')
  })

  it('accepts either line that names the domicile', () => {
    const question = SHEET_QUESTIONS[2]
    const options = buildSheetOptions(question, 'isin', noop)
    expect(options.find((line) => line.id === 'isin')?.state).toBe('correct')
    expect(options.find((line) => line.id === 'domicilio')?.state).toBe('idle')
  })
})

describe('facts quoted in the prose', () => {
  it('rebuilds the yearly gap of the worked domicile example', () => {
    const facts = domicileFacts()
    expect(facts.savingLow).toBe(formatDollars(128))
    expect(facts.savingHigh).toBe(formatDollars(168))
    expect(facts.estateTax).toBe(formatDollars(41_800))
    expect(facts.threshold).toBe(formatDollars(60_000))
    expect(facts.exampleYield).toBe(formatPercent(0.0112, 2))
    expect(facts.indexYield).toBe(formatPercent(0.0115, 2))
  })

  it('starts the domicile comparator on the worked example', () => {
    const result = domicileComparison(DOMICILE_DEFAULTS)
    expect(result.usYearly).toBeCloseTo(336, 6)
    expect(result.irishYearly).toBeCloseTo(168, 6)
    expect(domicileView(DOMICILE_DEFAULTS).reading).toContain(
      formatPercent(0.0112, 2),
    )
  })

  it('turns index and fund returns into points of difference', () => {
    const facts = costFacts()
    expect(facts.spyGap).toBe(formatNumber(0.15, 2))
    expect(facts.acwiGap).toBe(formatNumber(0.53, 2))
    expect(facts.emGap).toBe(formatNumber(0.79, 2))
    expect(facts.smallOrderShare).toBe(formatPercent(0.005))
    expect(facts.isacFee).toBe(formatPercent(0.002, 2))
  })

  it('measures the closed fund discount against its new book value', () => {
    expect(closedFundFacts().discount).toBe(formatPercent(0.51, 0))
  })

  it('prints the SPIVA shares as whole percentages', () => {
    const facts = evidenceFacts()
    expect(facts.largeCap2025).toBe(formatPercent(0.79, 0))
    expect(facts.equityAverage2025).toBe(formatPercent(0.62, 0))
  })
})

describe('lesson data', () => {
  it('uses unique source and term ids', () => {
    const sources = Object.values(SOURCES).map((source) => source.id)
    const terms = Object.values(TERMS).map((term) => term.id)
    expect(new Set(sources).size).toBe(sources.length)
    expect(new Set(terms).size).toBe(terms.length)
  })
})
