import Link from 'next/link'

import { TrendDrill } from '@/app/en/analisis-tecnico/components/trend-drill'
import {
  TERMS,
  TREND_ANATOMY_CAPTION,
} from '@/app/en/analisis-tecnico/constants'
import { trendAnatomyScene } from '@/app/en/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TrendSection = () => (
  <LessonSection
    id='tendencia'
    title='The trend lives in the highs and the lows'
  >
    <Prose>
      <p>
        Every rise in the price ends in a high and every fall, in a low. The
        sequence of those turns defines the{' '}
        <Term term={TERMS.TENDENCIA}>trend</Term>:
      </p>
      <ul>
        <li>
          Bullish: each high and each low ends up higher than the ones before.
        </li>
        <li>Bearish: each high and each low ends up lower.</li>
        <li>
          Sideways, or a <Term term={TERMS.RANGO}>range</Term>: the highs repeat
          in one zone, the lows in another, and neither advances.
        </li>
      </ul>
      <p>
        A <Term term={TERMS.LINEA_DE_TENDENCIA}>trendline</Term> joins the lows
        of a rise, or the highs of a fall, and shows the slope. A close through
        it is a warning. The definition, on the other hand, breaks with the
        sequence: a high that does not get past the previous one, and then a low
        below the previous one.
      </p>
    </Prose>
    <CandleFigure
      title='How an uptrend ends'
      scenario={trendAnatomyScene()}
      label='Candlestick chart: a rise with higher and higher highs and lows and a dotted line joining the lows. At the end, a close falls below the line, a lower high appears and then a lower low.'
      height={280}
      caption={TREND_ANATOMY_CAPTION}
    />
    <Prose>
      <p>
        By the time the lower low confirms the change, the price has already
        fallen some way. Whoever exits on the first close below the line gets
        out sooner, and also gets out of more rises that then carried on.
        Waiting less gives earlier exits and more false exits; waiting more
        gives fewer false exits, and later ones.
      </p>
      <p>
        The <Link href='/en/velas'>candlestick charts</Link> lesson showed that
        the same prices look different depending on the length of each candle.
        The same goes for the trend: a series can be bullish on weekly candles
        and bearish on one-hour candles. Before you classify, settle on the
        candle length you care about.
      </p>
      <p>
        Practise with nine charts. When you answer, each one marks its highs and
        its lows.
      </p>
    </Prose>
    <TrendDrill />
  </LessonSection>
)
