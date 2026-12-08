import { CurrencyLab } from '@/app/en/fundamentos/components/currency-lab'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { currencyFacts } from '@/app/en/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurrencySection = () => {
  const facts = currencyFacts()

  return (
    <LessonSection
      id='moneda'
      title='The dollar is also a risk if you spend in colones'
    >
      <Prose>
        <p>
          The <Term term={TERMS.TIPO_DE_CAMBIO}>exchange rate</Term> is set on{' '}
          <Term term={TERMS.MONEX}>Monex</Term>, the Central Bank’s market where
          financial institutions buy and sell dollars. Costa Rica has a managed
          float: the price comes from supply and demand, and the Central Bank
          can step in to slow sharp moves without committing to a level.
          <Cite source={SOURCES.TC_REGIMEN} />
        </p>
        <p>
          In a few years the dollar moved a lot, in both directions. In 2018 it
          went from {facts.start2018} to {facts.end2018} on Monex, almost 7%
          more.
          <Cite source={SOURCES.TC_DELFINO_2018} /> It closed 2021 at{' '}
          {facts.end2021}, on {facts.peakDate} it reached {facts.peak}, its
          peak, and at the close of 2022 it stood at {facts.end2022},{' '}
          {facts.fall2022} less than a year earlier.
          <Cite source={SOURCES.TC_EL_FINANCIERO_2022} /> It ended 2023 at{' '}
          {facts.end2023}
          <Cite source={SOURCES.TC_EL_FINANCIERO_2023} /> and began 2026 at{' '}
          {facts.start2026}.
          <Cite source={SOURCES.TC_OBSERVADOR_2026} /> On {facts.lowDate} it was
          at {facts.low}, the lowest level since the series began on{' '}
          {facts.seriesStart}.
          <Cite source={SOURCES.TC_LA_NACION_2026} />
        </p>
        <p>
          For someone who earns and spends in colones, that move weighs as much
          as any return. Someone who changed {facts.exampleAmount} into dollars
          at the June 2022 peak received {facts.exampleDollars}. At the price of{' '}
          {facts.lowDate}, those dollars were worth {facts.exampleBack}:{' '}
          {facts.exampleLoss} less, without counting interest or the spread at
          the bank counter.
        </p>
        <p>
          That spread is another cost. On Saturday, {facts.counterDate}, banks
          were buying the dollar at {facts.counterBuy} or less, and BCR and
          Banco Nacional were selling it at {facts.counterSell}.
          <Cite source={SOURCES.TC_LA_NACION_2026} /> Someone who buys dollars
          and sells them again straight away loses {facts.spread} per dollar,{' '}
          {facts.spreadShare} of the price.
        </p>
        <p>
          In {facts.ratesPeriod}, on top of that, one-year deposits were agreed
          at an average of {facts.deposit12mColones} in colones and{' '}
          {facts.deposit12mDollars} in dollars. Even so, a large part of savings
          is still in dollars: that month, deposits in colones were{' '}
          {facts.wealthColones} of the private sector’s financial wealth, and
          deposits in foreign currency {facts.wealthForeign}.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
      </Prose>
      <CurrencyLab />
      <Callout tone='tico' title='Salary in colones, savings in dollars'>
        <p>
          If your expenses are in colones, savings in dollars rise and fall with
          the exchange rate. They gained in colones when the dollar went up, as
          in 2018 or in the first half of 2022, and lost when the colón grew
          stronger, from mid-2022 to 2026. When the expense is in dollars, such
          as a debt, a trip or studying abroad, saving in dollars removes that
          risk instead of adding it.
        </p>
      </Callout>
    </LessonSection>
  )
}
