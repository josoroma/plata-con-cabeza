import { ComparisonTable } from '@/app/en/costa-rica/components/comparison-table'
import { DecisionAid } from '@/app/en/costa-rica/components/decision-aid'
import { NetReturnLab } from '@/app/en/costa-rica/components/net-return-lab'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ComparisonSection = () => (
  <LessonSection id='comparacion' title='No route wins on everything'>
    <Prose>
      <p>
        Each option pays for what it offers. A local CDP is opened through
        online banking, pays a single, final tax of 15% and, up to ₡6,000,000
        per institution, is covered by the FGD, except at mutuales; in exchange,
        it earns what the country’s rates pay, and when you renew it you get the
        rate of that moment. An ETF bought abroad can bring together shares from
        many countries, but sending the money and bringing it back costs money,
        the United States withholds part of the dividends and, if the fund is
        domiciled there and you die with more than $60,000 invested, your heirs
        face that country’s estate tax.
        <Cite source={SOURCES.LEY_9635} />
        <Cite source={SOURCES.BCCR_FGD} />
        <Cite source={SOURCES.WISE_BNCR} />
        <Cite source={SOURCES.IRS_NO_RESIDENTES} />
        <Cite source={SOURCES.IRS_SUCESIONES} />
      </p>
      <p>
        Pick a criterion to see the ten options side by side, or filter the ones
        in Costa Rica and the ones abroad.
      </p>
    </Prose>
    <ComparisonTable />
    <Prose>
      <p>
        The costs abroad are largely fixed: a transfer out, a withdrawal, a
        receiving fee. Those of the CDP are proportional, because the
        withholding is a percentage of the interest. That is why the amount, the
        term and the assumed return change which of the two ends up ahead. The
        fund also deducts its{' '}
        <Term term={TERMS.GASTOS_CORRIENTES}>ongoing charges</Term> every year.
        Try small amounts and short terms, and then the opposite.
      </p>
    </Prose>
    <NetReturnLab />
    <Prose>
      <p>
        How much each criterion weighs depends on your situation: on the amount,
        on when you will need the money, on the currency of your expenses and on
        how much paperwork you are willing to handle.
      </p>
    </Prose>
    <DecisionAid />
  </LessonSection>
)
