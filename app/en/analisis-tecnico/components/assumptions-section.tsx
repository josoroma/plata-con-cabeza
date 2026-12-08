import Link from 'next/link'

import {
  ASSUMPTION_COLUMNS,
  ASSUMPTION_ROWS,
  TERMS,
} from '@/app/en/analisis-tecnico/constants'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AssumptionsSection = () => (
  <LessonSection
    id='supuestos'
    title='What it assumes and what it does not promise'
  >
    <Prose>
      <p>
        <Term term={TERMS.ANALISIS_TECNICO}>Technical analysis</Term> works with
        two pieces of data: the price and the volume already traded. With them
        it tries to answer four questions. Which way the price has moved, where
        it stopped before, how strongly it is moving and how much trading came
        with the move.
      </p>
      <p>Behind those answers lie three assumptions, each with its limit.</p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='Three assumptions and what they do not say'
    >
      <CompareTable
        caption='What technical analysis assumes about the price, the trend and repetition, and what it does not claim about each'
        rowHeader='Assumption'
        columns={ASSUMPTION_COLUMNS}
        rows={ASSUMPTION_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        That is why a technical reading is written as a scenario, with the price
        that would disprove it. “The series keeps making higher and higher lows;
        as long as it does not close below 98, the rise still stands” describes
        what happened and says what would change it. Nothing in that sentence
        says how much the price will rise, or whether it will rise.
      </p>
      <p>
        That invalidation price is also the natural place for an exit order. The{' '}
        <Link href='/en/gestion-de-riesgo'>risk management</Link> lesson
        explains how to use it to decide the size of each trade.
      </p>
    </Prose>
  </LessonSection>
)
