import Link from 'next/link'

import { PlanBuilder } from '@/app/en/estrategias/components/plan-builder'
import { ANATOMY_COLUMNS, TERMS } from '@/app/en/estrategias/constants'
import {
  anatomyFacts,
  anatomyRows,
  anatomyScenario,
} from '@/app/en/estrategias/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RulesSection = () => {
  const facts = anatomyFacts()

  return (
    <LessonSection
      id='reglas'
      title='A strategy is a set of rules someone else could follow'
    >
      <Prose>
        <p>
          A trading strategy is a set of written rules. There is a simple test
          of whether it is complete: if someone else, with the same chart and
          your rules in hand, would take exactly the same trades, it is
          complete. If any step asks you to “feel” the market, a rule is
          missing.
        </p>
        <p>The rules have to answer six questions:</p>
        <ol>
          <li>Which market it trades and on which timeframe it decides.</li>
          <li>
            Which condition has to be present before looking for an entry: the{' '}
            <Term term={TERMS.SETUP}>setup</Term>.
          </li>
          <li>
            Which specific event opens the trade, and with which order: the{' '}
            <Term term={TERMS.DISPARADOR}>entry trigger</Term>.
          </li>
          <li>
            At what price the idea is ruled out: the{' '}
            <Term term={TERMS.STOP_LOSS}>stop</Term>, or stop loss.
          </li>
          <li>Where it takes the profit or which signal closes the trade.</li>
          <li>
            How many shares it buys, based on what it loses if the stop is hit.
          </li>
        </ol>
        <p>
          The example below is a buy on a pullback within a rise, written with
          those six rules and applied to an example series. The right-hand
          column says what each rule produced on the chart.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Six written rules and what they did'
      >
        <CompareTable
          caption='Each rule of the example and its result on the series in the next chart'
          rowHeader='Part'
          columns={ANATOMY_COLUMNS}
          rows={anatomyRows()}
        />
      </FigureFrame>
      <CandleFigure
        title='One trade from start to finish'
        scenario={anatomyScenario()}
        label='Example chart of daily candles. The price rises above its 10-session average, sets a high, pulls back for several sessions, and then a candle closes above the previous candle’s high. The buy goes in at the next open, the price bounces without reaching the target and then falls to the stop.'
        caption='Example data. The line is the 10-session average. The horizontal lines mark the entry, the stop and the target at twice the stop distance.'
        height={300}
      />
      <Prose>
        <p>
          This trade lost. The price bounced, did not reach the target and fell
          back to the stop in session {facts.exitSession}: the result was{' '}
          {facts.result}, about {facts.loss} on a {facts.account} account. The
          rules did their job, because the loss was the one accepted before
          getting in. A single trade does not say whether the strategy works;
          for that you need many, measured the same way.
        </p>
        <p>
          To compare trades of different sizes, you measure them in{' '}
          <Term term={TERMS.MULTIPLO_R}>R</Term>, the money you lose if the
          price hits the stop. Hitting the stop is −1R, and a target at{' '}
          {facts.target} makes twice what was risked. The{' '}
          <Link href='/en/gestion-de-riesgo'>risk management</Link> lesson
          covers position size and stop placement in depth.
        </p>
        <p>
          Now write yours. Every part you leave empty is a decision you would
          have to make with the trade open, which is the worst moment to decide.
          The seventh part of the form, when not to trade, is also a rule: days
          with interest-rate or earnings announcements, losing streaks, weeks
          with no time to watch a position.
        </p>
      </Prose>
      <PlanBuilder />
      <Prose>
        <p>
          The plan says what you are going to do. The{' '}
          <Term term={TERMS.BITACORA}>trading journal</Term> records what you
          did: why you opened each trade, where you got in and out, how much you
          were risking and what it returned, measured in R. With a few dozen
          entries, the journal answers two questions that memory answers badly:
          whether you followed your rules and whether, following them, the
          average result was positive. The{' '}
          <Link href='/en/simulador'>trading simulator</Link> keeps a journal
          like that while you practise.
        </p>
      </Prose>
    </LessonSection>
  )
}
