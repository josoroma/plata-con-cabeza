import { RsiLab } from '@/app/en/analisis-tecnico/components/rsi-lab'
import { TERMS } from '@/app/en/analisis-tecnico/constants'
import {
  divergenceCaption,
  divergenceScene,
} from '@/app/en/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OscillatorsSection = () => (
  <LessonSection id='osciladores' title='Oscillators measure speed'>
    <Prose>
      <p>
        An <Term term={TERMS.OSCILADOR}>oscillator</Term> is drawn in a separate
        panel, below the price, and moves between two limits or around a centre
        line. These three usually come on platforms with the settings given
        here:
      </p>
      <ul>
        <li>
          The 14-session <Term term={TERMS.RSI}>RSI</Term> compares the size of
          recent rises and falls, on a scale from 0 to 100. Above 70 it is
          called <Term term={TERMS.SOBRECOMPRA}>overbought</Term>; below 30,
          oversold.
        </li>
        <li>
          The 14-session <Term term={TERMS.ESTOCASTICO}>stochastic</Term> shows
          where the close landed within the range between the recent high and
          low. Its usual marks are 80 and 20.
        </li>
        <li>
          The <Term term={TERMS.MACD}>MACD</Term> subtracts a 26-session
          exponential average from a 12-session one and draws, beside it, a
          9-session average of that difference, which serves as a signal line.
        </li>
      </ul>
      <p>
        The word overbought invites confusion. An RSI of 75 says that recent
        rises were much larger than the falls. It says nothing about whether the
        asset is expensive, because the indicator knows nothing of its earnings,
        its dividends or its debts. In a strong trend, the RSI can spend weeks
        above 70 while the price keeps rising. In a range, those same readings
        tend to coincide with the ceiling.
      </p>
    </Prose>
    <RsiLab />
    <Prose>
      <p>
        A <Term term={TERMS.DIVERGENCIA}>divergence</Term> appears when the
        price makes a higher high and the oscillator a lower one: the rise goes
        on, with less strength. Sometimes the price turns around afterwards.
        Other times the divergence repeats two or three times and the rise
        continues.
      </p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='A divergence followed by a fall'
        scenario={divergenceScene('giro')}
        label='Candlestick chart with the RSI below: the price makes a second high above the first while the RSI makes a lower one. Then the price falls.'
        height={220}
        caption={divergenceCaption('giro')}
      />
      <CandleFigure
        title='Two divergences, and the rise goes on'
        scenario={divergenceScene('continua')}
        label='Candlestick chart with the RSI below: the price makes three higher and higher highs while the RSI makes three lower and lower ones. Then the price keeps rising.'
        height={220}
        caption={divergenceCaption('continua')}
      />
    </div>
    <Prose>
      <p>
        An example of a divergence on a real chart was almost always picked
        after knowing how it ended. To find out what the signal is worth, you
        have to count every divergence in a series, including the ones that
        anticipated nothing.
      </p>
    </Prose>
  </LessonSection>
)
