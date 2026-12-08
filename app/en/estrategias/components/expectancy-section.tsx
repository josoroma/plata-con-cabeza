import Link from 'next/link'

import { ExpectancyLab } from '@/app/en/estrategias/components/expectancy-lab'
import { SOURCES, TERMS } from '@/app/en/estrategias/constants'
import { expectancyFacts } from '@/app/en/estrategias/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ExpectancySection = () => {
  const facts = expectancyFacts()

  return (
    <LessonSection
      id='esperanza'
      title='The win rate, on its own, says nothing'
    >
      <Prose>
        <p>
          A rule that is right 70% of the time can lose money, and one that is
          right 35% of the time can make it. What decides is{' '}
          <Term term={TERMS.ESPERANZA}>expectancy</Term>, the average result per
          trade. It combines how often the rule wins, how much it wins when it
          wins, how much it loses when it loses and how much it pays in costs.
        </p>
        <p>
          Measured in R, the sum goes like this: the share of wins times the
          average win, minus the share of losses times the average loss, minus
          the cost of each trade. With a {facts.winRate} win rate, wins of{' '}
          {facts.avgWin}R and losses of {facts.avgLoss}R, before costs that
          leaves {facts.winShare} × {facts.avgWin} − {facts.lossShare} ×{' '}
          {facts.avgLoss} = {facts.gross} per trade.
        </p>
        <p>
          If you solve for the win rate at which the result is zero, you get the
          breakeven point: (average loss + cost) ÷ (average win + average loss).
          A rule that wins twice what it loses needs to be right one time in
          three before costs. One that wins half of what it loses needs to be
          right two times in three. Costs raise that threshold, and they raise
          it more the closer the stop and the target are.
        </p>
        <p>
          As of December 6, 2026, IG advertised on its UK site a minimum spread
          of {facts.spread} points on the euro-dollar pair; in currencies, those
          points are called pips.
          <Cite source={SOURCES.IG_CHARGES} /> With the target as far away as
          the stop, breakeven without costs is at a {facts.noSpread} win rate.
          With that spread, and a target and a stop of {facts.near.distance}{' '}
          points, it rises to {facts.near.rate}. With {facts.far.distance}{' '}
          points, only to {facts.far.rate}. The same cost is a big obstacle for
          someone chasing short moves and a small one for someone chasing long
          moves. It is also a minimum: in hectic moments the spread widens.
        </p>
        <p>
          The lab calculates the expectancy of the numbers you enter and
          simulates hundreds of accounts that apply the same rule, each with its
          own order of wins and losses.
        </p>
      </Prose>
      <ExpectancyLab />
      <Prose>
        <p>
          With the starting values the expectancy is {facts.net} per trade, and
          even so {facts.below} of the simulated accounts end lower after{' '}
          {facts.trades} trades. Expectancy is a long-run average. It does not
          say how long a bad streak can last, nor does it ensure that the streak
          ends before the account runs out. The{' '}
          <Link href='/en/gestion-de-riesgo'>risk management</Link> lesson
          covers those streaks, the risk of ruin and the position size that can
          withstand them.
        </p>
        <p>
          One deeper problem remains. In the lab, the win rate and the average
          wins are figures you type in. In real life they come from a sample of
          trades, and a sample can mislead.
        </p>
      </Prose>
    </LessonSection>
  )
}
