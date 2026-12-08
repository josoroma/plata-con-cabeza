import Link from 'next/link'

import { BreakoutSimulator } from '@/app/en/tendencia-y-momentum/components/breakout-simulator'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import { breakoutFacts } from '@/app/en/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BreakoutSection = () => {
  const facts = breakoutFacts()

  return (
    <LessonSection
      id='ruptura'
      title='A channel breakout puts the trend into written rules'
    >
      <Prose>
        <p>
          A trend rule has to say when it gets in and when it gets out without
          leaving anything to the judgement of the person trading. One way to
          write it uses a <Term term={TERMS.CANAL}>price channel</Term>: the
          ceiling is the highest close of the last sessions and the floor, the
          lowest close. A close above the ceiling is a{' '}
          <Term term={TERMS.RUPTURA}>breakout</Term>, and the rule buys. A close
          below the floor of a shorter channel takes it out. Since that floor
          rises along with the price, it works as a{' '}
          <Term term={TERMS.STOP_LOSS}>stop</Term> that trails behind the gain.
        </p>
        <p>
          The idea is related to time-series momentum. If the price closes above
          the highest close of the previous 20 sessions, it also ends up above
          the close of 20 sessions ago, so its return over that period is
          positive. Levine and Pedersen showed in 2016 that{' '}
          <Term term={TERMS.MEDIA_MOVIL}>moving average</Term> crossovers and
          the other linear trend filters can be written as special cases of
          time-series momentum; that is how Hurst, Ooi and Pedersen sum it up in
          a note to their article.
          <Cite source={SOURCES.HURST_2017_PDF} /> A channel uses highs and
          lows, which do not form a linear filter, and none of the studies
          consulted for this lesson tests channel rules. The simulator shows how
          the rule behaves; it does not prove that it works.
        </p>
      </Prose>
      <BreakoutSimulator />
      <Prose>
        <p>
          With the initial values, on the series with a trend the rule{' '}
          {facts.trendTally} and still {facts.trendResult}, before costs. A few
          trades that caught long rises paid for all the others. You already saw
          this in the <Link href='/en/estrategias#esperanza'>strategies</Link>{' '}
          lesson: the win rate, on its own, does not tell you whether a rule
          makes money. On the series without a trend, the same rule{' '}
          {facts.rangeResult}, because most of the breakouts were{' '}
          <Term term={TERMS.SENAL_FALSA}>false signals</Term> that the price
          contradicted soon after.
        </p>
        <p>
          Look at buy and hold as well. On the series with a trend, staying long
          from start to finish gave {facts.trendHold}, more than the rule. The
          rule buys when the rise has already started and sells when the price
          has already fallen to the channel floor. Its edge shows up in long
          falls, because it gets out before taking them in full, and this series
          has only one. Try a 5-session floor: the rule gets out sooner, trades
          more often, is right more often and, on this series, ends up with a
          smaller gain.
        </p>
        <p>
          The example uses a single asset. The strategies that Hurst and his
          co-authors studied spread the risk across dozens of markets and
          adjusted each position for its volatility.
          <Cite source={SOURCES.HURST_2017_PDF} /> A rule applied to a single
          asset keeps the false signals and goes without that diversification.
          The lesson{' '}
          <Link href='/en/backtesting'>
            Testing a strategy without fooling yourself
          </Link>{' '}
          explains how to evaluate a rule with past data.
        </p>
      </Prose>
    </LessonSection>
  )
}
