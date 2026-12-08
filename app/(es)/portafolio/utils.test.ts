import { describe, expect, it } from 'vitest'

import {
  COST_LEVELS,
  CURRENCY_FIELDS,
  DIAL_STEPS,
  ENTRY_AMOUNT,
  ENTRY_TAIL,
  EXCHANGE_FACTS,
  FIRST_YEAR,
  INITIAL_PRESET,
  LAST_YEAR,
  LENS_YEARS,
  MIRROR_QUESTIONS,
  MIRROR_TEXTS,
  MIX_PRESETS,
  PERIODS,
} from '@/app/(es)/portafolio/constants'
import type { MirrorAnswers, Weights } from '@/app/(es)/portafolio/types'
import {
  allocationFacts,
  assetCorrelation,
  balanceFacts,
  behaviourFacts,
  buildCurrencyLens,
  buildDial,
  buildDrift,
  buildEntry,
  buildMirrorQuestions,
  buildMix,
  colonReturn,
  contributionFacts,
  correlation,
  correlationBars,
  correlationView,
  costRows,
  dialWeights,
  diversificationFacts,
  driftRun,
  entryFields,
  entryRecord,
  entryRun,
  goalsFacts,
  lastStart,
  mirrorLevel,
  mirrorScore,
  mixReturns,
  mixStats,
  percentText,
  presetChips,
  readMirror,
  rebalanceFacts,
  regainYear,
  roundToTotal,
  rowsBetween,
  sameWeights,
  setWeight,
  statsOfMix,
  totalReturn,
  totalWeight,
  weightFields,
  withDisplays,
} from '@/app/(es)/portafolio/utils'
import { CHART_COLORS } from '@/lib/charts/constants'
import { ASSETS } from '@/lib/data/constants'
import { seeded } from '@/lib/sim/random'

const YEARS = LAST_YEAR - FIRST_YEAR + 1

const answersWith = (pick: (index: number) => number): MirrorAnswers =>
  Object.fromEntries(
    MIRROR_QUESTIONS.map((question, index) => [
      question.id,
      question.options[pick(index)].id,
    ]),
  )

describe('mixReturns', () => {
  it('weights each year by hand', () => {
    const [crash] = mixReturns(
      { sp500: 60, usAgg: 40 },
      rowsBetween(2008, 2008),
    )
    // 0.6 × −37.00 + 0.4 × 5.24
    expect(crash).toBeCloseTo(-20.104, 6)
  })

  it('returns zero for an empty mix and one value per year', () => {
    const returns = mixReturns({})
    expect(returns).toHaveLength(YEARS)
    expect(returns.every((value) => value === 0)).toBe(true)
  })
})

describe('mixStats', () => {
  it('reproduces the S&P 500 record for 1990 to 2025', () => {
    const stats = statsOfMix({ sp500: 100 })
    expect(stats.years).toBe(36)
    expect(stats.annualised * 100).toBeCloseTo(10.8, 1)
    expect(stats.real * 100).toBeCloseTo(7.93, 1)
    expect(stats.volatility * 100).toBeCloseTo(17.32, 1)
    expect(stats.growth).toBeCloseTo(40.11, 1)
    expect(stats.best).toEqual({ year: 1995, value: 37.58 })
    expect(stats.worst).toEqual({ year: 2008, value: -37 })
    expect(stats.negativeYears).toBe(7)
    expect(stats.fall.depth * 100).toBeCloseTo(-37.6, 1)
    expect(stats.fall.from).toBe(2000)
    expect(stats.fall.to).toBe(2002)
  })

  it('reproduces the US bond record, including the fall of 2021 and 2022', () => {
    const stats = statsOfMix({ usAgg: 100 })
    expect(stats.annualised * 100).toBeCloseTo(5.02, 1)
    expect(stats.real * 100).toBeCloseTo(2.3, 1)
    expect(stats.volatility * 100).toBeCloseTo(5.58, 1)
    expect(stats.growth).toBeCloseTo(5.84, 1)
    expect(stats.worst).toEqual({ year: 2022, value: -13.01 })
    expect(stats.negativeYears).toBe(5)
    expect(stats.fall.depth * 100).toBeCloseTo(-14.3, 1)
    expect(stats.fall.from).toBe(2021)
    expect(stats.fall.to).toBe(2022)
  })

  it('reports no fall for an asset that never lost a year', () => {
    const stats = statsOfMix({ tbill: 100 })
    expect(stats.negativeYears).toBe(0)
    expect(stats.fall).toEqual({ depth: 0, from: null, to: null })
    expect(stats.real * 100).toBeCloseTo(0.11, 1)
  })

  it('counts the losing years of the other equity indices', () => {
    expect(statsOfMix({ world: 100 }).negativeYears).toBe(10)
    expect(statsOfMix({ eafe: 100 }).negativeYears).toBe(11)
    expect(statsOfMix({ em: 100 }).negativeYears).toBe(16)
    expect(statsOfMix({ nasdaq100: 100 }).fall.depth * 100).toBeCloseTo(
      -73.4,
      0,
    )
  })

  it('measures a shorter period against its own inflation', () => {
    const rows = rowsBetween(2000)
    const stats = statsOfMix({ sp500: 100 }, rows)
    expect(rows).toHaveLength(26)
    expect(stats.annualised * 100).toBeCloseTo(8.07, 1)
    expect(stats.real * 100).toBeCloseTo(5.38, 1)
  })

  it('handles a single year', () => {
    const rows = rowsBetween(2022, 2022)
    const stats = mixStats([-18.11], rows)
    expect(stats.annualised).toBeCloseTo(-0.1811, 10)
    expect(stats.volatility).toBe(0)
    expect(stats.fall.depth).toBeCloseTo(-0.1811, 10)
    expect(stats.fall.from).toBe(2022)
    expect(stats.fall.to).toBe(2022)
  })
})

describe('correlation', () => {
  it('is 1 for runs that move together and −1 for opposite ones', () => {
    expect(correlation([1, 2, 3], [10, 20, 30])).toBeCloseTo(1, 10)
    expect(correlation([1, 2, 3], [3, 2, 1])).toBeCloseTo(-1, 10)
  })

  it('matches a case worked by hand', () => {
    expect(correlation([1, 2, 3], [1, 3, 2])).toBeCloseTo(0.5, 10)
  })

  it('is 0 when a run is flat or too short', () => {
    expect(correlation([1, 2, 3], [5, 5, 5])).toBe(0)
    expect(correlation([1], [2])).toBe(0)
  })

  it('ranks the bundled assets against the S&P 500', () => {
    const bars = correlationBars()
    expect(bars.map((bar) => bar.activo)).toEqual([
      'Nasdaq-100',
      'World',
      'EAFE',
      'Emergentes',
      'Bonos',
      'Letras',
    ])
    expect(assetCorrelation('sp500', 'world')).toBeCloseTo(0.93, 2)
    expect(assetCorrelation('sp500', 'usAgg')).toBeCloseTo(0.2, 2)
    expect(assetCorrelation('sp500', 'sp500')).toBeCloseTo(1, 10)
  })
})

describe('weights that always add up to 100', () => {
  it('rounds with the largest remainders first', () => {
    expect(roundToTotal([33.33, 33.33, 33.34], 100)).toEqual([33, 33, 34])
    expect(roundToTotal([6.67, 6.67, 6.66], 20)).toEqual([7, 7, 6])
    expect(roundToTotal([0, 0], 0)).toEqual([0, 0])
  })

  it('ships presets that total 100', () => {
    MIX_PRESETS.forEach((preset) =>
      expect(totalWeight(preset.weights)).toBe(100),
    )
  })

  it('scales the other assets in proportion', () => {
    const mix = MIX_PRESETS.find((preset) => preset.id === 'mundo-bonos')
    const next = setWeight(mix?.weights ?? INITIAL_PRESET.weights, 'world', 80)
    expect(next.world).toBe(80)
    expect(next.usAgg).toBe(20)
    expect(totalWeight(next)).toBe(100)
  })

  it('splits the freed share evenly when nothing else is held', () => {
    const alone = setWeight(INITIAL_PRESET.weights, 'sp500', 100)
    expect(alone.sp500).toBe(100)
    expect(totalWeight(alone)).toBe(100)
    const opened = setWeight(alone, 'sp500', 40)
    expect(opened).toEqual({
      sp500: 40,
      nasdaq100: 10,
      world: 10,
      eafe: 10,
      em: 10,
      usAgg: 10,
      tbill: 10,
    })
  })

  it('clamps values outside the slider', () => {
    expect(setWeight(INITIAL_PRESET.weights, 'em', 150).em).toBe(100)
    expect(setWeight(INITIAL_PRESET.weights, 'em', -5).em).toBe(0)
    expect(totalWeight(setWeight(INITIAL_PRESET.weights, 'em', -5))).toBe(100)
  })

  it('keeps whole, non-negative weights through a long run of moves', () => {
    const random = seeded(7)
    let weights: Weights = INITIAL_PRESET.weights
    for (let move = 0; move < 500; move += 1) {
      const asset = ASSETS[Math.floor(random() * ASSETS.length)].key
      weights = setWeight(weights, asset, Math.floor(random() * 101))
      expect(totalWeight(weights)).toBe(100)
      expect(
        Object.values(weights).every(
          (value) => Number.isInteger(value) && value >= 0,
        ),
      ).toBe(true)
    }
  })

  it('marks the preset that matches the weights', () => {
    const picked: Weights[] = []
    const chips = presetChips(INITIAL_PRESET.weights, (weights) =>
      picked.push(weights),
    )
    expect(
      chips.filter((chip) => chip.isActive).map((chip) => chip.id),
    ).toEqual([INITIAL_PRESET.id])
    chips[1].onSelect()
    expect(sameWeights(picked[0], MIX_PRESETS[1].weights)).toBe(true)
    expect(
      presetChips(
        setWeight(INITIAL_PRESET.weights, 'em', 11),
        () => undefined,
      ).some((chip) => chip.isActive),
    ).toBe(false)
  })

  it('builds one bound slider per asset', () => {
    const moves: [string, number][] = []
    const fields = weightFields(INITIAL_PRESET.weights, (key, value) =>
      moves.push([key, value]),
    )
    expect(fields).toHaveLength(ASSETS.length)
    expect(fields[0].display).toBe('35%')
    fields[0].onChange([42])
    fields[1].onChange(7)
    expect(moves).toEqual([
      ['sp500', 42],
      ['nasdaq100', 7],
    ])
  })
})

describe('buildMix', () => {
  it('draws only the assets held, as fractions of the whole', () => {
    const view = buildMix(INITIAL_PRESET.weights)
    expect(view.slices.map((slice) => slice.id)).toEqual([
      'sp500',
      'eafe',
      'em',
      'usAgg',
      'tbill',
    ])
    expect(
      view.slices.reduce((sum, slice) => sum + slice.value, 0),
    ).toBeCloseTo(1, 10)
  })

  it('follows one dollar from the close of 1989 to the close of 2025', () => {
    const view = buildMix(setWeight(INITIAL_PRESET.weights, 'sp500', 100))
    expect(view.growth).toHaveLength(YEARS + 1)
    expect(view.growth[0]).toEqual({ year: 1989, mezcla: 1, inflacion: 1 })
    expect(Number(view.growth[YEARS].mezcla)).toBeCloseTo(40.11, 1)
    expect(Number(view.growth[YEARS].inflacion)).toBeCloseTo(2.57, 1)
    expect(view.stats).toHaveLength(6)
    expect(view.reading).toContain('Es el S&P 500 solo')
  })

  it('compares any other mix with the S&P 500 alone', () => {
    const view = buildMix(INITIAL_PRESET.weights)
    expect(view.reading).toContain('2,8 puntos menos al año')
    expect(view.reading).toContain('11,8 puntos menos hondo')
  })
})

describe('buildDial', () => {
  it('shows every step and highlights the chosen one', () => {
    const dial = buildDial(60, 'sp500')
    expect(dial.returns).toHaveLength(DIAL_STEPS.length)
    expect(
      dial.returns.filter((bar) => bar.fill === CHART_COLORS.bull),
    ).toEqual([expect.objectContaining({ mezcla: '60%' })])
    expect(dial.falls.filter((bar) => bar.fill === CHART_COLORS.bear)).toEqual([
      expect.objectContaining({ mezcla: '60%' }),
    ])
    expect(Number(dial.returns[6].rendimiento) * 100).toBeCloseTo(8.85, 1)
    expect(Number(dial.falls[6].peor)).toBeCloseTo(-0.20104, 6)
  })

  it('runs from bonds alone to shares alone', () => {
    const dial = buildDial(0, 'world')
    expect(Number(dial.returns[0].rendimiento) * 100).toBeCloseTo(5.02, 1)
    expect(Number(dial.returns[10].rendimiento) * 100).toBeCloseTo(8.28, 1)
    expect(Number(dial.falls[0].peor)).toBeCloseTo(-0.1301, 6)
    expect(Number(dial.falls[10].peor)).toBeCloseTo(-0.4033, 6)
    expect(dial.reading).toContain('solo bonos de Estados Unidos')
    expect(buildDial(100, 'world').reading).toContain('solo el MSCI World')
  })

  it('finds the worst year in 2022 for bond-heavy mixes and in 2008 above half', () => {
    expect(statsOfMix(dialWeights(40, 'sp500')).worst.year).toBe(2022)
    expect(statsOfMix(dialWeights(60, 'sp500')).worst.year).toBe(2008)
  })

  // The second key point rests on this: more shares, more return, deeper worst year.
  it('raises the return and deepens the worst year at every step', () => {
    for (const equity of ['sp500', 'world'] as const) {
      const ladder = DIAL_STEPS.map((step) =>
        statsOfMix(dialWeights(step, equity)),
      )
      ladder.slice(1).forEach((stats, index) => {
        expect(stats.annualised).toBeGreaterThan(ladder[index].annualised)
        expect(stats.worst.value).toBeLessThan(ladder[index].worst.value)
      })
    }
  })
})

describe('colonReturn', () => {
  it('multiplies the two moves', () => {
    expect(
      colonReturn({ dollarReturn: 0.2, buyRate: 600, sellRate: 480 }),
    ).toBeCloseTo(-0.04, 10)
  })

  it('equals the dollar return when the rate does not move', () => {
    expect(
      colonReturn({ dollarReturn: -0.1, buyRate: 500, sellRate: 500 }),
    ).toBeCloseTo(-0.1, 10)
    expect(colonReturn({ dollarReturn: 0.5, buyRate: 0, sellRate: 500 })).toBe(
      0,
    )
  })

  it('replays the S&P 500 of 2023 to 2025 at the MONEX rates', () => {
    const colones = colonReturn({
      dollarReturn: 0.8612,
      buyRate: EXCHANGE_FACTS.end2022,
      sellRate: EXCHANGE_FACTS.start2026,
    })
    expect(colones).toBeCloseTo(0.549, 2)
  })

  it('says when the exchange rate flipped the result', () => {
    const lens = buildCurrencyLens({
      dollarReturn: 0.2,
      buyRate: 600,
      sellRate: 480,
    })
    expect(lens.stats.map((stat) => stat.value)).toEqual([
      '+20,0%',
      '−20,0%',
      '−4,0%',
      '₡960\u00a0000',
    ])
    expect(lens.reading).toContain('le dio vuelta al resultado')
    expect(
      buildCurrencyLens({ dollarReturn: -0.1, buyRate: 500, sellRate: 500 })
        .reading,
    ).toContain('no se movió')
  })

  it('starts the sliders on the real case, rounded to their steps', () => {
    const initial = Object.fromEntries(
      CURRENCY_FIELDS.map((field) => [field.id, field.initial]),
    )
    const recent = totalReturn('sp500', LENS_YEARS.from, LENS_YEARS.to)
    expect(initial.dollarReturn).toBeCloseTo(recent, 2)
    expect(initial.buyRate).toBe(Math.round(EXCHANGE_FACTS.end2022))
    expect(initial.sellRate).toBe(Math.round(EXCHANGE_FACTS.start2026))
    expect(
      buildCurrencyLens({ dollarReturn: 0.86, buyRate: 597, sellRate: 497 })
        .caseNote,
    ).toContain('₡597,34')
  })
})

describe('driftRun', () => {
  it('matches two years worked by hand', () => {
    const run = driftRun({ target: 60, equity: 'sp500', start: 2024 })
    // 2024: 0.6 × 1.2502 + 0.4 × 1.0125 = 1.15512, shares 0.75012 of it.
    expect(Number(run.weights[1].sinTocar)).toBeCloseTo(0.75012 / 1.15512, 6)
    // 2025: 0.75012 × 1.1788 + 0.405 × 1.073 = 1.318806.
    expect(Number(run.balances[2].sinTocar)).toBeCloseTo(13188.06, 1)
    // Rebalanced: 1.15512 × (1 + 0.6 × 0.1788 + 0.4 × 0.073).
    expect(Number(run.balances[2].rebalanceado)).toBeCloseTo(13127.71, 1)
    expect(run.weights[0]).toEqual({ year: 2023, sinTocar: 0.6, objetivo: 0.6 })
  })

  it('lets the shares take over a mix nobody touched since 1990', () => {
    const run = driftRun({ target: 60, equity: 'sp500', start: 1990 })
    expect(run.finalWeight).toBeCloseTo(0.91, 2)
    // 0.6 × 40.11 + 0.4 × 5.84
    expect(run.untouched.growth).toBeCloseTo(26.4, 1)
    expect(run.rebalanced.growth).toBeCloseTo(21.2, 1)
    expect(run.untouched.worst.value).toBeLessThan(run.rebalanced.worst.value)
  })

  it('makes no difference when the mix holds a single asset', () => {
    const bonds = driftRun({ target: 0, equity: 'world', start: 2000 })
    expect(bonds.finalWeight).toBe(0)
    expect(bonds.untouched.growth).toBeCloseTo(bonds.rebalanced.growth, 10)
    const shares = driftRun({ target: 100, equity: 'world', start: 2000 })
    expect(shares.finalWeight).toBe(1)
    expect(shares.untouched.growth).toBeCloseTo(shares.rebalanced.growth, 10)
  })

  it('drifts toward whatever rose more, in both directions', () => {
    const run = driftRun({ target: 60, equity: 'sp500', start: 2000 })
    expect(run.lowWeight).toEqual({ year: 2008, value: expect.any(Number) })
    expect(run.lowWeight.value).toBeCloseTo(0.38, 2)
    expect(run.finalWeight).toBeCloseTo(0.8, 2)
    expect(run.untouched.worst.year).toBe(2022)
    expect(run.rebalanced.worst.year).toBe(2008)
  })

  it('describes both outcomes', () => {
    const view = buildDrift({ target: 60, equity: 'sp500', start: 1990 })
    expect(view.stats).toHaveLength(6)
    expect(view.weights).toHaveLength(YEARS + 1)
    expect(view.reading).toContain(
      'arrancó en 1990 con 60% en acciones cerró 2025 con 91%',
    )
    expect(
      buildDrift({ target: 60, equity: 'sp500', start: 1900 }).reading,
    ).toContain('arrancó en 1990')
  })
})

describe('entryRun', () => {
  it('matches a two-part entry worked by hand', () => {
    const run = entryRun({ asset: 'sp500', start: 2000, parts: 2 })
    // All at once: 10 000 × 0.909 × 0.8811.
    expect(run.lump).toBeCloseTo(8009.2, 1)
    // Half in 2000 (4 545) and the rest, with its 6% of interest, in 2001.
    expect(run.split).toBeCloseTo((4545 + 5300) * 0.8811, 1)
    expect(run.edge).toBeCloseTo(8009.2 / 8674.43 - 1, 4)
    expect(run.decisionYear).toBe(2001)
  })

  it('is the same thing when there is a single part', () => {
    const run = entryRun({ asset: 'world', start: 2005, parts: 1 })
    expect(run.split).toBeCloseTo(run.lump, 8)
    expect(run.edge).toBeCloseTo(0, 10)
  })

  it('starts both ways with the same amount and keeps the gap afterwards', () => {
    const run = entryRun({ asset: 'sp500', start: 2010, parts: 3 })
    expect(run.path).toHaveLength(1 + 3 + ENTRY_TAIL)
    expect(run.path[0]).toEqual({
      year: 2009,
      unico: ENTRY_AMOUNT,
      partes: ENTRY_AMOUNT,
    })
    const final = run.path[run.path.length - 1]
    expect(Number(final.unico) / Number(final.partes) - 1).toBeCloseTo(
      run.edge,
      10,
    )
  })

  it('moves a late start back so every part fits', () => {
    expect(lastStart(3)).toBe(2023)
    const run = entryRun({ asset: 'sp500', start: 2025, parts: 3 })
    expect(run.decisionYear).toBe(2025)
    expect(run.path).toHaveLength(4)
  })
})

describe('entryRecord', () => {
  it('counts every start year the table allows', () => {
    const record = entryRecord('sp500', 3)
    expect(record.starts).toBe(34)
    expect(record.bars).toHaveLength(34)
    expect(record.lumpWins).toBe(
      record.bars.filter((bar) => Number(bar.ventaja) > 0).length,
    )
    expect(record.lumpWins).toBe(27)
    expect(record.worstEdge.year).toBe(2008)
  })

  it('shows the instalments ahead around 1990, 2000, 2007 and 2022', () => {
    const losing = entryRecord('sp500', 3)
      .bars.filter((bar) => Number(bar.ventaja) < 0)
      .map((bar) => bar.inicio)
    expect(losing).toEqual([1990, 2000, 2001, 2002, 2007, 2008, 2022])
  })

  it('reports the tally in the view', () => {
    const view = buildEntry({ asset: 'sp500', start: 2010, parts: 3 })
    expect(view.stats.map((stat) => stat.id)).toEqual([
      'unico',
      'partes',
      'diferencia',
      'marcador',
    ])
    expect(view.stats[3].value).toBe('27 de 34')
    expect(view.reading).toContain('enero de 2010')
    expect(view.evidence).toContain('67% de 590')
    expect(
      buildEntry({ asset: 'sp500', start: 2000, parts: 3 }).stats[2].label,
    ).toBe('Ventaja de entrar por partes')
  })

  it('opens on 2007, a start where the instalments came out ahead', () => {
    const view = buildEntry({ asset: 'sp500', start: 2007, parts: 3 })
    expect(view.stats.map((stat) => stat.value)).toEqual([
      '$8 404',
      '$10 042',
      '$1 638',
      '27 de 34',
    ])
    expect(view.reading).toContain('rindió menos que las letras del Tesoro')
  })
})

describe('risk mirror', () => {
  it('waits for every answer', () => {
    const reading = readMirror({ plazo: 'largo' })
    expect(reading.isComplete).toBe(false)
    expect(reading.hasAnswers).toBe(true)
    expect(reading.text).toBe(MIRROR_TEXTS.pending)
    expect(reading.stats.map((stat) => stat.value)).toEqual([
      '1 de 3',
      '0 de 3',
    ])
    expect(readMirror({}).hasAnswers).toBe(false)
  })

  it('scores each dimension from its own questions', () => {
    const answers = answersWith(() => 2)
    expect(mirrorScore(answers, 'capacidad')).toBe(6)
    expect(mirrorScore(answers, 'tolerancia')).toBe(6)
    expect(mirrorLevel(2)).toBe('baja')
    expect(mirrorLevel(3)).toBe('media')
    expect(mirrorLevel(5)).toBe('alta')
  })

  it('lets the lower measure rule', () => {
    const brave = readMirror(answersWith((index) => (index < 3 ? 0 : 2)))
    expect(brave.text).toBe(MIRROR_TEXTS.capacityShort)
    expect(brave.stats.map((stat) => stat.value)).toEqual([
      'Baja',
      'Alta',
      'Baja',
    ])
    const wary = readMirror(answersWith((index) => (index < 3 ? 2 : 0)))
    expect(wary.text).toBe(MIRROR_TEXTS.willingnessShort)
    expect(readMirror(answersWith(() => 2)).text).toBe(MIRROR_TEXTS.bothHigh)
    expect(readMirror(answersWith(() => 0)).text).toBe(MIRROR_TEXTS.bothLow)
  })

  it('flags a tolerance that was never tested', () => {
    const reading = readMirror(answersWith(() => 1))
    expect(reading.text).toBe(
      `${MIRROR_TEXTS.bothMedium}${MIRROR_TEXTS.untested}`,
    )
  })

  it('never words the result as advice', () => {
    Object.values(MIRROR_TEXTS).forEach((text) =>
      expect(text).not.toMatch(/le conviene|debería|recomendamos|compre/i),
    )
  })

  it('binds each option to its question', () => {
    const picks: string[] = []
    const questions = buildMirrorQuestions(
      { plazo: 'medio' },
      (question, option) => picks.push(`${question}:${option}`),
    )
    expect(questions).toHaveLength(MIRROR_QUESTIONS.length)
    expect(questions[0].options.map((option) => option.isActive)).toEqual([
      false,
      true,
      false,
    ])
    questions[3].options[2].onSelect()
    expect(picks).toEqual(['caida:sigue'])
  })
})

describe('costRows', () => {
  it('takes about a quarter of the balance at 1% a year over 30 years', () => {
    const rows = costRows()
    expect(rows).toHaveLength(COST_LEVELS.length)
    // 1 − 0.99^30
    expect(rows[2].cells.merma).toBe('26% menos')
    expect(rows[2].cells.saldo).toBe('US$56 308')
    expect(rows.map((row) => row.label)).toEqual([
      '0,1% al año',
      '0,5% al año',
      '1% al año',
      '2% al año',
    ])
  })
})

describe('figures the sections quote', () => {
  it('sums up the record for the allocation section', () => {
    expect(goalsFacts()).toEqual({ crisisFall: '50,8%', crisisMonths: '53' })
    const facts = allocationFacts()
    expect(facts.sharesReturn).toBe('10,8%')
    expect(facts.sharesReal).toBe('7,9%')
    expect(facts.sharesWorst).toBe('−37,0%')
    expect(facts.sharesWorstYear).toBe('2008')
    expect(facts.bondsReturn).toBe('5,0%')
    expect(facts.bondsWorstYear).toBe('2022')
    expect(facts.billsReal).toBe('0,1%')
    expect(facts.mixReturn).toBe('8,9%')
    expect(facts.mixWorst).toBe('−20,1%')
    expect(facts.emergingAverage).toBe('12,2%')
    expect(facts.emergingReturn).toBe('8,1%')
    expect(facts.sharesLostDecade).toBe('−9,1%')
    expect(facts.longShares).toBe('US$124 854')
  })

  it('backs the claims of the diversification section', () => {
    const facts = diversificationFacts()
    expect(facts.correlationWorld).toBe('0,93')
    expect(facts.correlationBonds).toBe('0,20')
    expect(facts.sharesBothFell).toBe('−18,1%')
    expect(facts.bondsBothFell).toBe('−13,0%')
    expect(facts.nasdaqBoom).toBe('32,4%')
    expect(facts.nasdaqBust).toBe('73,4%')
    expect(facts.nasdaqRegained).toBe('al cierre de 2014')
    // The callout says no other index in the table rose as fast in the 1990s.
    const boom = rowsBetween(PERIODS.boom.from, PERIODS.boom.to)
    const fastest = ASSETS.map((asset) => ({
      key: asset.key,
      rate: statsOfMix({ [asset.key]: 100 }, boom).annualised,
    })).sort((a, b) => b.rate - a.rate)[0]
    expect(fastest.key).toBe('nasdaq100')
    expect(regainYear('tbill', 2000)).toBe(2001)
    expect(correlationView().label).toContain('World 0,93')
  })

  it('formats the local figures with their dates', () => {
    const facts = balanceFacts()
    expect(facts.ropContribution).toBe('4,25%')
    expect(facts.ropAsOf).toBe('31 de enero de 2026')
    expect(facts.ratePeak).toBe('₡696,76')
    expect(facts.ratePeakDate).toBe('21 de junio de 2022')
    expect(facts.rateRecent).toBe('₡442,88')
    expect(facts.rateFallFromPeak).toBe('36,4%')
    expect(facts.sharesRecent).toBe('86%')
    expect(facts.sharesRecentInColones).toBe('55%')
    expect(facts.reviewed).toBe('6 de diciembre de 2026')
  })

  it('tallies the entry, rebalancing and behaviour figures', () => {
    const entry = contributionFacts()
    expect([entry.exampleWins, entry.exampleStarts]).toEqual(['27', '34'])
    expect(entry.emergingWins).toBe('18')
    expect(entry.lumpWins).toBe('67%')
    const drift = rebalanceFacts()
    expect(drift.firstWeight).toBe('91%')
    expect(drift.firstUntouched).toBe('US$264 021')
    expect(drift.firstRebalanced).toBe('US$211 959')
    expect(drift.laterLowWeight).toBe('38%')
    expect(drift.laterUntouchedWorst).toBe('−16,7% en 2022')
    expect(drift.laterRebalancedWorst).toBe('−20,1% en 2008')
    expect(behaviourFacts().gapPoints).toBe('1,2')
  })
})

describe('slider text', () => {
  it('prints whole percentages for the sliders that hold them', () => {
    const fields = withDisplays(
      [
        { id: 'target', value: 60, max: 90, display: '60' },
        { id: 'start', value: 1990, max: 2016, display: '1990' },
      ],
      { target: percentText },
    )
    expect(fields.map((field) => field.display)).toEqual(['60%', '1990'])
  })

  it('keeps the start year inside what the plan can use', () => {
    const [start, parts] = entryFields(
      [
        { id: 'start', value: 2024, max: 2024, display: '2024' },
        { id: 'parts', value: 5, max: 6, display: '5 años' },
      ],
      5,
    )
    expect(start).toEqual({
      id: 'start',
      value: 2021,
      max: 2021,
      display: '2021',
    })
    expect(parts.display).toBe('5 años')
  })
})
