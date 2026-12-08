import { BalanceTable } from '@/app/en/portafolio/components/balance-table'
import { CurrencyLens } from '@/app/en/portafolio/components/currency-lens'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { balanceFacts } from '@/app/en/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BalanceSection = () => {
  const facts = balanceFacts()

  return (
    <LessonSection
      id='balance'
      title='You already have a portfolio, and you live in colones'
    >
      <Prose>
        <p>
          Anyone who works for a salary in Costa Rica already invests, even
          without ever having bought a share. Each month {facts.ropContribution}{' '}
          of the salary goes into the <Term term={TERMS.ROP}>ROP</Term> (Costa
          Rica’s mandatory supplementary pension scheme): the worker puts in{' '}
          {facts.ropWorker} and the employer {facts.ropEmployer}.
          <Cite source={SOURCES.ROP_LA_NACION} /> The pension fund operators
          charge {facts.ropFee} a year on the balance.
          <Cite source={SOURCES.ROP_COMISION} /> In the ten years to{' '}
          {facts.ropAsOf}, the ROP across the system returned an average of{' '}
          {facts.ropTenYears} a year, in colones and in nominal terms.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} />
        </p>
        <p>
          That fund is already a mix. In January 2026, the ROP fund of Popular
          Pensiones held {facts.popularLocal} in Costa Rican public-sector
          securities and {facts.popularAbroad} in international instruments.
          <Cite source={SOURCES.ROP_RENDIMIENTOS} /> Added to that are the
          pension from la Caja (the CCSS, Costa Rica’s social security fund),
          the home, the salary and the debts, each with its own currency and its
          own risk.
        </p>
      </Prose>
      <BalanceTable />
      <Prose>
        <p>
          The currency of the goal counts too. If the money will be spent in
          colones, the result that matters is what is left after converting back
          to colones, and the exchange rate moves in both directions. In 2018
          the dollar rose from {facts.rate2018From} to {facts.rate2018To}, about{' '}
          {facts.rate2018Rise}.
          <Cite source={SOURCES.TC_DELFINO_2018} /> On {facts.ratePeakDate} it
          reached {facts.ratePeak} on MONEX (the Central Bank of Costa Rica’s
          foreign-exchange market) and it closed 2022 at {facts.rateEnd2022}.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} /> By{' '}
          {facts.rateStart2026Date} it had fallen to {facts.rateStart2026}, and
          on {facts.rateRecentDate} it stood at {facts.rateRecent}:{' '}
          {facts.rateFallFromPeak} less than at the 2022 peak.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} />
        </p>
        <p>
          From {facts.lensFrom} to {facts.lensTo}, the S&amp;P 500 with
          dividends gained {facts.sharesRecent} in dollars.
          <Cite source={SOURCES.SP500_TR} /> For someone who bought the dollars
          at the close of 2022 and changed them back on{' '}
          {facts.rateStart2026Date}, the gain in colones was{' '}
          {facts.sharesRecentInColones}.
        </p>
      </Prose>
      <CurrencyLens />
      <Prose>
        <p>
          Debts work the same way in reverse. If the salary is in colones and
          the debt in dollars, the payment in colones rises when the dollar gets
          more expensive and falls when it gets cheaper, as in 2026. During that
          year, on average {facts.creditInDollars} of credit to the private
          sector was in foreign currency.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
      </Prose>
      <Callout tone='tico' title='The voluntary pension has its own rules'>
        As of {facts.reviewed}, article 71 of Ley 7983 (the Worker Protection
        Law) exempts a salaried worker’s contributions to a voluntary pension
        from income tax and social security charges, up to{' '}
        {facts.voluntaryExempt} of their gross monthly income. Withdrawing
        without paying back that benefit is possible from age{' '}
        {facts.voluntaryAge} and with at least {facts.voluntaryMonths} months in
        the plan; withdrawing earlier means returning the tax benefits to the
        State.
        <Cite source={SOURCES.BAC_PENSION_VOLUNTARIA} /> In January 2026,
        voluntary funds in colones charged {facts.voluntaryFee} a year on the
        balance, against {facts.ropFee} for the ROP.
        <Cite source={SOURCES.ROP_RENDIMIENTOS} /> Confirm your case with a
        professional before deciding.
      </Callout>
    </LessonSection>
  )
}
