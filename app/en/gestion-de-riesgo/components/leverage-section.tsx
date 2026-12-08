import { LeverageLab } from '@/app/en/gestion-de-riesgo/components/leverage-lab'
import {
  CFD_LOSS_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/en/gestion-de-riesgo/constants'
import { cfdLossRows } from '@/app/en/gestion-de-riesgo/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LeverageSection = () => (
  <LessonSection id='apalancamiento' title='Leverage brings liquidation closer'>
    <Prose>
      <p>
        With <Term term={TERMS.APALANCAMIENTO}>leverage</Term>, the platform
        lends you money to open a position larger than your deposit. At 10 to 1,
        $1,000 of your own moves a $10,000 position: if the price rises 1%, the
        account makes $100, 10% of the deposit, and if it falls 10%, the deposit
        is gone. The position size is calculated the same way as without a loan,
        with the distance to the stop applied to the whole position. The
        difference is that now the platform is also watching the account.
      </p>
      <p>
        Your own money backing the position is the{' '}
        <Term term={TERMS.MARGEN}>margin</Term>, and while the position stays
        open the platform requires you to keep a minimum. If a loss takes the
        account below that minimum, the{' '}
        <Term term={TERMS.LLAMADA_DE_MARGEN}>margin call</Term> comes: you have
        to deposit more or reduce the position. If that does not happen in time,
        the platform closes the position without waiting for the client, at
        whatever price there is at that moment. That close is a{' '}
        <Term term={TERMS.LIQUIDACION_FORZOSA}>forced liquidation</Term>.
      </p>
      <p>
        In the United States, as of December 6, 2026, FINRA Rule 4210 requires
        minimum equity of $2,000 to buy on margin and a maintenance margin of
        25% of the market value of what was bought, and each broker can require
        more.
        <Cite source={SOURCES.FINRA_4210} /> If you buy half with borrowed
        money, the margin call comes when the price falls about 33%.
      </p>
      <p>
        With <Term term={TERMS.CFD}>CFDs</Term> the leverage can be much higher.
        In 2018, the European securities authority, ESMA, capped the leverage
        that providers could give retail clients: 30 to 1 on major currency
        pairs, 20 to 1 on gold and major indices, 5 to 1 on individual stocks
        and 2 to 1 on cryptocurrencies. It also required them to close positions
        when the account’s own money falls to half the required margin, and to
        prevent clients from losing more than they deposited.
        <Cite source={SOURCES.ESMA_2018} /> At 30 to 1, that close comes with an
        adverse move of about 1.7%, and one of 3.3% takes the whole deposit.
        Those caps and that protection began as European rules, and an account
        opened from Costa Rica with a provider’s affiliate registered outside
        Europe may have neither.
      </p>
    </Prose>
    <LeverageLab />
    <Prose>
      <p>
        With the starting values, 10 to 1 and the minimum at half the margin,
        the margin call should have come with a fall of 5.3%, when almost half
        the deposit was still left. The gap before session 14 took the price
        from 2.4% to 8.8% below the entry in a single jump, and the platform
        sold there, with 12% of the deposit left. At 20 to 1, the same gap
        leaves the account negative, and without negative balance protection
        that difference is a debt to the platform.
      </p>
      <p>
        The regulators that reviewed the accounts of retail CFD and forex
        clients found that most of them lost. In France, the AMF followed 14,799
        active clients between 2009 and 2012: more than 89% lost money over the
        four years combined, and among those who traded in all four years the
        share losing money rose from 82% to about 88%.
        <Cite source={SOURCES.AMF_2014} /> In Spain, of the 142 million euros
        that CFD clients lost between January 2015 and September 2016, 90
        million were commissions and other costs.
        <Cite source={SOURCES.CNMV_2017} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='How many CFD and forex clients lost money'
      caption={
        <>
          The periods and samples differ, so the figures do not compare one to
          one. The providers’ warnings refer to their own retail clients.
          <Cite source={SOURCES.ESMA_2018} />
          <Cite source={SOURCES.AMF_2014} />
          <Cite source={SOURCES.FCA_2016} />
          <Cite source={SOURCES.CNMV_2017} />
          <Cite source={SOURCES.SAXO_WARNING} />
          <Cite source={SOURCES.CMC_WARNING} />
          <Cite source={SOURCES.IG_CHARGES} />
          <Cite source={SOURCES.XTB_WARNING} />
        </>
      }
    >
      <CompareTable
        caption='Share of retail CFD and forex clients that lost money, according to regulators and providers'
        rowHeader='Where'
        columns={CFD_LOSS_COLUMNS}
        rows={cfdLossRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        The caps reduced the losses, although most clients kept losing. In
        Australia, in the six months after an ASIC order with leverage caps
        between 30 to 1 and 2 to 1, margin close-out and negative balance
        protection, the net losses of retail clients fell 91%, from 372 million
        to 33 million Australian dollars per quarter. The earlier period
        included the most turbulent quarters of the start of the pandemic.
        <Cite source={SOURCES.ASIC_2022} /> In the United States, the cap placed
        on retail forex leverage in 2010 cut the losses of those who traded with
        higher leverage by about 40%.
        <Cite source={SOURCES.HEIMER_SIMSEK_2019} />
      </p>
      <p>
        Leveraged exchange-traded funds have a different problem: they aim for
        twice or three times the move of a single day and reset every day. FINRA
        shows it with an index that goes from 100 to 90 and then to 99, a 1%
        drop over two days. A fund that aims for twice the daily move goes from
        100 to 80 and then to 96: it falls 4%, even though it met its objective
        on both days.
        <Cite source={SOURCES.FINRA_APALANCADOS} />
      </p>
      <p>
        What you lose trading has no insurance. As of December 6, 2026, SIPC
        protects up to $500,000 per client, of which $250,000 can be cash, when
        a US member broker fails and its clients’ assets are missing, and it
        does not require the client to live in that country. It does not cover
        price falls or forex trades.
        <Cite source={SOURCES.SIPC} />
      </p>
    </Prose>
  </LessonSection>
)
