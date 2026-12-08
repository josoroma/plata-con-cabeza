import Link from 'next/link'

import { CiteList } from '@/app/(es)/bots-de-trading/components/cite-list'
import {
  PLATFORM_COLUMNS,
  PLATFORM_ROWS,
  PLATFORM_SOURCES,
  SOURCES,
  TERMS,
} from '@/app/en/bots-de-trading/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AccessSection = () => (
  <LessonSection
    id='acceso'
    title='From Costa Rica, the way in is the API of a broker or a crypto platform'
  >
    <Prose>
      <p>
        For a bot, “available in Costa Rica” means three questions: whether the
        platform opens accounts for residents of the country, whether its API is
        open to that type of account and whether it has a practice environment.
      </p>
      <p>
        Inside the country, the answer to the second question was no. As of
        December 7, 2026, a search found no{' '}
        <Term term={TERMS.PUESTO_DE_BOLSA}>puesto de bolsa</Term> (a licensed
        Costa Rican brokerage firm) that offered its clients an API or an
        automatic way to send orders, and no API from the Bolsa Nacional de
        Valores (Costa Rica’s stock exchange) for the public. The local
        investment apps of 2026 allocate a portfolio inside the app itself, with
        no entry point for programs.
        <Cite source={SOURCES.FINANCIERO_APPS} /> There would not be much to
        trade either: in September 2026, stocks added up to about ₡20 million
        for the whole month on that exchange.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} />
      </p>
      <p>
        Abroad, among the U.S. stock brokers reviewed, only Interactive Brokers
        confirmed on its page that it accepts Costa Rican residents: as of
        December 6, 2026, the country appeared on its list for opening accounts.
        <Cite source={SOURCES.IBKR_PAISES} /> Its API sets conditions that the
        bot has to meet:
      </p>
      <ul>
        <li>
          an open, funded IBKR Pro account, and the TWS platform or IB Gateway
          open on the bot’s machine;
          <Cite source={SOURCES.IBKR_API_REQUISITOS} />
        </li>
        <li>
          a paper account that opens after the real account is approved and
          funded, and whose fills, the company warns, may differ from real ones;
          <Cite source={SOURCES.IBKR_API_LIMITACIONES} />
        </li>
        <li>
          <Term term={TERMS.DOS_FACTORES}>two-factor authentication</Term> for
          all its users, with only some methods accepted by the API;
          <Cite source={SOURCES.IBKR_API_2FA} />
        </li>
        <li>
          a maximum request rate: 50 per second with the 100 market data lines
          the account comes with by default. Above that rate, the platform
          delays the requests or, if the option to reject them is switched on,
          cuts the session after three violations;
          <Cite source={SOURCES.IBKR_API_RITMO} />
        </li>
        <li>
          a single session per user at a time across all its platforms, and 10
          requests per second on its Web API.
          <Cite source={SOURCES.IBKR_WEB_API} />
        </li>
      </ul>
      <p>
        Alpaca opens paper-only accounts to anyone with an email, in any
        country, with $100,000 in play money.
        <Cite source={SOURCES.ALPACA_PAPEL} /> For the real account, its country
        article, from February 2026, named none and asked readers to write to
        support, so it could not be confirmed that it accepts Costa Rican
        residents.
        <Cite source={SOURCES.ALPACA_PAISES} /> As of December 7, 2026, the same
        could not be confirmed on the pages of Tradier, Schwab’s API,
        TradeStation or Saxo.
        <Cite source={SOURCES.TRADIER_2021} />
        <Cite source={SOURCES.SCHWAB_API} />
        <Cite source={SOURCES.TRADESTATION_PAISES} />
        <Cite source={SOURCES.SAXO_OPENAPI} />
      </p>
      <p>
        In crypto, the answer usually comes by exclusion: the platform publishes
        a list of countries where it does not operate, and Costa Rica is not on
        it. As of December 7, 2026, that was the case at Kraken, according to
        its list of 14 prohibited jurisdictions, updated on December 1, 2026.
        <Cite source={SOURCES.KRAKEN_PAISES} /> It was also the case at Bybit,
        with its list of October 16, 2026, and at OKX, with the one of November
        14, 2026.
        <Cite source={SOURCES.BYBIT_PAISES} />
        <Cite source={SOURCES.OKX_PAISES} /> A list like that can grow without
        notice.
      </p>
      <p>
        Binance worked in practice: on December 6, 2026 it had a peer-to-peer
        (P2P) market for USDT in colones.
        <Cite source={SOURCES.BINANCE_P2P} /> The next day, its prohibited
        countries page showed no list.
        <Cite source={SOURCES.BINANCE_PAISES} /> That same day, Coinbase
        remained unconfirmed: its identity document table included Costa Rica,
        but the same page stated that the table does not say where it offers its
        services.
        <Cite source={SOURCES.COINBASE_IDENTIDAD} /> The{' '}
        <Link href='/en/bitcoin-y-cripto#costa-rica'>Bitcoin and crypto</Link>{' '}
        lesson explains what Costa Rican law requires of these platforms.
      </p>
      <p>
        Two other platforms are not brokers. TradingView sends a{' '}
        <Term term={TERMS.WEBHOOK}>webhook</Term> when an alert is triggered: a
        notice to a server of yours, which is the one that sends the order to
        the broker. It requires two-factor authentication on the account, uses
        only ports 80 and 443, and cancels the delivery if your server takes
        more than three seconds to answer.
        <Cite source={SOURCES.TRADINGVIEW_WEBHOOKS} /> On QuantConnect, you
        write, test and trade your strategies on the company’s servers, which
        connect to brokers such as Interactive Brokers, Alpaca and Kraken; a
        broker being on its list does not mean it accepts Costa Rican residents.
        <Cite source={SOURCES.QUANTCONNECT} />
      </p>
      <p>
        MetaTrader 5 runs robots called{' '}
        <Term term={TERMS.EXPERT_ADVISOR}>Expert Advisors</Term>, which you can
        program, buy or rent. MetaQuotes, the company that makes it, states that
        it sells software and does not provide investment services: the account
        comes from a broker.
        <Cite source={SOURCES.METAQUOTES} /> The broker decides what is traded,
        which can be <Term term={TERMS.CFD}>CFDs</Term>, and with how much{' '}
        <Term term={TERMS.APALANCAMIENTO}>leverage</Term>. The risk warnings
        that XTB, IG, CMC Markets and Saxo published on their UK sites on
        December 6, 2026 said that 78%, 70%, 69% and 61% of retail accounts lost
        money with their CFDs, in that order.
        <Cite source={SOURCES.XTB_WARNING} />
        <Cite source={SOURCES.IG_CHARGES} />
        <Cite source={SOURCES.CMC_WARNING} />
        <Cite source={SOURCES.SAXO_WARNING} /> As of December 6, 2026, XTB
        International also did not accept new clients from Costa Rica: the
        country was not on its list, in effect since March 2026.
        <Cite source={SOURCES.XTB_PAISES} /> The{' '}
        <Link href='/en/gestion-de-riesgo#apalancamiento'>risk management</Link>{' '}
        lesson shows how leverage brings liquidation closer.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='Ten ways in for a bot, as of December 7, 2026'
      caption={
        <>
          Status as of December 7, 2026 according to each platform’s page; when
          a figure is from another date, the cell gives it. “By exclusion” means
          that Costa Rica does not appear on the platform’s list of prohibited
          countries. No row is a recommendation. Sources by row:{' '}
          {PLATFORM_SOURCES.map((group) => (
            <CiteList
              key={group.id}
              label={group.label}
              sources={group.sources}
            />
          ))}
        </>
      }
    >
      <div className='overflow-x-auto'>
        <div className='min-w-[60rem]'>
          <CompareTable
            caption='Fourteen platforms, in ten rows, compared by what they trade, their API, their practice environment, whether they accept Costa Rican residents and their costs.'
            rowHeader='Platform'
            columns={PLATFORM_COLUMNS}
            rows={PLATFORM_ROWS}
          />
        </div>
      </div>
    </FigureFrame>
    <Callout tone='tico' title='Your bot lives on New York time'>
      <p>
        Costa Rica is on UTC−6 all year round.
        <Cite source={SOURCES.TIMEANDDATE_SAN_JOSE} /> New York changes its
        clocks: under its daylight saving time, from March 8 to November 1,
        2026, the NYSE’s main session, 9:30 a.m. to 4:00 p.m. there, ran from
        7:30 a.m. to 2:00 p.m. in Costa Rica, and since then it has run from
        8:30 a.m. to 3:00 p.m.
        <Cite source={SOURCES.TIMEANDDATE_NUEVA_YORK} />
        <Cite source={SOURCES.NYSE_HORARIO} /> Since neither Costa Rica nor UTC
        changes the clock, a bot that sets the session by either of them ends up
        an hour off twice a year; with New York time, it does not.
      </p>
      <p>
        With Interactive Brokers, someone also has to keep an eye on things: TWS
        and IB Gateway shut down every day at the time you set, and the weekly
        authentication cycle starts every Monday and sometimes forces a manual
        login.
        <Cite source={SOURCES.IBKR_API_REAUTENTICACION} /> Its Web API restarts
        every night around 1:00 a.m. New York time, which in winter is midnight
        in Costa Rica.
        <Cite source={SOURCES.IBKR_WEB_API} /> And a crypto bot trades around
        the clock: if it runs at your home, a power or internet outage in the
        small hours disconnects it and leaves its orders open with nobody
        watching.
      </p>
    </Callout>
  </LessonSection>
)
