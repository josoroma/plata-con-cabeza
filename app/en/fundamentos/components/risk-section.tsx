import { RiskKindsTable } from '@/app/en/fundamentos/components/risk-kinds-table'
import { RiskReturnTable } from '@/app/en/fundamentos/components/risk-return-table'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { riskFacts } from '@/app/en/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RiskSection = () => {
  const facts = riskFacts()

  return (
    <LessonSection id='riesgo' title='Return is paid for with risk'>
      <Prose>
        <p>
          From {facts.period}, US Treasury bills, three-month loans to that
          country’s government, returned {facts.billsNominal} a year in dollars
          and did not close a single year in the red. The S&amp;P 500, with
          dividends reinvested, returned {facts.stocksNominal} a year, but it
          closed in the red in {facts.stocksLosing} of those {facts.years}{' '}
          years, and in {facts.stocksWorstYear} it lost {facts.stocksWorst}.
          <Cite source={SOURCES.DAMODARAN} />
          <Cite source={SOURCES.SP500_TR} /> The difference in return was the
          payment for putting up with{' '}
          <Term term={TERMS.VOLATILIDAD}>volatility</Term>, how much returns
          rise and fall from one year to the next.
        </p>
        <p>
          More risk does not guarantee more return. Emerging-market stocks had a
          volatility of {facts.emergingVolatility}, against{' '}
          {facts.stocksVolatility} for the S&amp;P 500, and over the same period
          they returned less: {facts.emergingNominal} a year.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </p>
      </Prose>
      <RiskReturnTable />
      <Prose>
        <p>
          Volatility is only one of the forms risk takes. For someone saving in
          Costa Rica there are five others that can weigh as much or more.
        </p>
      </Prose>
      <RiskKindsTable />
      <Prose>
        <p>
          With a CDP or a savings account, the risk that weighs most is{' '}
          <Term term={TERMS.RIESGO_DE_CONTRAPARTE}>counterparty risk</Term>:
          that the institution cannot give the money back. The FGD (the deposit
          guarantee fund) covers up to {facts.fgdLimit} per person and per
          institution, whatever the currency, and only the amount deposited, not
          the interest. As of {facts.fgdEntitiesAsOf}, the Central Bank’s list
          had {facts.fgdEntities} institutions that pay into the fund, among
          them banks, finance companies and savings and credit cooperatives; the
          mutuales (housing savings and loan associations) are not on it.
          <Cite source={SOURCES.BCCR_FGD} /> Coverage began in {facts.fgdSince}{' '}
          and does not include securities or investment funds.
          <Cite source={SOURCES.OBSERVADOR_FGD_2021} /> The state-owned
          commercial banks, BCR and Banco Nacional, also have a State guarantee.
          <Cite source={SOURCES.FINANCIERO_FGD} />
        </p>
      </Prose>
      <Callout tone='dato' title='What happened in 2024'>
        <p>
          Coopeservidores was taken over by regulators on {facts.coopIntervened}
          . Savers with up to {facts.fgdLimit}, {facts.coopCovered} of its
          customers, got everything back, but the payments began on{' '}
          {facts.coopRefunds}, three and a half months later.
          <Cite source={SOURCES.FINANCIERO_COOPESERVIDORES} /> The{' '}
          {facts.coopExcessDepositors} savers who had more than the cap
          recovered {facts.coopExcessRecovered} of what went over{' '}
          {facts.fgdLimit}, and what was not recovered added up to{' '}
          {facts.coopUnrecovered}.
          <Cite source={SOURCES.SEMANARIO_COOPESERVIDORES} />
        </p>
        <p>
          Desyfin was taken over by regulators on {facts.desyfinIntervened}. Its{' '}
          {facts.desyfinCovered} savers with up to {facts.fgdLimit} received
          their money on {facts.desyfinPaid}, a year later, and the{' '}
          {facts.desyfinExcessDepositors} who had more than the cap received{' '}
          {facts.desyfinFirstPayment} of the excess in a first payment.
          <Cite source={SOURCES.FINANCIERO_DESYFIN} />
        </p>
      </Callout>
      <Prose>
        <p>
          Rates vary from one institution to another. At the end of{' '}
          {facts.netPeriod}, the average net deposit rate in colones was{' '}
          {facts.netCooperatives} at cooperatives and {facts.netBanks} at public
          and private banks.
          <Cite source={SOURCES.FINANCIERO_CDP_COLONES} /> A rate above the
          average is a reason to check who the counterparty is and how far the
          guarantee goes.
        </p>
      </Prose>
    </LessonSection>
  )
}
