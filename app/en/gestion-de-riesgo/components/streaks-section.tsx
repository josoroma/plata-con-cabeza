import { StreakSimulator } from '@/app/en/gestion-de-riesgo/components/streak-simulator'
import {
  STREAK_TABLE_COLUMNS,
  TERMS,
} from '@/app/en/gestion-de-riesgo/constants'
import { streakLossRows } from '@/app/en/gestion-de-riesgo/utils'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StreaksSection = () => (
  <LessonSection
    id='rachas'
    title='Losing streaks come even when the method is good'
  >
    <Prose>
      <p>
        A method that wins 40% of the time and makes twice what it loses has an
        edge: on average it leaves +0.2R per trade. It also fails six times out
        of ten, and the failures do not arrive evenly spread. If each result is
        independent of the one before, in 200 trades the probability that at
        least one streak of eight losses in a row shows up is 75%.
      </p>
      <p>
        What a streak does to the account depends on the risk per trade. Each
        loss takes a percentage of what is left, and the damage grows fast with
        the size.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='What losing streaks take'
      caption='Each loss takes the stated percentage of what is left in the account. That is why twenty losses of 5% take 64.2% and not 100%.'
    >
      <CompareTable
        caption='Share of the account lost with ten and with twenty losses in a row, by risk per trade, and gain needed to recover from the twenty'
        rowHeader='Risk'
        columns={STREAK_TABLE_COLUMNS}
        rows={streakLossRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        The <Term term={TERMS.RIESGO_DE_RUINA}>risk of ruin</Term> is the
        probability of losing so much that you can no longer keep trading.
        Calculating it with a formula takes assumptions about how the results
        are distributed, so the simulator estimates it by counting: it repeats
        the same method 300 times with random results and counts in how many of
        those paths the maximum drawdown reached the one you define as ruin.
      </p>
    </Prose>
    <StreakSimulator />
    <Prose>
      <p>
        In the “1% vs. 5%” view, the same wins and losses, in the same order,
        are applied to two sizes. With the starting values the method has an
        edge, and the 5% account ends higher after a much deeper drawdown. With
        the win rate at 35%, the edge is so small that the 5% account can fall
        more than half and end below the 1% one.
      </p>
    </Prose>
    <Callout tone='cuidado' title='Raising the size to win back what was lost'>
      <p>
        After a streak, it is tempting to risk more to recover quickly. With the
        account at −30% you need to gain 42.9% to get back, and the next streak
        is just as likely with any size, but it hits harder with a large one:
        ten losses in a row take 9.6% of the account at 1% per trade and 18.3%
        at 2%. With a fixed percentage the opposite happens: 1% of a smaller
        account is less money, so the amount at risk goes down on its own while
        the streak lasts.
      </p>
    </Callout>
  </LessonSection>
)
