import { EntryYearLab } from '@/app/en/mercados-e-indices/components/entry-year-lab'
import { SOURCES } from '@/app/en/mercados-e-indices/constants'
import { entryFacts, recordFacts } from '@/app/en/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EntrySection = () => {
  const facts = entryFacts()
  const record = recordFacts()

  return (
    <LessonSection id='entrada' title='The entry year changes the story'>
      <Prose>
        <p>
          Between {facts.firstYear} and {facts.lastYear}, the Nasdaq-100
          returned {facts.nasdaqRate} a year and the S&amp;P 500{' '}
          {facts.sp500Rate}. The Nasdaq-100 series measures only price, and even
          so it came out {facts.nasdaqLead} percentage points a year ahead.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.SP500_TR} /> With entry at the start of 2000,
          that lead disappeared: {facts.nasdaqFrom2000} a year against{' '}
          {facts.sp500From2000}. The difference, {facts.sp500Lead2000} points a
          year, is smaller than the {facts.qqqYield} that the QQQ fund, which
          copies the Nasdaq-100, paid in dividends in {facts.qqqYieldAsOf}. With
          these series there is no way to know which of the two returned more
          since 2000.
          <Cite source={SOURCES.STOCKANALYSIS_QQQ} /> With entry in 2010, the
          Nasdaq-100 came out ahead again: {facts.nasdaqFrom2010} against{' '}
          {facts.sp500From2010}.
        </p>
        <p>
          The S&amp;P 500 and the MSCI Emerging Markets are measured the same
          way, both with dividends and in dollars. With entry in 2010, the
          S&amp;P 500 returned {facts.sp500From2010} a year through{' '}
          {facts.lastYear} and emerging markets {facts.emFrom2010}. With entry
          in 1999, emerging markets came out slightly ahead: {facts.emFrom1999}{' '}
          against {facts.sp500From1999}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </p>
        <p>
          In the lab, $1 goes into three indexes in the year you choose and
          stays until the end of {facts.lastYear}. The logarithmic scale helps
          when one line squashes the others: on it, the same vertical distance
          is the same percentage change.
        </p>
      </Prose>
      <EntryYearLab />
      <Prose>
        <p>
          The record describes what happened in one specific period. For the
          S&amp;P 500, the {record.years} years of the series include a fall of{' '}
          {record.sp500YearEndFall} between the end of {record.sp500FallFrom}{' '}
          and the end of {record.sp500FallTo}, another of{' '}
          {record.sp500WorstLoss} in {record.sp500WorstYear}, and a whole
          decade, 2000 to 2009, that ended with a loss of{' '}
          {record.sp500DecadeLoss} even counting dividends.
          <Cite source={SOURCES.SP500_TR} /> Nothing requires the next{' '}
          {record.years} years to repeat the average, the order of the indexes
          or the time they took to recover.
        </p>
        <p>
          The return of an index is not the return of a person either. The index
          pays no fees or taxes, does not change colones into dollars and never
          sells in the middle of a fall. Someone investing from Costa Rica gets
          what their fund returns, minus fees and taxes, and if they spend in
          colones, in the end they convert those dollars at the exchange rate of
          the day they sell.
        </p>
      </Prose>
      <Callout tone='cuidado' title='A chart that starts at a convenient point'>
        <p>
          A chart of the S&amp;P 500 that begins in March 2009 starts at the
          lowest point of the 2007–2009 fall and leaves out both that fall and
          the one from 2000 to 2002.
          <Cite source={SOURCES.WIKIPEDIA_BAJISTA_2007} />
          <Cite source={SOURCES.SP500_TR} /> Before accepting a “historical”
          return, check from which year it is measured, whether it counts
          dividends, what currency it is in and what would have happened with
          entry five years earlier.
        </p>
        <p>
          Buying the index that rose the most in recent years on the idea that
          it will do it again, and selling it in the next fall, turns a good
          average into a loss of your own.
        </p>
      </Callout>
    </LessonSection>
  )
}
