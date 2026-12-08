import { InflationLab } from '@/app/en/bonos/components/inflation-lab'
import { SOURCES, TERMS } from '@/app/en/bonos/constants'
import { inflationFacts, stockFallChart } from '@/app/en/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const InflationSection = () => {
  const facts = inflationFacts()
  const chart = stockFallChart()

  return (
    <LessonSection
      id='inflacion'
      title='An ordinary bond does not protect you from inflation'
    >
      <Prose>
        <p>
          Next to stocks, good-quality bonds tend to act as a cushion. From{' '}
          {facts.firstYear} to {facts.lastYear}, the S&amp;P 500 closed{' '}
          {facts.fallCount} years in the red, and in {facts.upCount} of them the
          US bond index ended in positive territory, although in{' '}
          {facts.flattestYear} it gained just {facts.flattestReturn}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} /> The exception was{' '}
          {facts.exceptionYear}: US inflation reached {facts.exceptionCpi} from
          December to December,
          <Cite source={SOURCES.FRED_CPI} /> rates rose, and stocks and bonds
          fell together. How much to put in each is the subject of lesson 6.
        </p>
      </Prose>
      <FigureFrame
        title='The years the S&P 500 fell'
        caption={
          <>
            Total return for each calendar year, in dollars, with dividends and
            interest: the S&amp;P 500
            <Cite source={SOURCES.SP500_TR} /> and the Bloomberg US Aggregate
            index, of investment-grade bonds.
            <Cite source={SOURCES.NOVEL_INVESTOR} />
          </>
        }
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='year'
          yFormat='percent'
        />
        <SeriesLegend series={chart.series} />
      </FigureFrame>
      <Prose>
        <p>
          An ordinary bond promises a fixed amount of dollars or colones. If
          inflation rises, that amount buys less, and new bonds have to pay more
          to make up for it, which lowers the price of the ones that already
          exist. What a saving really earns is its{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>real return</Term>, what is left
          after inflation.
        </p>
        <p>
          <Term term={TERMS.BONO_INDEXADO}>Inflation-linked bonds</Term> adjust
          their principal with a price index, so they pay a real rate plus
          whatever inflation occurs. As of {facts.date}, the 10-year TIPS
          yielded {facts.tips} above inflation and the ordinary bond of the same
          maturity {facts.nominal}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
          <Cite source={SOURCES.FRED_TREASURY} /> The difference,{' '}
          {facts.breakeven}, is{' '}
          <Term term={TERMS.INFLACION_DE_EQUILIBRIO}>breakeven inflation</Term>:
          if average inflation over the next 10 years exceeds it, the TIPS ends
          up yielding more. At the end of 2021, the same TIPS yielded{' '}
          {facts.tipsEnd2021} in real terms, and at the end of 2022,{' '}
          {facts.tipsEnd2022}.
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} />
        </p>
      </Prose>
      <InflationLab />
      <Prose>
        <p>
          In Costa Rica, Hacienda (the Ministry of Finance) issues TUDES, bonds
          in Unidades de Desarrollo (development units) that follow local
          inflation. In August 2026, TUDES of more than 1,800 days yielded on
          average {facts.tudes} above inflation, before tax,
          <Cite source={SOURCES.BCCR_IMCE} /> and year-on-year inflation in
          October was {facts.crInflation}.
          <Cite source={SOURCES.INFLACION_OCT_2026} /> In the United States, a
          fund like TIP holds TIPS of several maturities. As of December 3, 2026
          it had a real yield of {facts.tipReal} and a duration of{' '}
          {facts.tipDuration}, and so far that year it had lost {facts.tipLoss}:
          the inflation adjustment does not protect it from rate rises.
          <Cite source={SOURCES.ISHARES_TIP} />
        </p>
      </Prose>
    </LessonSection>
  )
}
