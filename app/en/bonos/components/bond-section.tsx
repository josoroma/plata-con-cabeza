import { SOURCES, TERMS } from '@/app/en/bonos/constants'
import { bondFacts, cashflowChart } from '@/app/en/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const BondSection = () => {
  const facts = bondFacts()
  const chart = cashflowChart()

  return (
    <LessonSection id='bono' title='A bond is a loan with a schedule'>
      <Prose>
        <p>
          When you buy a <Term term={TERMS.BONO}>bond</Term>, you lend money to
          a government, a bank or a company: the{' '}
          <Term term={TERMS.EMISOR}>issuer</Term>. In return you receive
          interest on fixed dates and, on the day of{' '}
          <Term term={TERMS.VENCIMIENTO}>maturity</Term>, the repayment of the{' '}
          <Term term={TERMS.VALOR_FACIAL}>face value</Term>. The interest is
          agreed as a yearly percentage of that value and is called the{' '}
          <Term term={TERMS.CUPON}>coupon</Term>.
        </p>
        <p>
          That is why bonds are{' '}
          <Term term={TERMS.RENTA_FIJA}>fixed income</Term>: the payment
          schedule is written down from the first day. What is fixed is what the
          issuer promises to pay. The price at which you can sell the bond
          before maturity changes every day.
        </p>
      </Prose>
      <FigureFrame
        title={`A ${facts.face} bond at ${facts.coupon} for ${facts.years} years`}
        caption={`A made-up bond that pays a ${facts.payment} coupon every six months; the axis shows the years since purchase. It delivers ${facts.total} in all: ${facts.interest} of interest and, on the last day, the ${facts.face} of principal.`}
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='payment'
          yFormat='dollars'
          stacked
        />
        <SeriesLegend series={chart.series} />
      </FigureFrame>
      <Prose>
        <p>
          In Costa Rica, the bond’s closest relative is the{' '}
          <Term term={TERMS.CDP}>CDP</Term> (certificado de depósito a plazo, a
          fixed-term deposit certificate). It also has an issuer (the bank, the
          cooperative, the finance company or the mutual housing association),
          an amount, an agreed rate and a maturity date. In September 2026, a
          12-month CDP paid on average {facts.cdpColones} in colones and{' '}
          {facts.cdpDollars} in dollars, before tax.
          <Cite source={SOURCES.BCCR_IMCE} />
        </p>
        <p>
          The difference is in the way out. A bond can be sold to another
          investor before maturity, at that day’s price. With a CDP you usually
          have to wait: some entities do not allow early cancellation and others
          charge a penalty.
          <Cite source={SOURCES.CDP_LA_NACION} />
        </p>
        <p>
          If you pay into the ROP (Costa Rica’s mandatory supplementary
          pension), you already have a foot in this market: at the end of 2025,{' '}
          {facts.pensionPublic} of the pension system’s assets was invested in
          the public sector.
          <Cite source={SOURCES.DELFINO_SUPERINTENDENCIAS} />
        </p>
      </Prose>
    </LessonSection>
  )
}
