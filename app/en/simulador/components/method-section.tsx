import { TERMS } from '@/app/en/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MethodSection = () => (
  <LessonSection
    id='metodo'
    title='One rule at a time, written before you enter'
  >
    <Prose>
      <p>
        A hundred trades, each made with a different idea, leave a balance and
        no lesson: when the balance drops, nobody knows which of the ideas
        failed. Practice that works looks more like an experiment. It holds
        almost everything fixed and changes one thing at a time.
      </p>
      <p>
        To get real use out of{' '}
        <Term term={TERMS.OPERAR_EN_PAPEL}>paper trading</Term>, three things
        stay fixed during a practice run: the kind of entry, the written rule
        that triggers it and the risk per trade.
      </p>
      <p>
        Pick one kind of entry from the earlier lessons and stay with it for at
        least twenty trades. The simulator’s “Entry plan” selector offers four:
        follow the trend, trade a breakout, wait for mean reversion or enter on
        a candlestick pattern. The fifth option, “No plan”, is there so the
        journal can show what impulse entries leave behind.
      </p>
      <p>
        Before you send each order, write one line: what you saw, where the stop
        goes and why there, and how much you are going to risk. If you cannot
        write it, there is no trade yet. That line is what lets you review
        later: the journal will tell you whether the entries that met the rule
        made money on these candles.
      </p>
      <p>
        The risk is set as a percentage of the account, for example 1%, and it
        does not change from one trade to the next. With a fixed risk, every
        result is measured in the same unit, R, which is what you lose if the
        stop is hit. A trade that hits the stop leaves about −1R and one that
        makes twice what it risked leaves +2R, whatever the share price or the
        size of the account.
      </p>
    </Prose>
    <Callout tone='idea' title='The line that goes before each order'>
      <p>
        “Buying: the price closed above the 20-candle average after three
        candles of pullback. Stop below the low of the last ten candles. Target
        at 2R. Risk: 1%.”
      </p>
      <p>
        A sentence like that can be checked. Anyone who looks at the chart knows
        whether it held or not, and so will you, twenty trades later.
      </p>
    </Callout>
  </LessonSection>
)
