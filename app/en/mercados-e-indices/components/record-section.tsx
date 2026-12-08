import { DrawdownExplorer } from '@/app/en/mercados-e-indices/components/drawdown-explorer'
import { DrawdownTable } from '@/app/en/mercados-e-indices/components/drawdown-table'
import { ReturnsExplorer } from '@/app/en/mercados-e-indices/components/returns-explorer'
import { SOURCES, TERMS } from '@/app/en/mercados-e-indices/constants'
import { recordFacts } from '@/app/en/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RecordSection = () => {
  const facts = recordFacts()

  return (
    <LessonSection id='historia' title='The average hides very different years'>
      <Prose>
        <p>
          Between {facts.firstYear} and {facts.lastYear}, the S&amp;P 500
          returned a compound {facts.sp500Rate} a year in dollars, with
          dividends reinvested and before costs and taxes. After US inflation,
          that was {facts.sp500Real} a year. A dollar put in at the start ended
          at {facts.sp500Final}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.FRED_CPI} /> Within those {facts.years} years
          there was one of {facts.sp500Best} ({facts.sp500BestYear}) and another
          of {facts.sp500Worst} ({facts.sp500WorstYear}).
        </p>
        <p>
          Each bar of the chart is a calendar year. The figures are in dollars
          and are not adjusted for inflation. Four of the series are{' '}
          <Term term={TERMS.RENDIMIENTO_TOTAL}>total return</Term>, which adds
          reinvested dividends. The Nasdaq-100 series measures only the change
          in price, so it falls short of what someone who also collected the
          dividends received.
        </p>
      </Prose>
      <ReturnsExplorer />
      <Prose>
        <p>
          Bad years sometimes come one after another. That is what another
          measure is for, the{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>maximum drawdown</Term>: how far the
          index fell from a high point to the lowest point that followed it, and
          how long it took to get back. A loss weighs more than a gain of the
          same size: after a fall of {facts.halfFall}, it takes a rise of{' '}
          {facts.halfFallGain} to get back to the starting point.
        </p>
      </Prose>
      <DrawdownExplorer />
      <Prose>
        <p>
          The same fall gives different figures depending on the rule used to
          measure it. The chart above uses year-end closes, which do not record
          what happened between January and December. In the 2008 crisis, the
          S&amp;P 500 lost {facts.sp500WorstLoss} with year-end closes and
          dividends, {facts.sp500MonthlyFall} with month-end closes and
          dividends, and {facts.sp500DailyFall} with daily closes and no
          dividends.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.LAZYPORTFOLIO_SPY} />
          <Cite source={SOURCES.WIKIPEDIA_BAJISTA_2007} /> The table brings
          together falls measured by the sources themselves, each on its own
          basis.
        </p>
      </Prose>
      <DrawdownTable />
      <Prose>
        <p>
          The longest recovery in the table is that of the Nasdaq-100 after
          2000. With month-end closes and dividends, the QQQ fund fell{' '}
          {facts.nasdaqMonthlyFall} and did not get back to its high until
          October 2014. Someone who bought near the high waited more than 14
          years to see all of their money again.
          <Cite source={SOURCES.LAZYPORTFOLIO_QQQ} />
        </p>
      </Prose>
    </LessonSection>
  )
}
