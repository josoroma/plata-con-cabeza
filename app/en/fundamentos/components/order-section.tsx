import { EmergencyFundLab } from '@/app/en/fundamentos/components/emergency-fund-lab'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { orderFacts } from '@/app/en/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OrderSection = () => {
  const facts = orderFacts()

  return (
    <LessonSection id='orden' title='Investing is the fourth step'>
      <Prose>
        <p>
          An investment needs time, and it only has that time if nothing forces
          you to sell it early. That is why investing comes last in a list of
          four steps:
        </p>
        <ol>
          <li>
            Spend less than you earn. Without something left over each month
            there is nothing to invest, and any unexpected expense ends up as
            debt.
          </li>
          <li>
            Pay off expensive debt, such as a card balance that is not paid in
            full each month.
          </li>
          <li>
            Have an emergency fund that you can draw on quickly and without a
            loss.
          </li>
          <li>Invest what is left over, for periods that match each goal.</li>
        </ol>
        <p>
          Debt comes first because of arithmetic. In {facts.ratesPeriod}, loans
          in colones were agreed at an average of {facts.lending} a year, and
          deposits at {facts.deposit}.
          <Cite source={SOURCES.BCCR_IMCE} /> Every colón paid toward a loan
          stops generating its interest, with a certain result. To leave more
          money than that payment, an investment would have to earn more than
          the loan’s rate year after year, and that return is not assured.
        </p>
        <p>
          The <Term term={TERMS.FONDO_DE_EMERGENCIA}>emergency fund</Term> is
          money set aside for what nobody plans: sick leave, a layoff, a car
          that breaks down. Without it, the unexpected gets paid with a card or
          by selling an investment while it is down. How many months of expenses
          to cover depends on how stable your income is and on how many people
          depend on it. Try it with your own numbers.
        </p>
      </Prose>
      <EmergencyFundLab />
      <Prose>
        <p>
          In that fund, <Term term={TERMS.LIQUIDEZ}>liquidity</Term>, being able
          to take the money out quickly and without a loss, matters more than
          the return. That is why it usually sits in a savings account, in a
          short-term <Term term={TERMS.CDP}>CDP</Term> (a certificate of
          deposit) or in a money-market fund. Each option has its fine print.
          Some institutions do not allow a CDP to be cancelled before it
          matures, and others charge a fee to do it.
          <Cite source={SOURCES.NACION_CDP_2026} /> A money-market fund returns
          the money within {facts.moneyMarketDays} days at most,
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> but it falls outside
          the <Term term={TERMS.FGD}>deposit guarantee</Term>, which does not
          cover investment funds.
          <Cite source={SOURCES.OBSERVADOR_FGD_2021} />
        </p>
        <p>
          If you are a salaried employee, you already invest even if you never
          decided to. Each month, {facts.rop} of your salary goes to your{' '}
          <Term term={TERMS.ROP}>ROP</Term>, the mandatory supplementary
          pension: {facts.ropWorker} is paid by you and {facts.ropEmployer} by
          your employer.
          <Cite source={SOURCES.ROP_LA_NACION} /> Your employer also pays{' '}
          {facts.fcl} of your salary into the <Term term={TERMS.FCL}>FCL</Term>{' '}
          (a work savings fund), which can be withdrawn after {facts.fclYears}{' '}
          continuous years with the same employer or when the job ends.
          <Cite source={SOURCES.FCL_BAC} />
        </p>
      </Prose>
    </LessonSection>
  )
}
