import { SOURCES } from '@/app/en/velas/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EvidenceSection = () => (
  <LessonSection id='evidencia' title='What a signal is worth'>
    <Prose>
      <p>
        Candles describe well what has already happened. Whether they help
        anticipate what comes next is another question, and the studies that
        have tested it give modest answers.
      </p>
      <p>
        In 2006 Marshall, Young and Rose tested the classic candlestick
        strategies on Dow Jones stocks between 1992 and 2002 and concluded that
        they added no value.
        <Cite source={SOURCES.MARSHALL_2006} /> Duvinage, Mazza and Petitjean
        repeated the exercise in 2013 with five-minute candles on the same 30
        stocks. After transaction costs, no rule beat buying and holding.
        <Cite source={SOURCES.DUVINAGE_2013} />
      </p>
      <p>
        There are also results in favour. In 1998 Caginalp and Laurent found
        that eight three-candle reversal patterns had predictive power in
        S&amp;P 500 stocks.
        <Cite source={SOURCES.CAGINALP_1998} /> Their sample covers only 1992 to
        1996, bull-market years, and does not take out commissions.
      </p>
    </Prose>
    <Callout title='A reasonable reading'>
      <p>
        An isolated pattern adds little. It does more as one piece of a plan
        that also defines the trend, the entry level, the position size and the
        exit. Lessons 8, 9 and 10 cover those pieces.
      </p>
    </Callout>
  </LessonSection>
)
