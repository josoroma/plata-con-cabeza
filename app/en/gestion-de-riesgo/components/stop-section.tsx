import Link from 'next/link'

import {
  GAP_CHART_LABEL,
  SOURCES,
  TERMS,
} from '@/app/en/gestion-de-riesgo/constants'
import { gapScene } from '@/app/en/gestion-de-riesgo/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StopSection = () => (
  <LessonSection
    id='stop'
    title='The stop goes where the idea stops being true'
  >
    <Prose>
      <p>
        A stop placed at a fixed percentage from the entry, or wherever the loss
        still feels bearable, says nothing about the market. The place that
        makes sense is the price that disproves the reason for the trade, such
        as the low that was holding up a rise or the support you expected to
        hold. The <Link href='/en/velas'>candlestick charts</Link> lesson uses
        the same criterion: if the price closes below the low of a hammer, the
        signal no longer counts.
      </p>
      <p>
        On the platform, the stop-loss is usually a{' '}
        <Term term={TERMS.ORDEN_STOP}>stop order</Term>: it waits for the price
        to touch the level and then becomes a market order. That is why it does
        not guarantee the price. If the market goes from one close to the next
        open without trading in between, which is called a{' '}
        <Term term={TERMS.HUECO}>gap</Term>, the order fills at the first
        available price, which can be far from the stop. In a fast market the
        fill can also come out worse than the level, and that difference is{' '}
        <Term term={TERMS.DESLIZAMIENTO}>slippage</Term>.
      </p>
    </Prose>
    <CandleFigure
      title='A gap jumps over the stop'
      scenario={gapScene()}
      label={GAP_CHART_LABEL}
      height={260}
      caption='Example data. Bought at $50 with the stop at $47: the planned risk is $3 per unit. Days later the price opens at $44, the stop order fills near that price and the loss comes to about $6 per unit, twice what was planned.'
    />
    <Prose>
      <p>
        Stops are not spread out at random either. In the orders of a large
        bank’s clients in the currency market, stops piled up just past round
        numbers, and when the price reached those levels the moves could speed
        up.
        <Cite source={SOURCES.OSLER_2003} /> A stop at an obvious level fills
        along with many others. A CFD provider such as IG offers a guaranteed
        stop, which holds to the level even if there is a gap, in exchange for a
        premium it charges if the stop is triggered.
        <Cite source={SOURCES.IG_CHARGES} />
      </p>
      <p>
        The planned loss at the stop serves as a unit and is written R. If a
        trade risked ₡25,000 and made ₡50,000, its{' '}
        <Term term={TERMS.MULTIPLO_R}>R-multiple</Term> was +2R; if it exited at
        the stop, it was −1R. In the gap example, the loss was −2R. Measuring in
        R lets you compare trades of different sizes and calculate a method’s{' '}
        <Term term={TERMS.ESPERANZA}>expectancy</Term>, which the{' '}
        <Link href='/en/estrategias'>trading strategies</Link> lesson explains
        in detail.
      </p>
      <p>
        A stop does not ensure a better result. In a model where prices move at
        random, a stop rule lowers the expected return, and it can improve it
        when prices tend to keep going in the direction they were moving. In
        monthly US data from 1950 to 2004, some rules that switched from stocks
        to bonds after a fall added between 0.5 and 1 percentage point per month
        in the periods out of stocks and lowered volatility.
        <Cite source={SOURCES.KAMINSKI_LO_2014} /> That study switches assets
        once a month and does not measure stops on short trades. What the stop
        does in any case is cap the planned loss of each trade, and without that
        cap there is no size to calculate.
      </p>
    </Prose>
  </LessonSection>
)
