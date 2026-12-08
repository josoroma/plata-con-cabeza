import Link from 'next/link'

import { RunawayLab } from '@/app/en/bots-de-trading/components/runaway-lab'
import { SOURCES, TERMS } from '@/app/en/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LimitsSection = () => (
  <LessonSection
    id='limites'
    title='The limits are written before the first order'
  >
    <Prose>
      <p>
        A bot repeats a mistake at machine speed, and nobody can check each
        order in time. That is why the limits are set before it is switched on
        and written separately from the strategy, where the signal cannot get
        around them.
      </p>
      <p>
        <Term term={TERMS.CONTROLES_PREVIOS}>Pre-trade controls</Term> check
        each order before it goes out:
      </p>
      <ul>
        <li>maximum size and value per order;</li>
        <li>
          a <Term term={TERMS.COLLAR}>price collar</Term>, which rejects an
          order with a price too far from the last one;
        </li>
        <li>maximum position per asset and in total;</li>
        <li>
          maximum daily loss: when it is reached, the bot cancels what is
          pending, opens nothing new and waits for a person;
        </li>
        <li>
          a cap on orders per minute, well below the limit the broker sets;
        </li>
        <li>its own identifier for each order, against duplicates.</li>
      </ul>
      <p>
        The European rules ask for almost the same list from firms that trade
        with algorithms, and add one more item: after a certain number of
        repeated executions, the system shuts itself down until a person turns
        it back on.
        <Cite source={SOURCES.RTS_6} />
      </p>
      <p>
        On top of those controls come two mechanisms for when something goes
        beyond what was planned. The{' '}
        <Term term={TERMS.INTERRUPTOR}>kill switch</Term> cancels everything
        pending, closes the position if needed and leaves the bot switched off.
        The <Term term={TERMS.LATIDO}>heartbeat</Term> is the signal the bot
        uses to say it is still alive: if it stops arriving, someone finds out
        or the platform acts on its own. At Kraken, the bot can start a
        countdown, and if it does not renew it in time, the platform cancels all
        its open orders.
        <Cite source={SOURCES.KRAKEN_CANCELAR} />
      </p>
      <p>
        <Term term={TERMS.OPERAR_EN_PAPEL}>Paper trading</Term> before using
        real money tests the connection, the limits and the kill switch without
        risking anything, although it has its own limitations: Alpaca’s paper
        account does not simulate the impact of orders on the price,{' '}
        <Term term={TERMS.DESLIZAMIENTO}>slippage</Term> from delays, regulatory
        fees or dividends, and it fills only part of an order, at random, about
        one time in ten.
        <Cite source={SOURCES.ALPACA_PAPEL} /> The{' '}
        <Link href='/en/simulador#limites'>Trading simulator</Link> lesson goes
        over what play money does not teach.
      </p>
      <h3>Knight Capital: 45 minutes without a kill switch</h3>
      <p>
        Starting on July 27, 2012, Knight Capital, a U.S. stock market
        intermediary, installed new code in stages on the eight servers of its
        order system. A technician did not copy it to one of them, nobody
        reviewed the installation and no written procedure required a review. On
        that server, a repurposed flag woke up an old program, unused since
        2003.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
      <p>
        On August 1, when the market opened, that server turned 212 small client
        orders into millions of orders: 4 million executions in 154 different
        stocks, for more than 397 million shares, in about 45 minutes. Knight
        was left with positions it did not want, about $3.5 billion bought in 80
        stocks and $3.15 billion sold short in another 74, and lost $460
        million.
        <Cite source={SOURCES.SEC_KNIGHT_2013} />
      </p>
      <p>
        The simulator repeats the mistake on a small scale. A bot was supposed
        to buy 20 shares once, but it forgets that it already bought and repeats
        the buy every 10 seconds for an hour. Each control you switch on stops
        part of the damage.
      </p>
    </Prose>
    <RunawayLab />
    <Prose>
      <p>
        With the maximum position, the bug dies at the second buy. The order cap
        shuts the bot down in seconds, but leaves open what it already bought.
        The maximum daily loss only acts once the loss already exists, and the
        kill switch depends on you seeing the alert: with half an hour to react,
        it comes too late. On the broker’s side, the credit check rejected buys
        only when the cash ran out.
      </p>
    </Prose>
  </LessonSection>
)
