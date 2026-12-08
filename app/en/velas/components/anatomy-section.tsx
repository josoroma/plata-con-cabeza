import { CandleBuilder } from '@/app/en/velas/components/candle-builder'
import { TERMS } from '@/app/en/velas/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AnatomySection = () => (
  <LessonSection id='anatomia' title='Four prices in one drawing'>
    <Prose>
      <p>
        A <Term term={TERMS.VELA}>candle</Term> sums up what the price did over
        one period: a minute, a day, a week. It holds four figures. The open is
        the first price traded in the period and the close is the last. The high
        and the low are the extremes it touched along the way.
      </p>
      <p>
        The <Term term={TERMS.CUERPO}>body</Term>, the thick part, runs from the
        open to the close. If the close ended above the open, the candle is
        painted green. If it ended below, red. The thin lines that stick out of
        the body are called <Term term={TERMS.MECHA}>wicks</Term> or shadows,
        and they reach the high and the low.
      </p>
      <p>
        That is enough to read who was in control. A long body says the price
        moved in one direction and stayed there. A long wick says the price got
        to that extreme and was pushed back before the close.
      </p>
      <p>Move the controls and watch the reading change.</p>
    </Prose>
    <CandleBuilder />
    <Callout tone='tico' title='Check the legend'>
      <p>
        Green for up and red for down is the convention on almost every platform
        used from Costa Rica, but it is not universal. Several Asian markets
        paint rises in red, and many apps let you change the colours. Before you
        read someone else’s chart, check which colour is which.
      </p>
    </Callout>
  </LessonSection>
)
