import { OrderSimulator } from '@/app/en/estrategias/components/order-simulator'
import { SOURCES, TERMS } from '@/app/en/estrategias/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OrdersSection = () => (
  <LessonSection
    id='ordenes'
    title='The order type decides whether you get in and at what price'
  >
    <Prose>
      <p>
        The rule says when to get in; the order says how. With a{' '}
        <Term term={TERMS.ORDEN_MERCADO}>market order</Term> the purchase is
        certain and the price is not: it fills immediately at the best price
        available. With a <Term term={TERMS.ORDEN_LIMITE}>limit order</Term> it
        is the other way round. The price is fixed as a maximum, and the
        purchase may never happen.
      </p>
      <p>
        A <Term term={TERMS.ORDEN_STOP}>stop order</Term> waits for the price to
        reach a level and at that moment becomes a market order. It is used to
        get into a breakout, buying when the price tops a ceiling, and to get
        out of a position with the loss capped. A{' '}
        <Term term={TERMS.ORDEN_STOP_LIMITE}>stop-limit order</Term> also waits
        for the level, but when the price gets there it becomes a limit order:
        it does not pay more than the price set, even if that means not buying.
        A <Term term={TERMS.BRACKET}>bracket order</Term> sends the entry
        together with two exits, a stop loss and a target. Whichever fills first
        cancels the other.
      </p>
      <p>
        Two things separate the price you ask for from the price you get. One is
        the spread, which every order that fills immediately pays. The other is
        the <Term term={TERMS.HUECO}>gap</Term>: if a session opens far from the
        previous close, a stop order fills at the first price available, which
        can be well beyond the level set. On an entry, that jump makes the
        purchase more expensive. On an exit, it makes you lose more than the
        plan had accepted.
      </p>
      <p>
        The simulator shows the previous sessions and leaves the order in place.
        Step forward one session at a time. Try the stop order with its starting
        level, then the stop-limit with the same level and, finally, the
        bracket.
      </p>
    </Prose>
    <OrderSimulator />
    <Prose>
      <p>
        With the starting values, the stop order bought above its level, because
        the session opened with a jump. The stop-limit, with the same level,
        bought nothing and the rise went on without it. The bracket’s stop loss
        sold well below what was planned, after a downward gap. No order wins at
        everything: market and stop orders secure the fill and give up the
        price, and limit and stop-limit orders secure the price and give up the
        fill.
      </p>
      <p>
        The order type weighs on results. In Taiwan, Barber, Lee, Liu and Odean
        reviewed the complete trading history of every investor. The aggregate
        portfolio of individuals returned 3.8 percentage points less a year
        because of trading, and almost all of that loss came from aggressive
        orders, the ones that fill immediately and pay the spread.
        <Cite source={SOURCES.BARBER_2009} />
      </p>
      <p>
        Where the stops go matters too. Osler studied the order book of a large
        bank in the currency market: orders to take profits clustered at round
        numbers, and stop losses just past them. That helps explain why the
        price tends to speed up when it crosses a round number, although the
        author does not claim to have proved the cause.
        <Cite source={SOURCES.OSLER_2003} /> A stop placed just past a round
        number may fill in the middle of that fast move, with more slippage.
      </p>
    </Prose>
    <Callout title='A gap cannot be avoided for free'>
      <p>
        Some providers of{' '}
        <Term term={TERMS.CFD}>contracts for difference (CFDs)</Term> offer a
        guaranteed stop, which sells at the level set even if the price jumps.
        As of December 6, 2026, IG offered it on its UK site in exchange for a
        premium it charges if the stop is triggered.
        <Cite source={SOURCES.IG_CHARGES} /> Using a stop-limit to get out
        carries the opposite risk: if the price jumps below the limit, the order
        does not sell and the position stays open while the price keeps falling.
      </p>
    </Callout>
  </LessonSection>
)
