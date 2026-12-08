import { TimeframeLab } from '@/app/en/velas/components/timeframe-lab'
import { TERMS } from '@/app/en/velas/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TimeframeSection = () => (
  <LessonSection id='temporalidad' title='The same story at another scale'>
    <Prose>
      <p>
        A candle has no fixed length. A daily chart draws one per trading day. A
        five-minute chart draws 78 in a normal New York Stock Exchange session,
        which lasts six and a half hours. The prices are the same, grouped
        another way. That length is called the{' '}
        <Term term={TERMS.TEMPORALIDAD}>timeframe</Term>.
      </p>
      <p>
        Bitcoin trades every day at every hour, so its daily candle depends on
        each platform’s cut-off time. The usual one is midnight UTC, which is 6
        p.m. in Costa Rica.
      </p>
    </Prose>
    <TimeframeLab />
    <Prose>
      <p>
        Short timeframes bring more noise. On one-minute candles a pattern forms
        and falls apart many times per session, and every trade pays a
        commission and the spread between the buying and selling price. On long
        timeframes there are fewer signals and each one sums up more trading.
        For practice, daily candles give you time to think before the next one
        arrives.
      </p>
    </Prose>
  </LessonSection>
)
