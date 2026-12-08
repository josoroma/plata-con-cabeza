import Link from 'next/link'

import { CostLab } from '@/app/en/estrategias/components/cost-lab'
import {
  SOURCES,
  STYLE_COLUMNS,
  STYLE_ROWS,
  TERMS,
} from '@/app/en/estrategias/constants'
import { styleFacts } from '@/app/en/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StylesSection = () => {
  const facts = styleFacts()

  return (
    <LessonSection
      id='estilos'
      title='The holding period decides the time, the capital and the cost'
    >
      <Prose>
        <p>
          Trading styles differ in how long each trade lasts.{' '}
          <Term term={TERMS.SCALPING}>Scalping</Term> looks for moves of seconds
          or minutes. <Term term={TERMS.DAY_TRADING}>Day trading</Term>, or
          intraday trading, opens and closes everything within the same session.{' '}
          <Term term={TERMS.SWING}>Swing trading</Term> holds each position from
          two days to a few weeks, and{' '}
          <Term term={TERMS.POSICION}>position trading</Term> from weeks to
          months.
        </p>
        <p>
          Almost everything else depends on the holding period. It sets the{' '}
          <Term term={TERMS.TEMPORALIDAD}>timeframe</Term> of the chart you
          watch, the hours it demands, how much costs weigh and what can happen
          while the market is closed. The{' '}
          <Link href='/en/velas'>candlestick charts</Link> lesson shows how the
          drawing of the same price changes with the timeframe.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Four holding periods, four ways to trade'
        caption='Usual ranges, not official definitions. The same person can combine styles in different accounts.'
      >
        <CompareTable
          caption='Features of each trading style by how long each trade lasts'
          rowHeader='Feature'
          columns={STYLE_COLUMNS}
          rows={STYLE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Time is the first cost. To scalp or day trade US stocks you have to be
          in front of the screen during that market’s session, which in Costa
          Rica falls in office hours. A daily or weekly check, like the one
          swing or position trading needs, can be done with the market closed,
          at the price of carrying whatever happens overnight.
        </p>
        <p>
          The second cost is paid on every trade, once on the way in and again
          on the way out. There is the commission, when there is one. There is
          the <Term term={TERMS.DIFERENCIAL}>bid-ask spread</Term>: whoever buys
          immediately pays the best price at which someone is selling, which is
          always a little above the best price at which someone is buying. And
          there is <Term term={TERMS.DESLIZAMIENTO}>slippage</Term>, the
          distance between the price you expected and the one you got.
        </p>
        <p>
          As of December 6, 2026, Interactive Brokers charged {facts.perShare}{' '}
          per share on its IBKR Pro fixed-rate plan, with a minimum of{' '}
          {facts.minOrder} per order, for US stocks and ETFs.
          <Cite source={SOURCES.IBKR_COMMISSIONS} /> With small orders the
          minimum is what you pay: buying and selling {facts.exampleShares}{' '}
          shares costs {facts.exampleRoundTrip} in commissions, even though the
          per-share rate would come to only {facts.examplePerShare} per order.
          Hapi charged no commission on its Standard plan, but it did charge a
          clearing fee of {facts.clearing} on each order for whole shares.
          <Cite source={SOURCES.HAPI_FEES} />
        </p>
        <p>
          The lab adds up those costs over a year. It starts with the IBKR
          minimum commission and with an assumption for the spread and slippage.
          Move the number of trades per month and look at the return the account
          needs just to break even.
        </p>
      </Prose>
      <CostLab />
      <Prose>
        <p>
          The cost grows in a straight line with the number of trades, and
          nothing guarantees that the edge grows the same way. Barber and Odean
          studied {facts.households} households with an account at a US discount
          brokerage between 1991 and 1996. Those who traded the most earned{' '}
          {facts.activeReturn} a year, when the market returned{' '}
          {facts.marketReturn} a year over the same period, and the difference
          came mostly from the costs of trading so much.
          <Cite source={SOURCES.BARBER_ODEAN_2000} /> Commissions in those years
          were much higher than today’s. The mechanics are the same: every trade
          first has to beat its own cost.
        </p>
        <p>
          That leaves the minimum capital. In the United States, a margin
          account that FINRA’s rules flagged as a pattern day trader, because of
          its number of intraday trades, needed {facts.pdtEquity} in equity.
          Regulatory Notice 26-10 removed that designation and that minimum: the
          change applies from June 4, 2026, and brokers have until October 20,
          2027, to put it in place.
          <Cite source={SOURCES.FINRA_26_10} /> As of December 6, 2026, some
          could still be applying the old rule, so check the date on which your
          broker makes the change. Buying on margin still requires equity of{' '}
          {facts.marginEquity}.
          <Cite source={SOURCES.FINRA_4210} /> Making it easier to trade often
          does not change how things went for the people who did.
        </p>
      </Prose>
      <Callout tone='dato' title='Taxes count the trades too'>
        <p>
          As of December 6, 2026, Ley 9635 (Costa Rica’s public finance law of
          2018) taxes Costa Rican-source capital gains at {facts.capitalGains}.
          A capital loss can only be subtracted from capital gains: from those
          that paid the tax in the previous 12 months, by claiming a refund, or
          from those of the following three years.
          <Cite source={SOURCES.LEY_9635} /> The gains a person makes in an
          account with a foreign broker fall outside that tax, because Ley 10381
          defines Costa Rican source by territory.
          <Cite source={SOURCES.LEY_10381} />
        </p>
        <p>
          Bill 25.796, filed on September 22, 2026, would bring residents’
          foreign-source gains under that same tax and would not recognise
          losses on foreign assets. It was in the Comisión de Asuntos
          Hacendarios (the Legislative Assembly’s finance committee), with no
          committee report.
          <Cite source={SOURCES.EXPEDIENTE_25796} />
          <Cite source={SOURCES.KPMG_25796} /> If it passed as written, someone
          who trades often would pay tax on their gains without being able to
          subtract their losses in those accounts. The{' '}
          <Link href='/en/costa-rica'>Investing from Costa Rica</Link> lesson
          explains the full regime. Confirm your case with a professional.
        </p>
      </Callout>
    </LessonSection>
  )
}
