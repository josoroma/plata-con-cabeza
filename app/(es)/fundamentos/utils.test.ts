import { describe, expect, it, vi } from 'vitest'

import {
  ACTIVITY_CASES,
  ACTIVITY_ROWS,
  COOPESERVIDORES,
  FGD_LIMIT,
  HOLDING_WINDOWS,
  HORIZON_ASSETS,
  KEY_POINTS,
  MONEX_LOW,
  MONEX_PEAK,
  QUIZ,
  RISK_KINDS,
  SECTIONS,
} from '@/app/(es)/fundamentos/constants'
import {
  activityCase,
  activityFeedback,
  activityProgress,
  activityStats,
  annuityFactor,
  assetRecord,
  buildActivityChoices,
  catchUpRate,
  colonesBack,
  currencyFacts,
  currencyOutcomes,
  currencyView,
  durationText,
  emergencyPath,
  emergencyPlan,
  emergencyView,
  erosionPath,
  erosionView,
  growthView,
  horizonRange,
  horizonView,
  inflationFacts,
  projectionPath,
  riskFacts,
  riskReturnRows,
  rollingReturns,
  speculationFacts,
  waitingPlan,
  waitingView,
} from '@/app/(es)/fundamentos/utils'
import { realRate, savingsPath } from '@/lib/finance/utils'
import {
  formatColones,
  formatDollars,
  formatNumber,
  formatPercent,
} from '@/lib/format/utils'

const NBSP = ' '

describe('purchasing power', () => {
  it('keeps the balance and what it buys flat when both rates are zero', () => {
    const path = erosionPath({
      amount: 500_000,
      years: 3,
      inflation: 0,
      interest: 0,
    })
    expect(path).toHaveLength(4)
    path.forEach((point) => {
      expect(point.balance).toBe(500_000)
      expect(point.buys).toBe(500_000)
    })
  })

  it('divides by the compounded price level', () => {
    const path = erosionPath({
      amount: 1_000_000,
      years: 2,
      inflation: 0.1,
      interest: 0,
    })
    expect(path[2].buys).toBeCloseTo(1_000_000 / 1.21, 6)
  })

  it('holds purchasing power when interest matches inflation', () => {
    const path = erosionPath({
      amount: 1_000_000,
      years: 10,
      inflation: 0.04,
      interest: 0.04,
    })
    expect(path[10].buys).toBeCloseTo(1_000_000, 6)
    expect(path[10].balance).toBeCloseTo(1_000_000 * 1.04 ** 10, 6)
  })

  it('reads the default case: ten years at 3% cost a quarter', () => {
    const view = erosionView({
      amount: 1_000_000,
      years: 10,
      inflation: 0.03,
      interest: 0,
    })
    expect(view.reading).toContain(formatColones(744_094))
    expect(view.reading).toContain('baja 25,6%')
    expect(view.stats.find((stat) => stat.id === 'compra')?.tone).toBe('bad')
  })

  it('says prices fall when inflation is negative', () => {
    const view = erosionView({
      amount: 1_000_000,
      years: 5,
      inflation: -0.02,
      interest: 0,
    })
    expect(view.reading).toContain('los precios bajan 2,0% al año')
    expect(view.reading).toContain('el poder de compra sube')
  })

  it('formats the figures of the inflation section', () => {
    const facts = inflationFacts()
    expect(facts.target).toBe('3%')
    expect(facts.targetLow).toBe('2%')
    expect(facts.targetHigh).toBe('4%')
    expect(facts.dic2022).toBe('7,88%')
    expect(facts.dic2023).toBe('−1,77%')
    expect(facts.lost2022).toBe('7,3%')
    expect(facts.exampleBuys).toBe(formatColones(744_094))
    expect(facts.exampleLoss).toBe('25,6%')
    expect(facts.realNow).toBe('5,1%')
    expect(facts.realAtTarget).toBe('2,6%')
    expect(facts.dollarLoss).toBe('36,5%')
  })
})

describe('emergency fund', () => {
  const input = {
    expenses: 650_000,
    months: 6,
    saved: 900_000,
    monthly: 100_000,
  }

  it('computes target, gap and months to fill', () => {
    const plan = emergencyPlan(input)
    expect(plan.target).toBe(3_900_000)
    expect(plan.gap).toBe(3_000_000)
    expect(plan.monthsToFill).toBe(30)
    expect(plan.covered).toBeCloseTo(900_000 / 650_000, 10)
  })

  it('rounds partial months up', () => {
    expect(emergencyPlan({ ...input, monthly: 70_000 }).monthsToFill).toBe(43)
  })

  it('is complete when savings reach the target', () => {
    const plan = emergencyPlan({ ...input, saved: 4_000_000 })
    expect(plan.gap).toBe(0)
    expect(plan.monthsToFill).toBe(0)
    expect(emergencyView({ ...input, saved: 4_000_000 }).reading).toContain(
      'El fondo está completo',
    )
  })

  it('has no date when nothing is set aside', () => {
    expect(emergencyPlan({ ...input, monthly: 0 }).monthsToFill).toBeNull()
  })

  it('charts the fund until it reaches the target, within limits', () => {
    const path = emergencyPath(input)
    expect(path).toHaveLength(31)
    expect(path[30].balance).toBe(3_900_000)
    expect(emergencyPath({ ...input, monthly: 1_000_000 })).toHaveLength(7)
    expect(emergencyPath({ ...input, monthly: 10_000 })).toHaveLength(61)
    emergencyPath({ ...input, monthly: 10_000 }).forEach((point) =>
      expect(point.balance).toBeLessThanOrEqual(point.target),
    )
  })

  it('writes durations in months and years', () => {
    expect(durationText(1)).toBe('1 mes')
    expect(durationText(9)).toBe('9 meses')
    expect(durationText(12)).toBe('1 año')
    expect(durationText(30)).toBe('2 años y 6 meses')
  })
})

describe('compound growth', () => {
  it('equals the contributions when the return is zero', () => {
    const path = projectionPath({
      initial: 100_000,
      monthly: 10_000,
      years: 5,
      rate: 0,
      inflation: 0,
    })
    const last = path[path.length - 1]
    expect(last.balance).toBeCloseTo(700_000, 6)
    expect(last.contributed).toBe(700_000)
    expect(last.real).toBeCloseTo(700_000, 6)
  })

  it('compounds a lump sum and deflates it', () => {
    const path = projectionPath({
      initial: 1_000,
      monthly: 0,
      years: 2,
      rate: 0.1,
      inflation: 0.1,
    })
    expect(path[2].balance).toBeCloseTo(1_210, 6)
    expect(path[2].real).toBeCloseTo(1_000, 6)
  })

  it('reads an empty plan without dividing by zero', () => {
    const view = growthView({
      initial: 0,
      monthly: 0,
      years: 10,
      rate: 0.06,
      inflation: 0.03,
    })
    expect(view.reading).toContain('no hay nada que proyectar')
  })
})

describe('the cost of waiting', () => {
  it('matches the monthly savings path', () => {
    const balance = savingsPath({
      initial: 0,
      monthly: 1,
      years: 7,
      rate: 0.05,
    })[7].balance
    expect(annuityFactor(7, 0.05)).toBeCloseTo(balance, 8)
    expect(annuityFactor(7, 0)).toBe(84)
  })

  it('finds the rate that reaches a target, or none', () => {
    const target = 50_000 * annuityFactor(20, 0.08)
    expect(catchUpRate(target, 50_000, 20)).toBeCloseTo(0.08, 6)
    expect(catchUpRate(50_000 * 240, 50_000, 20)).toBeCloseTo(0, 6)
    expect(catchUpRate(1e15, 1, 1)).toBeNull()
  })

  it('backs the quiz: ten years late ends with less than half', () => {
    const plan = waitingPlan({
      monthly: 50_000,
      years: 30,
      delay: 10,
      rate: 0.06,
    })
    expect(plan.earlyContributed).toBe(18_000_000)
    expect(plan.lateContributed).toBe(12_000_000)
    expect(plan.late / plan.early).toBeLessThan(0.5)
    expect(plan.early / plan.late).toBeGreaterThan(2)
    expect(plan.catchUpMonthly * annuityFactor(20, 0.06)).toBeCloseTo(
      plan.early,
      4,
    )
    expect(plan.data[9].late).toBe(0)
    expect(plan.data[30].late).toBeCloseTo(plan.late, 6)
  })

  it('keeps at least one year for the late saver', () => {
    const plan = waitingPlan({
      monthly: 50_000,
      years: 5,
      delay: 20,
      rate: 0.06,
    })
    expect(plan.wait).toBe(4)
    expect(
      waitingView({ monthly: 50_000, years: 5, delay: 20, rate: 0.06 }).reading,
    ).toContain('la espera se ajustó a 4 años')
  })
})

describe('colones or dollars', () => {
  it('converts in and out at two rates', () => {
    expect(colonesBack(1_000_000, 500, 500)).toBeCloseTo(1_000_000, 8)
    expect(colonesBack(1_000_000, 600, 480)).toBeCloseTo(800_000, 8)
    expect(colonesBack(1_000_000, MONEX_PEAK.rate, MONEX_LOW.rate)).toBeCloseTo(
      635_039.32,
      1,
    )
  })

  it('breaks even when the exit rate equals the entry rate', () => {
    const [peak] = currencyOutcomes({
      amount: 1_000_000,
      exitRate: MONEX_PEAK.rate,
    })
    expect(peak.share).toBeCloseTo(0, 10)
    expect(peak.change).toBeCloseTo(0, 6)
  })

  it('reads losses, gains and mixed results', () => {
    expect(
      currencyView({ amount: 1_000_000, exitRate: 442 }).reading,
    ).toContain('valen menos colones')
    expect(
      currencyView({ amount: 1_000_000, exitRate: 700 }).reading,
    ).toContain('ganan en colones')
    expect(
      currencyView({ amount: 1_000_000, exitRate: 550 }).reading,
    ).toContain('gana quien compró más barato')
  })

  it('formats the figures of the currency section', () => {
    const facts = currencyFacts()
    expect(facts.exampleDollars).toBe(formatDollars(1_435.21, 2))
    expect(facts.exampleBack).toBe(formatColones(635_039))
    expect(facts.exampleLoss).toBe('36,5%')
    expect(facts.fall2022).toBe('7,01%')
    expect(facts.spread).toBe('₡12,50')
    expect(facts.spreadShare).toBe('2,8%')
  })
})

describe('risk and horizon', () => {
  it('reproduces the bundled S&P 500 record', () => {
    const record = assetRecord('sp500')
    expect(record.nominal).toBeCloseTo(0.108, 3)
    expect(record.volatility).toBeCloseTo(0.1732, 3)
    expect(record.worst).toBeCloseTo(-0.37, 10)
    expect(record.worstYear).toBe(2008)
    expect(record.losingYears).toBe(7)
  })

  it('backs the prose: bills never lost, emerging markets were rougher and earned less', () => {
    expect(assetRecord('tbill').losingYears).toBe(0)
    expect(assetRecord('em').volatility).toBeGreaterThan(
      assetRecord('sp500').volatility,
    )
    expect(assetRecord('em').nominal).toBeLessThan(assetRecord('sp500').nominal)
    expect(riskFacts().coopUnrecovered).toBe(`₡158${NBSP}130 millones`)
  })

  it('builds one table row per asset with every column', () => {
    const rows = riskReturnRows()
    expect(rows).toHaveLength(5)
    rows.forEach((row) =>
      expect(Object.keys(row.cells)).toEqual([
        'nominal',
        'real',
        'volatility',
        'worst',
        'losing',
      ]),
    )
  })

  it('annualises every run of years', () => {
    expect(rollingReturns([10, 10, -50], 2)).toEqual([
      expect.closeTo(0.1, 10),
      expect.closeTo(Math.sqrt(1.1 * 0.5) - 1, 10),
    ])
    expect(rollingReturns([10], 2)).toEqual([])
  })

  it('finds the worst holding periods of the S&P 500', () => {
    const year = horizonRange('sp500', 1)
    expect(year.periods).toBe(36)
    expect(year.worstStart).toBe(2008)
    expect(year.losing).toBe(7)
    const twenty = horizonRange('sp500', 20)
    expect(twenty.periods).toBe(17)
    expect(twenty.worstStart).toBe(1999)
    expect(twenty.worst).toBeCloseTo(0.0562, 3)
    expect(twenty.losing).toBe(0)
  })

  it('backs the prose: longer periods raised the worst case and narrowed the range', () => {
    HORIZON_ASSETS.forEach(({ value }) => {
      const ranges = HOLDING_WINDOWS.map((window) =>
        horizonRange(value, window),
      )
      ranges.slice(1).forEach((range, index) => {
        expect(range.worst).toBeGreaterThan(ranges[index].worst)
        expect(range.best - range.worst).toBeLessThan(
          ranges[index].best - ranges[index].worst,
        )
      })
    })
  })

  it('describes the chart for each asset', () => {
    const view = horizonView('usAgg')
    expect(view.data).toHaveLength(HOLDING_WINDOWS.length)
    expect(view.stats).toHaveLength(HOLDING_WINDOWS.length)
    expect(view.reading).toContain('Bonos de EE. UU.')
    expect(view.label).toContain('1, 5, 10 y 20 años')
    expect(view.period).toBe('1990 a 2025')
  })
})

describe('investing, trading or a bet', () => {
  it('cycles through the cases', () => {
    expect(activityCase(1)).toBe(ACTIVITY_CASES[0])
    expect(activityCase(ACTIVITY_CASES.length + 1)).toBe(ACTIVITY_CASES[0])
    expect(activityProgress(ACTIVITY_CASES.length + 2)).toBe(
      `Caso 2 de ${ACTIVITY_CASES.length}`,
    )
  })

  it('marks the right and the wrong choice once answered', () => {
    const current = ACTIVITY_CASES[1]
    const onPick = vi.fn()
    const idle = buildActivityChoices(current, null, onPick)
    expect(idle.every((choice) => choice.state === 'idle')).toBe(true)
    expect(idle.every((choice) => !choice.isDisabled)).toBe(true)
    idle[0].onSelect()
    expect(onPick).toHaveBeenCalledWith('inversion')

    const answered = buildActivityChoices(current, 'inversion', onPick)
    expect(answered.find((choice) => choice.id === 'inversion')?.state).toBe(
      'wrong',
    )
    expect(answered.find((choice) => choice.id === current.answer)?.state).toBe(
      'correct',
    )
    expect(answered.every((choice) => choice.isDisabled)).toBe(true)
  })

  it('explains every answer', () => {
    const current = ACTIVITY_CASES[1]
    expect(activityFeedback(current, null)).toBe('')
    expect(activityFeedback(current, current.answer)).toMatch(/^Correcto\. /)
    expect(activityFeedback(current, 'trading')).toMatch(/^Es una apuesta\. /)
  })

  it('counts hits and streaks', () => {
    expect(activityStats(3, 4, 3)[0].value).toBe('3 de 4')
    expect(activityStats(3, 4, 3)[1].tone).toBe('good')
    expect(activityStats(1, 4, 0)[1].tone).toBe('default')
  })

  it('formats the figures of the speculation section', () => {
    const facts = speculationFacts()
    expect(facts.brazil).toBe('97%')
    expect(facts.india).toBe('87,7%')
    expect(facts.gap).toBe('1,2')
    expect(facts.funds).toBe(formatNumber(23_000))
  })
})

describe('lesson content', () => {
  it('ends with the review and has five points and five questions', () => {
    expect(SECTIONS[SECTIONS.length - 1].id).toBe('repaso')
    expect(SECTIONS.length).toBeGreaterThanOrEqual(6)
    expect(SECTIONS.length).toBeLessThanOrEqual(8)
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    QUIZ.forEach((question) => {
      expect(question.options).toHaveLength(4)
      expect(question.options.map((option) => option.id)).toContain(
        question.answer,
      )
    })
  })

  it('keeps the hand-typed quiz figures in step with the data', () => {
    const text = QUIZ.map(
      (question) =>
        `${question.prompt} ${question.explanation} ${question.options.map((option) => option.text).join(' ')}`,
    ).join(' ')
    expect(text).toContain(formatPercent(realRate(0.02, 0.05)))
    expect(text).toContain(formatColones(100_000))
    expect(text).toContain(formatColones(FGD_LIMIT))
    expect(text).toContain(formatPercent(1 - MONEX_LOW.rate / MONEX_PEAK.rate))
    expect(text).toContain(formatPercent(COOPESERVIDORES.excessRecovered, 2))
  })

  it('uses a no-break space in every hand-typed thousand', () => {
    const copy = [
      ...KEY_POINTS,
      ...QUIZ.flatMap((question) => [
        question.prompt,
        question.explanation,
        ...question.options.map((option) => option.text),
      ]),
      ...ACTIVITY_CASES.flatMap((item) => [item.text, item.why]),
      ...[...RISK_KINDS, ...ACTIVITY_ROWS].flatMap((row) =>
        Object.values(row.cells),
      ),
    ]
    copy.forEach((text) => expect(text).not.toMatch(/\d \d{3}/))
  })
})
