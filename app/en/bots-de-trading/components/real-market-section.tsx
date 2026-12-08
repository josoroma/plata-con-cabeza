import Link from 'next/link'

import { GapLab } from '@/app/en/bots-de-trading/components/gap-lab'
import { SOURCES, TERMS } from '@/app/en/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RealMarketSection = () => (
  <LessonSection
    id='mercado-real'
    title='The real market does not wait for the bot'
  >
    <Prose>
      <p>
        A bot that works well on a normal day can sell at the worst moment of an
        unusual one. Three episodes show how that happens.
      </p>
      <h3>May 6, 2010: an algorithm that did not look at the price</h3>
      <p>
        That day, the main U.S. indexes, already down more than 4%, fell another
        5% to 6% in minutes and recovered almost as fast: a{' '}
        <Term term={TERMS.CAIDA_RELAMPAGO}>flash crash</Term>. More than 20,000
        trades in more than 300 securities were executed at prices 60% or more
        away from their 2:40 p.m. prices, some at a penny or less, and were
        later cancelled.
        <Cite source={SOURCES.SEC_CFTC_2010} />
      </p>
      <p>
        The joint report by the SEC and the CFTC placed the trigger in a sale of
        75,000 E-mini futures contracts, about $4.1 billion, by a group of
        mutual funds. Its execution algorithm sold 9% of the previous minute’s
        volume without regard to price or time, and in about 20 minutes it
        finished a sale of the same size that had previously taken more than
        five hours. Market orders and stop orders were executed against stub
        quotes, placed at absurd prices, and the report concluded that, under
        stress, high volume is not necessarily a reliable sign of liquidity. A
        five-second pause in the futures market let the pressure ease, and
        prices stabilised when trading resumed.
        <Cite source={SOURCES.SEC_CFTC_2010} />
      </p>
      <h3>
        August 24, 2015: almost one in five exchange-traded products fell 20% or
        more
      </h3>
      <p>
        That Monday, the SPY ETF opened 5.2% below the previous close and
        reached −7.8% at 9:35 a.m. There were 1,278{' '}
        <Term term={TERMS.PAUSA}>trading pauses</Term>, 1,058 of them in
        exchange-traded products such as ETFs, and 19.2% of all exchange-traded
        products fell 20% or more, against 4.7% of corporate stocks.
        <Cite source={SOURCES.SEC_AGOSTO_2015} />
      </p>
      <p>
        A <Term term={TERMS.ORDEN_STOP}>stop order</Term> becomes a{' '}
        <Term term={TERMS.ORDEN_A_MERCADO}>market order</Term> when the price
        touches its level, and it is executed at whatever price there is, even
        if it is far lower. On November 16, 2015, the NYSE announced that,
        subject to a filing with the SEC, it would stop accepting new stop
        orders from February 26, 2016; the notice gives no reason.
        <Cite source={SOURCES.NYSE_STOPS_2015} /> A{' '}
        <Term term={TERMS.ORDEN_STOP_LIMITE}>stop-limit order</Term> becomes a{' '}
        <Term term={TERMS.ORDEN_LIMITE}>limit order</Term>: it does not sell
        below the limit and, for that reason, it may not sell at all. The{' '}
        <Link href='/en/estrategias#ordenes'>Trading strategies</Link> lesson
        explains each type of order.
      </p>
    </Prose>
    <GapLab />
    <Prose>
      <h3>October 10 and 11, 2025: liquidations in a chain</h3>
      <p>
        In crypto, the same mechanism combines with{' '}
        <Term term={TERMS.APALANCAMIENTO}>leverage</Term>. Between October 10
        and 11, 2025, after a U.S. threat of 100% tariffs on China, more than
        $19 billion in leveraged positions were liquidated in about a day,
        according to an analysis by FTI Consulting. The depth of bitcoin’s order
        book at the best prices fell more than 90% on major platforms, and the{' '}
        <Term term={TERMS.STABLECOIN}>stablecoin</Term> USDe traded on Binance
        about 35% below a dollar while it stayed near a dollar on other
        platforms. The margin systems used each platform’s own price, so some
        accounts suffered a{' '}
        <Term term={TERMS.LIQUIDACION_FORZOSA}>forced liquidation</Term> because
        of that local price, and the frozen screens of some platforms kept their
        clients from managing their risk.
        <Cite source={SOURCES.FTI_2025} />
      </p>
      <p>
        Binance paid about $283 million, mostly to users who held as collateral
        the assets that drifted away from their price, and old limit orders,
        some from 2019, were executed during the crash, according to The Block.
        <Cite source={SOURCES.THE_BLOCK_2025} /> These figures come from a
        consulting firm and the press, and there is no regulator’s report among
        the sources, so they are approximate.
      </p>
      <p>
        With a stop, the sale goes through even at a bad price; with a
        stop-limit, the price is protected even if the sale does not go through.
        Neither one protects a leveraged position on a platform that stops
        responding.
      </p>
    </Prose>
  </LessonSection>
)
