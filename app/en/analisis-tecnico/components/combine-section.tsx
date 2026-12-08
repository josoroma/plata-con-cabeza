import { TOOL_COLUMNS, TOOL_ROWS } from '@/app/en/analisis-tecnico/constants'
import {
  redundancyCaption,
  redundancyScene,
} from '@/app/en/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const CombineSection = () => (
  <LessonSection
    id='combinar'
    title='More indicators do not give more information'
  >
    <Prose>
      <p>
        Putting three oscillators on the same chart seems to add up opinions.
        All three are calculated from the same closes, so most of the time they
        say the same thing.
      </p>
    </Prose>
    <CandleFigure
      title='Three oscillators on the same series'
      scenario={redundancyScene()}
      label='Candlestick chart of a sideways series with three panels below: RSI, stochastic and MACD. All three rise and fall at almost the same time.'
      height={200}
      caption={redundancyCaption()}
    />
    <Prose>
      <p>
        The MACD is another way of drawing a moving average crossover. When it
        goes above zero, the 12-session exponential average has just crossed
        above the 26-session one. Adding it to a moving average crossover
        repeats the same signal in a different drawing.
      </p>
      <p>
        What does add information is answering different questions. The table
        sorts the tools by the question they answer and the market where they
        fail.
      </p>
    </Prose>
    <FigureFrame kind='Comparison' title='One tool per question'>
      <CompareTable
        caption='Technical analysis tools by the question they answer and when they fail'
        rowHeader='Question'
        columns={TOOL_COLUMNS}
        rows={TOOL_ROWS}
      />
    </FigureFrame>
    <Callout title='A complete reading'>
      <p>
        A reading that uses one tool per question could sound like this: “The
        series is making higher highs and lows. The price came back to the old
        resistance at 104 on low volume and the RSI dropped from 70 to 55. If it
        closes below 103.50, the idea is ruled out.” It says which way, in what
        place, with how much strength and with how much backing, and what would
        invalidate it. It does not say how much the price will rise.
      </p>
    </Callout>
  </LessonSection>
)
