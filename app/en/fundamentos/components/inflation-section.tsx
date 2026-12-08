import { InflationChart } from '@/app/en/fundamentos/components/inflation-chart'
import { PurchasingPowerLab } from '@/app/en/fundamentos/components/purchasing-power-lab'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { inflationFacts } from '@/app/en/fundamentos/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InflationSection = () => {
  const facts = inflationFacts()

  return (
    <LessonSection id='inflacion' title='With inflation, idle money buys less'>
      <Prose>
        <p>
          Savings are worth what they let you buy. When prices rise across the
          board there is <Term term={TERMS.INFLACION}>inflation</Term>, and the
          same sum of colones goes less far: it loses{' '}
          <Term term={TERMS.PODER_DE_COMPRA}>purchasing power</Term>. The
          account balance stays the same; what changes is what that balance pays
          for at the supermarket, in rent or for the marchamo (Costa Rica’s
          yearly vehicle fee).
        </p>
        <p>
          The Central Bank aims for inflation of {facts.target} a year, with a
          margin of one percentage point up or down: between {facts.targetLow}{' '}
          and {facts.targetHigh}.
          <Cite source={SOURCES.NACION_TPM_2026} /> In recent years the country
          left that range on both sides. In December 2022 prices had risen{' '}
          {facts.dic2022} in twelve months, so a sum kept without interest
          during that year ended up buying {facts.lost2022} less.
          <Cite source={SOURCES.INFLACION_2022} /> In 2023 and 2025 prices fell
          ({facts.dic2023} and {facts.dic2025}), in 2024 they rose{' '}
          {facts.dic2024}, and in October 2026 the twelve-month change was{' '}
          {facts.oct2026}.
          <Cite source={SOURCES.INFLACION_2023} />
          <Cite source={SOURCES.INFLACION_2024} />
          <Cite source={SOURCES.INFLACION_2025} />
          <Cite source={SOURCES.EYN_INFLACION} />
        </p>
      </Prose>
      <InflationChart />
      <Prose>
        <p>
          Even low inflation adds up. At {facts.target} a year, the Central
          Bank’s target, {facts.exampleAmount} kept for {facts.exampleYears}{' '}
          without interest buys at the end what {facts.exampleBuys} buys today:{' '}
          {facts.exampleLoss} less, about a quarter. Try it with the 2022
          inflation or with an account that pays interest.
        </p>
      </Prose>
      <PurchasingPowerLab />
      <Prose>
        <p>
          What protects purchasing power is the{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>real return</Term>, what is left
          of the interest after subtracting inflation. In {facts.ratesPeriod},
          one-year deposits in colones were agreed at an average of{' '}
          {facts.deposit12m} a year, before taxes.
          <Cite source={SOURCES.BCCR_IMCE} /> With October’s inflation, that
          gave a real return of about {facts.realNow}. If inflation went back to
          the target of {facts.target}, the same deposit would earn{' '}
          {facts.realAtTarget} in real terms.
        </p>
        <p>
          Anyone who saved in dollars and spends in colones also lost purchasing
          power in these years, by another route. On {facts.peakDate} the dollar
          reached {facts.peak}, its highest price; on {facts.lowDate} it was at{' '}
          {facts.low}.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} />
          <Cite source={SOURCES.TC_LA_NACION_2026} /> A dollar bought at that
          peak ended up covering {facts.dollarLoss} less spending in colones.
        </p>
      </Prose>
    </LessonSection>
  )
}
