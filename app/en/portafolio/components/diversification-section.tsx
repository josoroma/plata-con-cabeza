import Link from 'next/link'

import { CorrelationChart } from '@/app/en/portafolio/components/correlation-chart'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { diversificationFacts } from '@/app/en/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DiversificationSection = () => {
  const facts = diversificationFacts()

  return (
    <LessonSection
      id='diversificar'
      title='Diversifying means holding assets that do not fall alike'
    >
      <Prose>
        <p>
          To <Term term={TERMS.DIVERSIFICACION}>diversify</Term> is to spread
          the money across assets, regions and currencies so that the damage
          from a single one does not decide the result. It helps to the extent
          that those assets do not rise and fall at the same time.{' '}
          <Term term={TERMS.CORRELACION}>Correlation</Term> measures exactly
          that: it is 1 if two assets moved the same way, 0 if there was no
          relationship and −1 if they moved in opposite directions.
        </p>
      </Prose>
      <CorrelationChart />
      <Prose>
        <p>
          From {facts.firstYear} to {facts.lastYear}, the MSCI World had a
          correlation of {facts.correlationWorld} with the S&amp;P 500: putting
          them together diversified little. According to the 2026 UBS yearbook,
          US companies make up {facts.usShare} of the value of the world’s stock
          markets, so an index of developed countries carries a lot of the
          S&amp;P 500 inside it.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} /> Emerging markets came in
          at {facts.correlationEmerging} and bonds at {facts.correlationBonds}:
          their good and bad years coincided less with those of US stocks.
        </p>
        <p>
          No region always leads. According to UBS, since 1900 stocks in
          developed markets returned more than those in emerging markets, and
          from 1960 to 2025 it was the other way round.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} />
        </p>
        <p>
          Something similar happens with companies within a single market.
          Between {facts.winnersFrom} and {facts.winnersTo}, the best-performing{' '}
          {facts.winners} of US companies accounted for the stock market’s
          entire net gain over Treasury bills.
          <Cite source={SOURCES.BESSEMBINDER_2018} /> A portfolio of a few
          companies can end up with none of those; a broad index includes them
          all.
        </p>
        <p>
          Diversification has limits. In {facts.bothFellYear} the S&amp;P 500 (
          {facts.sharesBothFell}) and US bonds ({facts.bondsBothFell}) fell at
          the same time.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} /> Why bonds fell too is
          explained in the <Link href='/en/bonos'>bonds</Link> lesson.
        </p>
      </Prose>
      <Callout
        tone='cuidado'
        title='Choosing the allocation in the rear-view mirror'
      >
        From {facts.boomFrom} to {facts.boomTo}, the Nasdaq-100 rose{' '}
        {facts.nasdaqBoom} a year without counting dividends, more than any
        other index in the table. Someone who built their allocation in January
        2000 with that decade in mind watched the index fall {facts.nasdaqBust}{' '}
        through the close of {facts.bustTo}, using December closes.
        <Cite source={SOURCES.NASDAQ100_PRICE} /> Without dividends, the index
        got back to its end-1999 level {facts.nasdaqRegained}.
      </Callout>
    </LessonSection>
  )
}
