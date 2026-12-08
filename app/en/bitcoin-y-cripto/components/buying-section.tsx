import { AllocationImpact } from '@/app/en/bitcoin-y-cripto/components/allocation-impact'
import { DcaSimulator } from '@/app/en/bitcoin-y-cripto/components/dca-simulator'
import {
  BITWISE_COLUMNS,
  BITWISE_ROWS,
  SOURCES,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const BuyingSection = () => (
  <LessonSection
    id='comprar'
    title='Buying a little at a time, and how much to hold'
  >
    <Prose>
      <p>
        A common way in is to buy a fixed amount every month, without looking at
        the price. It reduces the risk of putting everything in on the worst
        day. The result still depends on where the price is when you need the
        money.
      </p>
      <p>
        The simulator assumes a purchase on the first day of each month, with no
        fees, and values everything at the price on the night of December 6,
        2026.
        <Cite source={SOURCES.COINBASE_CANDLES} /> Change the starting month and
        compare.
      </p>
    </Prose>
    <DcaSimulator />
    <Prose>
      <p>
        The other decision is size. Nobody controls the price, but you decide
        how much of your portfolio is exposed to it. Try a fall like the ones in
        the explorer above with different weights.
      </p>
    </Prose>
    <AllocationImpact />
    <Prose>
      <p>
        Bitwise, an asset manager that sells crypto funds, calculated what would
        have happened if a little bitcoin had been added to a portfolio of 60%
        global stocks and 40% bonds between 2014 and 2025, with quarterly
        rebalancing.
        <Cite source={SOURCES.BITWISE_2026} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparison'
      title='A 60/40 portfolio with and without bitcoin, 2014 to 2025'
      caption='The asset manager itself warns that the portfolios were built in hindsight and do not include fees. The period starts in 2014 and ends before the 2026 fall.'
    >
      <CompareTable
        caption='Annual return, volatility and maximum drawdown of a 60/40 portfolio with different shares of bitcoin'
        rowHeader='Portfolio'
        columns={BITWISE_COLUMNS}
        rows={BITWISE_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        The table shows a favourable period chosen by the people who sell the
        product. The opposite view exists too. Two European Central Bank
        officials argue that bitcoin generates no cash flows and has no
        productive use, and that its fair value is zero.
        <Cite source={SOURCES.ECB_2024} /> The US securities regulator, when it
        authorised spot ETFs in January 2024, made clear that the approval was
        not an endorsement and described bitcoin as a speculative, volatile
        asset.
        <Cite source={SOURCES.SEC_2024} />
      </p>
      <p>
        The largest ETF was down 40.39% in 2026 as of December 3.
        <Cite source={SOURCES.IBIT} /> Buying bitcoin inside a regulated fund
        changes who keeps the keys. The price risk stays the same.
      </p>
    </Prose>
  </LessonSection>
)
