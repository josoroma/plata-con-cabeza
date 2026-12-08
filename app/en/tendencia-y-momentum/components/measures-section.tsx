import Link from 'next/link'

import { MomentumRanker } from '@/app/en/tendencia-y-momentum/components/momentum-ranker'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MeasuresSection = () => (
  <LessonSection
    id='dos-medidas'
    title='Momentum compares a price with its own past or with the others'
  >
    <Prose>
      <p>
        In the <Link href='/en/analisis-tecnico'>technical analysis</Link>{' '}
        lesson, you read the trend in a chart’s highs, lows and moving averages.
        Academic studies reduce it to a number: the return over a fixed period,
        often the last twelve months. That number is momentum, and it is used in
        two ways.
      </p>
      <p>
        <Term term={TERMS.MOMENTUM_SERIE}>Time-series momentum</Term> looks at
        each market separately. In the version by Moskowitz, Ooi and Pedersen,
        each month the rule buys every market whose return over the previous
        twelve months, above the risk-free rate, was positive. If it was
        negative, the rule sells that market short, that is, it bets on a fall.
        It holds the position for a month and decides again.
        <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> It is a form of{' '}
        <Term term={TERMS.SEGUIR_TENDENCIA}>trend following</Term> that does not
        look at what the other markets are doing.
      </p>
      <p>
        <Term term={TERMS.MOMENTUM_TRANSVERSAL}>Cross-sectional momentum</Term>{' '}
        compares the assets with each other. The momentum factor that Kenneth
        French publishes ranks US stocks each month by their return from twelve
        months ago to two months ago, leaving out the most recent month. It buys
        the group with the best return and sells short the group with the worst
        return.
        <Cite source={SOURCES.FRENCH_MOMENTUM} /> What decides is the place in
        the ranking: in a year when everything falls, the first on the list may
        be a stock that lost money.
      </p>
      <p>
        The difference shows when the whole market falls. The time-series rule
        steps out of each asset that falls and may end up in cash. The
        cross-sectional rule always has some asset at the top of the ranking and
        keeps buying.
      </p>
    </Prose>
    <MomentumRanker />
    <Prose>
      <p>
        With a 3-month period, all six assets in the example fell. The rule that
        compares each asset with its own past stays in cash, and the rule that
        compares the assets with each other buys the two that fell the least
        anyway. The period also changes the ranking: the asset at the top of the
        6-month list comes fourth in the 12-month one.
      </p>
    </Prose>
  </LessonSection>
)
