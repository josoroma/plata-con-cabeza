import { RebalanceLab } from '@/app/en/portafolio/components/rebalance-lab'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { rebalanceFacts } from '@/app/en/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RebalanceSection = () => {
  const facts = rebalanceFacts()

  return (
    <LessonSection
      id='rebalanceo'
      title='Rebalancing puts the risk back where it was'
    >
      <Prose>
        <p>
          An allocation does not stay put. If stocks rise more than bonds, they
          weigh more in the portfolio each year, and the risk rises with them.{' '}
          <Term term={TERMS.REBALANCEO}>Rebalancing</Term> means going back to
          the chosen allocation: selling part of what rose or directing new
          contributions toward what fell behind.
        </p>
      </Prose>
      <RebalanceLab />
      <Prose>
        <p>
          With {facts.shares} in the S&amp;P 500 and {facts.bonds} in bonds from{' '}
          {facts.first}, the mix nobody touched closed {facts.lastYear} with{' '}
          {facts.firstWeight} in stocks. The {facts.amount} reached{' '}
          {facts.firstUntouched} left alone and {facts.firstRebalanced}{' '}
          rebalanced every January, but the worst year was{' '}
          {facts.firstUntouchedWorst} when left alone and{' '}
          {facts.firstRebalancedWorst} when rebalanced.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
        </p>
        <p>
          The mix drifts toward whatever rises most, in either direction.
          Starting in {facts.later}, the falls from 2000 to 2002 and in 2008
          left the untouched mix with {facts.laterLowWeight} in stocks at the
          close of {facts.laterLowYear}; rebalancing meant buying stocks at that
          moment. By the close of {facts.lastYear} the two versions ended up
          almost even: {facts.laterUntouched} left alone and{' '}
          {facts.laterRebalanced} rebalanced. This time the untouched mix’s
          worst year was the milder one, {facts.laterUntouchedWorst}, against{' '}
          {facts.laterRebalancedWorst} for the rebalanced mix.
        </p>
        <p>
          In both cases, rebalancing kept the allocation chosen at the start;
          the final balance depended on what rose most in each period. Someone
          who rebalances can do it by the calendar, for example every January,
          or when an asset class drifts more than a few points from its target.
          Selling can carry costs and taxes; directing new contributions toward
          what fell behind corrects the allocation without selling.
        </p>
      </Prose>
    </LessonSection>
  )
}
