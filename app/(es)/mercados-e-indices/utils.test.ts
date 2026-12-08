import { describe, expect, it } from 'vitest'

import {
  BASIS_NOTES,
  CAP_EQUAL_VALUE,
  CAP_FIELDS,
  COMPARISON_RULES,
  DRAWDOWN_EPISODES,
  DRILL_ROUNDS,
  ENTRY_FIELDS,
  ENTRY_KEYS,
  INDEX_PROFILES,
  KEY_POINTS,
  QUIZ,
  SECTIONS,
} from '@/app/(es)/mercados-e-indices/constants'
import type { CapValues } from '@/app/(es)/mercados-e-indices/types'
import {
  capWeightLab,
  capWeightRows,
  capWeightedReturn,
  clampEntryYear,
  deepestFall,
  describePoints,
  dividendCaveat,
  drillRound,
  entryFacts,
  entryOutcomes,
  entryYearLab,
  joinList,
  profileSlices,
  returnStats,
  underwater,
} from '@/app/(es)/mercados-e-indices/utils'
import { initialValues } from '@/lib/controls/utils'
import { RETURNS_LAST_YEAR } from '@/lib/data/constants'

const DEFAULTS: CapValues = initialValues(CAP_FIELDS)

const indexReturn = (values: CapValues) =>
  capWeightedReturn(capWeightRows(values))

describe('the cap-weight lab', () => {
  it('weights each company by its market value', () => {
    const rows = capWeightRows(DEFAULTS)
    const volcan = rows.find((row) => row.id === 'volcan')

    expect(rows.reduce((sum, row) => sum + row.weight, 0)).toBeCloseTo(1, 10)
    expect(volcan?.weight).toBeCloseTo(1200 / 2650, 10)
    expect(volcan?.contribution).toBeCloseTo((1200 / 2650) * 42, 10)
  })

  it('lets the largest companies carry the index with the defaults', () => {
    const lab = capWeightLab(DEFAULTS)

    expect(indexReturn(DEFAULTS)).toBeCloseTo(25.83, 2)
    expect(lab.stats.map((stat) => stat.value)).toEqual([
      '+25,8%',
      '+9,5%',
      '45,3%',
      '+19,0 pts',
    ])
    expect(lab.reading).toContain('Volcán Chips pesa 45,3%')
    expect(lab.reading).toContain('aportó 19,0 puntos porcentuales')
  })

  it('matches the simple average when every company is the same size', () => {
    const equal = Object.fromEntries(
      CAP_FIELDS.map((field) => [field.id, CAP_EQUAL_VALUE]),
    ) as CapValues

    expect(indexReturn(equal)).toBeCloseTo(9.5, 10)
    expect(capWeightLab(equal).reading).toContain('lo mismo que el promedio')
  })

  it('turns negative when the loser is the giant, as the prose says', () => {
    const flipped: CapValues = { ...DEFAULTS, guaria: 2000, volcan: 10 }

    expect(indexReturn(flipped)).toBeCloseTo(-2.8, 2)
    expect(capWeightLab(flipped).reading).toContain('restó')
  })

  it('stays finite at the edges of every slider', () => {
    const smallest = Object.fromEntries(
      CAP_FIELDS.map((field) => [field.id, field.min]),
    ) as CapValues
    const largest = Object.fromEntries(
      CAP_FIELDS.map((field) => [field.id, field.max]),
    ) as CapValues

    expect(Number.isFinite(indexReturn(smallest))).toBe(true)
    expect(indexReturn(largest)).toBeCloseTo(9.5, 10)
  })
})

describe('profileSlices', () => {
  it('adds up to the whole index for every profile', () => {
    for (const profile of INDEX_PROFILES) {
      const slices = profileSlices(profile)
      const total = slices.reduce((sum, slice) => sum + slice.value, 0)

      expect(total, profile.id).toBeCloseTo(1, 10)
      expect(
        slices.every((slice) => slice.value >= 0),
        profile.id,
      ).toBe(true)
    }
  })

  it('splits the ten largest holdings from the rest', () => {
    const sp500 = INDEX_PROFILES.find((profile) => profile.id === 'sp500')
    const slices = sp500 ? profileSlices(sp500) : []
    const rest = slices.find((slice) => slice.id === 'resto')

    expect(rest?.value).toBeCloseTo(1 - 0.3614, 10)
  })
})

describe('returnStats', () => {
  it('reproduces the S&P 500 figures of the notes, 1990 to 2025', () => {
    const stats = returnStats('sp500')

    expect(stats.years).toBe(36)
    expect(stats.rate).toBeCloseTo(0.108, 3)
    expect(stats.growth).toBeCloseTo(40.11, 1)
    expect(stats.best.year).toBe(1995)
    expect(stats.worst.year).toBe(2008)
    expect(stats.negatives).toBe(7)
    expect(stats.deviation).toBeCloseTo(17.32, 1)
  })

  it('changes the story with the entry year', () => {
    expect(returnStats('nasdaq100').rate).toBeCloseTo(0.1403, 3)
    expect(returnStats('nasdaq100', 2000).rate).toBeCloseTo(0.0766, 3)
    expect(returnStats('sp500', 2000).rate).toBeCloseTo(0.0807, 3)
    expect(returnStats('em', 1999).rate).toBeCloseTo(0.0876, 3)
    expect(returnStats('sp500', 1999).rate).toBeCloseTo(0.0853, 3)
    expect(returnStats('em', 2010).rate).toBeCloseTo(0.051, 3)
  })
})

describe('deepestFall', () => {
  it('finds the 2000 to 2002 fall of the Nasdaq-100 and its recovery', () => {
    const fall = deepestFall('nasdaq100')

    expect(fall.depth).toBeCloseTo(-0.7345, 3)
    expect([fall.peakYear, fall.troughYear, fall.recoveryYear]).toEqual([
      1999, 2002, 2014,
    ])
  })

  it('finds the same episode for the S&P 500 with year-end closes', () => {
    const fall = deepestFall('sp500')

    expect(fall.depth).toBeCloseTo(-0.3761, 3)
    expect([fall.peakYear, fall.troughYear, fall.recoveryYear]).toEqual([
      1999, 2002, 2006,
    ])
  })

  it('measures each point against the running high', () => {
    expect(underwater([1, 2, 1, 3])).toEqual([0, 0, -0.5, 0])
  })
})

describe('the entry-year lab', () => {
  it('keeps the year inside the slider', () => {
    const [field] = ENTRY_FIELDS

    expect(clampEntryYear(1980)).toBe(field.min)
    expect(clampEntryYear(2030)).toBe(field.max)
    expect(clampEntryYear(2000.6)).toBe(2001)
  })

  it('starts every line at US$1 and never draws a gap', () => {
    for (const year of [1990, 2000, 2020, 1970, 2050]) {
      const lab = entryYearLab(year)
      const start = clampEntryYear(year)
      const [first] = lab.data

      expect(first.year).toBe(start - 1)
      expect(lab.data).toHaveLength(RETURNS_LAST_YEAR - start + 2)
      for (const key of ENTRY_KEYS) expect(first[key]).toBe(1)
      for (const datum of lab.data)
        for (const key of ENTRY_KEYS)
          expect(Number.isFinite(datum[key])).toBe(true)
    }
  })

  it('ranks the outcomes from best to worst', () => {
    const outcomes = entryOutcomes(2000)

    expect(outcomes.map((outcome) => outcome.key)).toEqual([
      'sp500',
      'nasdaq100',
      'em',
    ])
  })

  it('flags the price-only gap only when dividends could flip it', () => {
    const flagged: number[] = []
    for (let year = ENTRY_FIELDS[0].min; year <= ENTRY_FIELDS[0].max; year++)
      if (dividendCaveat(entryOutcomes(year)) !== '') flagged.push(year)

    expect(flagged).toEqual([2000])
    expect(entryYearLab(2000).reading).toContain('no se sabe')
    expect(entryYearLab(2000).reading).toContain('0,47%')
  })

  it('describes the neighbouring entry year', () => {
    expect(entryYearLab(2000).reading).toContain('en 2001, el orden pasó a ser')
    expect(entryYearLab(1990).reading).toContain('el orden no cambió')
    expect(entryYearLab(2020).reading).toContain('un año antes, en 2019')
  })
})

describe('entryFacts', () => {
  it('formats the comparisons the entry section quotes', () => {
    expect(entryFacts()).toMatchObject({
      nasdaqLead: '3,2',
      sp500From2000: '8,1%',
      nasdaqFrom2000: '7,7%',
      sp500Lead2000: '0,4',
      qqqYield: '0,47%',
      qqqYieldAsOf: 'diciembre de 2026',
      sp500From2010: '14,1%',
      nasdaqFrom2010: '17,7%',
      emFrom2010: '5,1%',
      sp500From1999: '8,5%',
      emFrom1999: '8,8%',
    })
  })

  it('agrees with the figures typed into the quiz', () => {
    const facts = entryFacts()
    const question = QUIZ.find((item) => item.id === 'anio-entrada')
    const answer = question?.options.find(
      (option) => option.id === question.answer,
    )

    expect(question?.prompt).toContain(facts.sp500From2010)
    expect(question?.prompt).toContain(facts.emFrom2010)
    expect(answer?.text).toContain(`${facts.emFrom1999} contra`)
    expect(answer?.text).toContain(facts.sp500From1999)
  })
})

describe('the drill', () => {
  it('offers four different indices with the answer among them', () => {
    for (const round of DRILL_ROUNDS) {
      expect(new Set(round.options).size, round.id).toBe(4)
      expect(round.options, round.id).toContain(round.answer)
    }
  })

  it('starts over after the last round', () => {
    expect(drillRound(DRILL_ROUNDS.length + 1)).toBe(DRILL_ROUNDS[0])
  })
})

describe('text helpers', () => {
  it('picks the verb by sign', () => {
    expect(describePoints(19.02)).toBe('aportó 19,0 puntos porcentuales')
    expect(describePoints(-9.1, true)).toBe('restaron 9,1 puntos porcentuales')
    expect(describePoints(-0.01)).toBe('aportó 0,0 puntos porcentuales')
  })

  it('joins a list the way a sentence does', () => {
    expect(joinList(['A'])).toBe('A')
    expect(joinList(['A', 'B', 'C'])).toBe('A, B y C')
  })
})

describe('the lesson content', () => {
  it('ends with the review and has five key points and questions', () => {
    expect(SECTIONS.at(-1)?.id).toBe('repaso')
    expect(KEY_POINTS).toHaveLength(5)
    expect(QUIZ).toHaveLength(5)
    for (const question of QUIZ) {
      expect(question.options, question.id).toHaveLength(4)
      expect(
        question.options.map((option) => option.id),
        question.id,
      ).toContain(question.answer)
    }
  })

  it('never splits a hand-typed number with an ordinary space', () => {
    const copy = JSON.stringify([
      KEY_POINTS,
      QUIZ,
      DRILL_ROUNDS,
      COMPARISON_RULES,
      DRAWDOWN_EPISODES,
      BASIS_NOTES,
      INDEX_PROFILES.map((profile) => [
        profile.note,
        profile.stocksHint,
        profile.marketsHint,
      ]),
    ])

    expect(copy).not.toMatch(/\d \d{3}\b/)
  })
})
