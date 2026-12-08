import Link from 'next/link'

import { TurnoverLab } from '@/app/en/backtesting/components/turnover-lab'
import { COST_COLUMNS, SOURCES, TERMS } from '@/app/en/backtesting/constants'
import { costsView } from '@/app/en/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const { facts, rows } = costsView()

  return (
    <LessonSection
      id='costos'
      title='Every round trip pays a toll, and turnover multiplies it'
    >
      <Prose>
        <p>
          Several testers start with costs at zero: the backtesting.py library
          sets commission and spread to zero by default,
          <Cite source={SOURCES.BACKTESTING_PY} /> the TradingView tester
          applies no commission unless the user sets one,
          <Cite source={SOURCES.TV_STRATEGIES} /> and the pips mode of
          MetaTrader 5 leaves out commissions and swaps, the charge for holding
          a position open overnight.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          Besides the commission, every order pays the{' '}
          <Term term={TERMS.DIFERENCIAL}>bid-ask spread</Term> and{' '}
          <Term term={TERMS.DESLIZAMIENTO}>slippage</Term>, the distance between
          the price the test assumed and the one actually obtained. A large
          order also moves the price against itself; with a small account and a
          heavily traded fund, that impact is barely noticeable.
        </p>
        <p>
          Those costs are paid on every round trip, so portfolio{' '}
          <Term term={TERMS.ROTACION}>turnover</Term> decides how much of the
          edge is left. Novy-Marx and Velikov studied 23 stock market anomalies,
          return patterns that academic research had found. In the typical
          strategies, a full round trip cost more than 0.5% on average.
          Rebalancing once a year usually cost less than 0.1% a month. Medium
          turnover, from 14% to 35% a month on each side of the portfolio (what
          was bought and what was sold short), cost from 0.2% to 0.57% a month,
          often more than half of the gross profit. Above 90% turnover a month,
          in strategies built without regard to costs, the cost always exceeded
          1% a month. Only two strategies with monthly turnover above 50% kept
          producing significant profits after costs.
          <Cite source={SOURCES.NMV_2014} />
        </p>
        <p>
          A turnover of 50% a month is equivalent to replacing the whole
          portfolio about {facts.halfMonthlyTrips} times a year. Among the
          simple fixes, the most effective one the authors found was to require
          a stronger signal to open a position than to keep it, so that the
          portfolio turns over less.
          <Cite source={SOURCES.NMV_2014} /> In technical rules, Bajgrowicz and
          Scaillet found that low transaction costs were enough to wipe out the
          performance of the rules they studied on the Dow Jones, even in
          sample.
          <Cite source={SOURCES.BAJGROWICZ_2012} />
        </p>
        <p>
          The lab does the simple arithmetic. Each round trip buys and sells the
          whole account, so it pays two commissions and twice the per-order cost
          of spread and slippage. The gross edge is an assumption: try the one
          you think your rule has, and compare it with the edge that is left
          after paying.
        </p>
      </Prose>
      <TurnoverLab />
      <Prose>
        <p>
          From Costa Rica there are costs that a backtest in dollars does not
          see. On {facts.bankDate}, Banco Nacional and Banco de Costa Rica sold
          the dollar at about {facts.bankSell} and bought it at about{' '}
          {facts.bankBuy}, according to the exchange rates published by El
          Observador.
          <Cite source={SOURCES.OBSERVADOR_FX} /> Converting colones to dollars
          and back cost about {facts.fxRoundTrip}. At Interactive Brokers, as of{' '}
          {facts.ibkrDate}, the minimum commission on the fixed-price plan was{' '}
          {facts.minimum} per order, {facts.minimumShare} of a{' '}
          {facts.smallOrder} order.
          <Cite source={SOURCES.IBKR_COMMISSIONS} /> By contrast, the median
          spread of IVV, a large fund that tracks the S&amp;P 500, was{' '}
          {facts.ivv} as of {facts.spreadDate}.
          <Cite source={SOURCES.ISHARES_IVV} /> With those figures, going from
          colones to dollars and back cost about {facts.fxTimes} times what it
          cost to buy and sell IVV through its spread. The{' '}
          <Link href='/en/costa-rica#moneda'>Costa Rica</Link> lesson explains
          how the exchange rate enters the result, and the{' '}
          <Link href='/en/etfs#costos'>exchange-traded funds</Link> lesson
          covers the costs of a fund.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='What it costs to trade from Costa Rica, in December 2026 figures'
        caption={
          <>
            Exchange rate from El Observador, a press report, because the
            Central Bank’s table did not open;
            <Cite source={SOURCES.OBSERVADOR_FX} /> Interactive Brokers
            commissions,
            <Cite source={SOURCES.IBKR_COMMISSIONS} /> iShares spreads for IVV
            <Cite source={SOURCES.ISHARES_IVV} /> and ILF,
            <Cite source={SOURCES.ISHARES_ILF} /> and Binance
            <Cite source={SOURCES.BINANCE_FEES} /> and Kraken fees.
            <Cite source={SOURCES.KRAKEN_FEES} /> Each cost is counted
            differently, so they cannot simply be added up. The table compares
            costs; it does not recommend where to trade.
          </>
        }
      >
        <CompareTable
          caption='Costs of trading from Costa Rica in December 2026'
          rowHeader='Cost'
          columns={COST_COLUMNS}
          rows={rows}
        />
      </FigureFrame>
    </LessonSection>
  )
}
