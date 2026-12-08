import { TradingDesk } from '@/app/en/simulador/components/trading-desk'
import { TERMS } from '@/app/en/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SimulatorSection = () => (
  <LessonSection
    id='simulador'
    title='You decide on the closed candle and enter on the next one'
  >
    <Prose>
      <p>
        Each market in the simulator has 160 candles. The first 40 are already
        on screen and the other 120 are uncovered at your own pace: “Next
        candle” shows one more and “Advance 5” shows five, unless one of them
        closes your position, because it stops there so you can see what
        happened. Whatever lies to the right of the last candle is not on the
        screen until you ask for it.
      </p>
      <p>
        You choose the market above. There are five with names, and “Surprise”
        takes one without telling you which until the last candle. The account
        starts with $10,000 of play money and carries over from one market to
        the next with whatever you have won or lost.
      </p>
      <p>
        You build the order with the last closed candle, and the simulator
        executes it as a <Term term={TERMS.ORDEN_A_MERCADO}>market order</Term>{' '}
        at the open of the next candle, which you have not seen yet. To that
        price the simulator adds, on a buy, or subtracts, on a short sale,{' '}
        <Term term={TERMS.DESLIZAMIENTO}>slippage</Term> of $0.03 per share.
        Each order, entry or exit, pays $1 in commission.
      </p>
      <p>
        Besides the side, the order carries a stop and, if you want, a target,
        both measured from the last close. The{' '}
        <Term term={TERMS.TAMANO}>position size</Term> comes from the
        calculation in the risk management lesson: the allowed risk in dollars
        divided by the risk per share. The “How the size is worked out” table
        does the division step by step before you send the order, and the chart
        draws the planned stop and target.
      </p>
      <p>
        With the position open, the simulator checks the full range of each new
        candle. If it reaches the stop, the position closes there with slippage
        against you; if it reaches the target, it closes at the target. If a
        candle touches both, the position exits at the stop, because with four
        prices per candle there is no way to know which one came first. The
        expensive case is the <Term term={TERMS.HUECO}>gap</Term>: the candle
        opens beyond the stop, nobody traded at the stop price and the{' '}
        <Term term={TERMS.ORDEN_STOP}>stop order</Term> executes at that open.
        That trade loses more than 1R.
      </p>
      <p>
        Below the chart, the panel shows the account value, the free cash, the
        position, the unrealised result and the open risk, in dollars and in R.
        With a position open you can raise or lower the stop, move it to the
        entry, remove the target or close at the next open. The session is saved
        in this browser: if you close the page, you will find it where you left
        it.
      </p>
    </Prose>
    <TradingDesk />
    <Callout tone='cuidado' title='The stop that gets moved'>
      <p>
        Moving the stop farther away when the price gets close to it turns a 1R
        loss into a 2R or 3R loss, and a single one of those wipes out several
        gains. The simulator lets you do it and records it: the journal keeps
        the highest risk each trade had, and the session summary points it out.
      </p>
    </Callout>
  </LessonSection>
)
