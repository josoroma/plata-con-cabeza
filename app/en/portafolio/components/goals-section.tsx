import { RiskMirror } from '@/app/en/portafolio/components/risk-mirror'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { goalsFacts } from '@/app/en/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const GoalsSection = () => {
  const facts = goalsFacts()

  return (
    <LessonSection id='metas' title='First, what the money is for and when'>
      <Prose>
        <p>
          A <Term term={TERMS.PORTAFOLIO}>portfolio</Term> is everything you
          have invested, seen as a single whole. Building one starts with facts
          that do not come from the market: what the money is for, how much is
          needed, when it will be used and in which currency it will be spent.
          The down payment on a house in two years and a pension in thirty call
          for different portfolios, even when they belong to the same person.
        </p>
        <p>
          The <Term term={TERMS.HORIZONTE}>time horizon</Term> sets how much
          time there is to recover from a fall. Using month-end closes with
          dividends reinvested, the S&amp;P 500 lost {facts.crisisFall} between
          November 2007 and February 2009, and got back to its high in March
          2012, {facts.crisisMonths} months after the fall began.
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} /> Someone who bought at the
          top and needed the money in early 2009 took it out at about half its
          value. Someone who could wait until 2012 got all of it back.
        </p>
        <p>
          The word risk covers two different measures.{' '}
          <Term term={TERMS.CAPACIDAD_RIESGO}>Risk capacity</Term> depends on
          the situation: the time frame, how stable the income is, the emergency
          fund and the debts.{' '}
          <Term term={TERMS.TOLERANCIA_RIESGO}>Risk tolerance</Term> depends on
          temperament: how big a fall you can take without abandoning the plan.
          When the two disagree, the lower one rules. With little time, the
          nerve to hold on does not stop a fall from forcing a sale; with plenty
          of time and little nerve, the danger is selling out of fear in the
          middle of a fall.
        </p>
      </Prose>
      <RiskMirror />
    </LessonSection>
  )
}
