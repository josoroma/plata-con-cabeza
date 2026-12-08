import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { PriceHistory } from '@/app/en/bitcoin-y-cripto/components/price-history'
import {
  DRAWDOWN_DETAILS,
  DRAWDOWN_OPTIONS,
  SOURCES,
  TERMS,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => (
  <LessonSection id='precio' title='A price that often falls by half'>
    <Prose>
      <p>
        Bitcoin reached its highest price, close to $126,300, during October 6,
        2025, and closed that day at $124,720. On December 6, 2026 it closed at
        $46,391, 47% below its 2025 close.
        <Cite source={SOURCES.COINBASE_CANDLES} /> It is the fifth fall of more
        than 65% since 2013.
      </p>
      <p>
        The figures in this section are the course’s own calculations on public
        daily closes. Before July 2015 they use daily averages, which are less
        precise.
        <Cite source={SOURCES.BLOCKCHAIN_PRICE} /> The comparison is with the
        Nasdaq-100, the most volatile stock index of those this course covers.
        <Cite source={SOURCES.NASDAQ100_PRICE} />
        <Cite source={SOURCES.NASDAQ_HISTORY} />{' '}
        <Term term={TERMS.VOLATILIDAD}>Volatility</Term> and correlation were
        calculated from daily returns.
      </p>
    </Prose>
    <PriceHistory />
    <Prose>
      <p>
        An annual return hides what happened during the year. The falls are
        easier to understand one at a time: how far the price dropped, how fast,
        and how long it took to come back.
      </p>
    </Prose>
    <DetailExplorer
      kind='Explorer'
      title='Seven bitcoin falls'
      label='Episode'
      options={DRAWDOWN_OPTIONS}
      initial='d2022'
      details={DRAWDOWN_DETAILS}
    />
    <Callout tone='cuidado' title='Most people arrive late'>
      <p>
        A study by the Bank for International Settlements tracked the use of
        crypto-buying apps in 95 countries between 2015 and 2022. New users
        arrived after the price had risen, and between 73% and 81% probably lost
        money on their first purchase.
        <Cite source={SOURCES.BIS_1049} />
      </p>
    </Callout>
  </LessonSection>
)
