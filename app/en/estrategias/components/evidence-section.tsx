import {
  EVIDENCE_COLUMNS,
  EVIDENCE_ROWS,
  SOURCES,
} from '@/app/en/estrategias/constants'
import { evidenceFacts } from '@/app/en/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EvidenceSection = () => {
  const facts = evidenceFacts()

  return (
    <LessonSection id='evidencia' title='Most short-term traders lose money'>
      <Prose>
        <p>
          Studies with complete data from real accounts show how short-term
          traders did, without relying on testimonials or screenshots. The table
          brings together three countries and the figure European regulators
          found for CFDs.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='How short-term traders did'
        caption={
          <>
            Sources: Barber and colleagues for Taiwan,
            <Cite source={SOURCES.BARBER_2014} /> Chague and colleagues for
            Brazil,
            <Cite source={SOURCES.CHAGUE_2020} /> SEBI for India
            <Cite source={SOURCES.SEBI_2026} /> and ESMA for the European Union.
            <Cite source={SOURCES.ESMA_2018} /> Each study measures a different
            period, product and definition of loss, so the figures cannot be
            compared one to one.
          </>
        }
      >
        <CompareTable
          caption='Results of short-term traders according to studies with complete account data'
          rowHeader='Where'
          columns={EVIDENCE_COLUMNS}
          rows={EVIDENCE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Practice did not improve the share. In Brazil, among those who kept
          going for at least 300 sessions there were no signs of learning, and
          only 0.4% earned more than a bank teller’s salary.
          <Cite source={SOURCES.CHAGUE_2020} /> In India, between{' '}
          {facts.repeatLow} and {facts.repeatHigh} of those who had lost in each
          of the two previous years lost again. The share of losers rose from
          about 91% among those in their first year of trading to more than 95%
          among those with four or more years in a row.
          <Cite source={SOURCES.SEBI_2026} />
        </p>
        <p>
          A minority does make money. In Taiwan, the 500 day traders with the
          best results each year earned an average of {facts.topDaily} a day
          after commissions the following year. Those who made money reliably
          were fewer than 1% of the total.
          <Cite source={SOURCES.BARBER_2014} /> The testimonial of someone who
          wins can be true and still say nothing about the probability of being
          in that group.
        </p>
        <p>
          CFDs and retail forex are traded with leverage. Since 2018, European
          regulators have required CFD providers to show what percentage of
          their retail accounts lose money.
          <Cite source={SOURCES.ESMA_2018} /> As of December 6, 2026, that
          warning said {facts.ig} on IG’s UK site,
          <Cite source={SOURCES.IG_CHARGES} /> {facts.cmc} on CMC Markets’ site
          <Cite source={SOURCES.CMC_WARNING} /> and {facts.saxo} on Saxo’s,
          <Cite source={SOURCES.SAXO_WARNING} /> and {facts.xtb} on XTB’s UK
          site.
          <Cite source={SOURCES.XTB_WARNING} /> That percentage measures
          accounts that lost money and says nothing about the probability of
          getting a single trade right.
        </p>
        <p>
          When ESMA imposed those rules, the national regulators’ analyses found
          that between 74% and 89% of retail CFD accounts usually lost money.
          The measures capped leverage, from 30 to 1 for major currency pairs
          down to 2 to 1 for cryptocurrencies, required positions to be closed
          when the account falls to half the required margin and banned a client
          from losing more than they have in the account.
          <Cite source={SOURCES.ESMA_2018} /> Three of the four warnings from
          December 2026 fall below that range, and in all four most accounts
          lose. Those protections are for retail clients in Europe. Anyone who
          opens an account from Costa Rica has to check which company in the
          group holds the account and which regulator supervises it, because the
          conditions may be different.
        </p>
        <p>
          In Spain, the CNMV found that between January 2015 and September 2016,{' '}
          {facts.cnmvShare} of CFD clients lost money. Together they lost{' '}
          {facts.cnmvLosses} million euros, and {facts.cnmvCosts} million of
          that figure were commissions and other costs.
          <Cite source={SOURCES.CNMV_2017} /> The cost of trading was{' '}
          {facts.cnmvCostShare} of the loss.
        </p>
      </Prose>
      <Callout tone='tico' title='What SUGEVAL supervises and what it does not'>
        <p>
          As of December 6, 2026, the 2018 warning about forex from the
          Superintendencia General de Valores (SUGEVAL, Costa Rica’s securities
          regulator) was still published: offers to invest in currencies fall
          outside its supervision, some turned out to be fraudulent, and the
          ways to get the money back lie beyond the reach of Costa Rican
          supervisors and, often, outside the country.
          <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> In 2021 it warned about
          education platforms that might be taking in the public’s savings
          without regulation or supervision.
          <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} />
        </p>
        <p>
          Its investor alerts page lists entities that claim to operate in or
          from Costa Rica without being registered in the Registro Nacional de
          Valores e Intermediarios (the national register of securities and
          intermediaries). SUGEVAL does not supervise them, and on December 6,
          2026, the list included several that present themselves as trading
          academies.
          <Cite source={SOURCES.SUGEVAL_ALERTAS} /> Being on the list means not
          being registered, not a proven fraud, and not being on it does not
          prove that an entity is authorised either. Before you pay for a course
          or deposit money on a platform, look it up in the Registro and on that
          list.
        </p>
      </Callout>
    </LessonSection>
  )
}
