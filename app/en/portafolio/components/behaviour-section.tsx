import Link from 'next/link'

import { CostTable } from '@/app/en/portafolio/components/cost-table'
import { PolicyTable } from '@/app/en/portafolio/components/policy-table'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { behaviourFacts } from '@/app/en/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BehaviourSection = () => {
  const facts = behaviourFacts()

  return (
    <LessonSection
      id='conducta'
      title='A written plan holds back costly mistakes'
    >
      <Prose>
        <p>
          A fund’s return and what its investors earn do not match, and the
          difference is called the{' '}
          <Term term={TERMS.BRECHA_COMPORTAMIENTO}>behaviour gap</Term>.
          Morningstar measured it in about {facts.funds} US funds and ETFs over
          the ten years to December 31, 2025: the average dollar invested earned{' '}
          {facts.investorReturn} a year, against {facts.fundReturn} for the
          funds, a gap of {facts.gapPoints} points. In the least volatile funds
          it was around {facts.calmGapPoints} points and in the most volatile it
          went above {facts.wildGapPoints}.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> Morningstar points out that
          part of the gap reflects when people had money to invest, as well as
          their mistakes.
        </p>
        <p>
          Selling in a fall has a cost that is hard to see. According to J.P.
          Morgan, in the twenty years before April 2025,{' '}
          {facts.bestDaysNearWorst} of the {facts.bestDays} best days in the
          market came {facts.nearDays} days or less from one of the{' '}
          {facts.bestDays} worst.
          <Cite source={SOURCES.JPMORGAN_DIAS_2025} /> Someone who gets out
          after a bad day runs the risk of missing the good days, which in that
          period came close by.
        </p>
        <p>
          Costs work like a negative return charged every year, whether the
          market rises or falls, and also on what has already grown.
        </p>
      </Prose>
      <CostTable />
      <Prose>
        <p>
          Taxes work in a similar way: what is paid each year stops growing. The
          rules for investing from Costa Rica are in the{' '}
          <Link href='/en/costa-rica'>Investing from Costa Rica</Link> lesson.
        </p>
        <p>
          An <Term term={TERMS.POLITICA_INVERSION}>investment policy</Term> is a
          short document you write before the market puts you to the test: goal,
          time frame, allocation, contributions, rebalancing and what to do in a
          fall. When the fall comes, the decision is already made and all that
          is left is to reread it.
        </p>
      </Prose>
      <PolicyTable />
      <Callout tone='cuidado' title='Selling in a panic locks in the loss'>
        As long as you do not sell, a fall is a lower balance on the statement.
        If you sell, the loss is locked in and your money is no longer there for
        the recovery, if it comes. After the fall of 2007 to 2009, the S&amp;P
        500 with dividends took {facts.crisisMonths} months to get back to its
        high.
        <Cite source={SOURCES.LAZYPORTFOLIO_SPY} /> Someone who sold near the
        bottom and never bought back in kept the whole loss.
      </Callout>
    </LessonSection>
  )
}
