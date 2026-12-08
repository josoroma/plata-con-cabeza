import Link from 'next/link'

import { TERMS } from '@/app/en/velas/constants'
import { contextScene } from '@/app/en/velas/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ContextSection = () => (
  <LessonSection
    id='contexto'
    title='Where it appears matters more than its shape'
  >
    <Prose>
      <p>Two identical hammers can end very differently.</p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='A hammer on support, with confirmation'
        scenario={contextScene('confirmado')}
        label='Candlestick chart: after a fall, a hammer appears on an earlier support, on high volume, and the next candle closes above its high. The price rises afterwards.'
        height={260}
        caption='The hammer touches a price where the fall had already stopped before, comes with more volume than the previous days, and the next candle closes above its high.'
      />
      <CandleFigure
        title='The same hammer, anywhere'
        scenario={contextScene('fallido')}
        label='Candlestick chart: a hammer appears halfway down a fall, with no support nearby and on low volume. Two candles later the price closes below its low and keeps falling.'
        height={260}
        caption='The same drawing halfway down a fall, with no level nearby and on low volume. Two candles later the price closes below the hammer’s low and the idea is ruled out.'
      />
    </div>
    <Prose>
      <p>
        Three questions help filter. Was there a trend to reverse? Does the
        pattern line up with a <Term term={TERMS.SOPORTE}>support</Term>, a{' '}
        <Term term={TERMS.RESISTENCIA}>resistance</Term> or a moving average?
        Does the next candle confirm it? Waiting for{' '}
        <Term term={TERMS.CONFIRMACION}>confirmation</Term> costs part of the
        move and avoids many false entries.
      </p>
      <p>
        The pattern also says where the idea would be wrong. If the price closes
        below the hammer’s low, there is no longer a reason to stay long. That
        level is the natural place for the stop, covered in the{' '}
        <Link href='/en/gestion-de-riesgo'>risk management</Link> lesson.
      </p>
    </Prose>
  </LessonSection>
)
