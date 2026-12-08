import { AllocationBuilder } from '@/app/en/portafolio/components/allocation-builder'
import { StockBondDial } from '@/app/en/portafolio/components/stock-bond-dial'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { allocationFacts } from '@/app/en/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AllocationSection = () => {
  const facts = allocationFacts()

  return (
    <LessonSection
      id='reparto'
      title='The split between stocks and bonds sets the ride'
    >
      <Prose>
        <p>
          <Term term={TERMS.ASIGNACION}>Asset allocation</Term> is how the money
          is split among asset classes, such as stocks, bonds and cash. That
          split defines the ride: how much the mix can return, how much it moves
          from one year to the next and how deep it falls in a bad year.
        </p>
        <p>
          In a table of returns by calendar year, in dollars and before costs
          and taxes, the S&amp;P 500 with dividends reinvested returned{' '}
          {facts.sharesReturn} a year from {facts.firstYear} to {facts.lastYear}
          , or {facts.sharesReal} in{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>real return</Term> after US
          inflation, and its worst year was {facts.sharesWorstYear}, at{' '}
          {facts.sharesWorst}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.FRED_CPI} /> Investment-grade US bonds returned{' '}
          {facts.bondsReturn} a year, {facts.bondsReal} in real terms, and their
          worst year was {facts.bondsWorstYear}, at {facts.bondsWorst}.
          <Cite source={SOURCES.NOVEL_INVESTOR} /> Three-month Treasury bills
          barely beat inflation: {facts.billsReal} real a year.
          <Cite source={SOURCES.DAMODARAN} />
        </p>
      </Prose>
      <StockBondDial />
      <Prose>
        <p>
          Each step toward stocks raised the annualised return for that period
          and deepened its worst year. With {facts.mixShares} in the S&amp;P 500
          and {facts.mixBonds} in bonds, the mix returned {facts.mixReturn} a
          year and its worst year was {facts.mixWorstYear}, at {facts.mixWorst}.
          Two measures sum up that swing:{' '}
          <Term term={TERMS.VOLATILIDAD}>volatility</Term>, which says how far
          the years strayed from the average, and the{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>maximum drawdown</Term>, which
          measures the worst drop from a high point.
        </p>
        <p>
          With high volatility, the simple average misleads. The MSCI Emerging
          Markets had an average year of {facts.emergingAverage}, but compounded
          it returned {facts.emergingReturn} a year.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} /> Falls weigh more than rises of the
          same size: after losing 50%, you need to gain 100% to get back to the
          starting point.
        </p>
      </Prose>
      <AllocationBuilder />
      <Prose>
        <p>
          The dial and the lab show a single path: the one that happened between{' '}
          {facts.firstYear} and {facts.lastYear}. Another period gives another
          order. From {facts.lostDecadeFrom} to {facts.lostDecadeTo}, the
          S&amp;P 500 with dividends finished at {facts.sharesLostDecade}: a
          whole decade in the red.
          <Cite source={SOURCES.SP500_TR} /> With data from {facts.longFrom},
          one dollar invested in US stocks turned into {facts.longShares} by the
          close of {facts.longTo}, against {facts.longBonds} in bonds and{' '}
          {facts.longBills} in Treasury bills, in nominal terms; US inflation
          averaged {facts.longInflation} a year over that stretch.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} /> That record also comes
          from a single country, and the worst year in a table only marks the
          worst that has already happened.
        </p>
      </Prose>
    </LessonSection>
  )
}
