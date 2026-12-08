import { TokenFailures } from '@/app/en/bitcoin-y-cripto/components/token-failures'
import {
  ASSET_COLUMNS,
  ASSET_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OthersSection = () => (
  <LessonSection id='otras' title='Ether, stablecoins and thousands of tokens'>
    <Prose>
      <p>
        Around Bitcoin grew a market of thousands of assets that share the
        technology and little else. Three groups cover almost everything you
        will find on a platform.
      </p>
      <p>
        Ethereum is a network that runs programs. Since September 15, 2022 it no
        longer uses mining: blocks are validated by those who deposit ether as
        collateral, and they receive a yield in return.
        <Cite source={SOURCES.ETHEREUM_MERGE} /> On December 3, 2026 there were
        44.2 million ETH in validation, 35% of the total, with a yield of 2.5% a
        year.
        <Cite source={SOURCES.ETHEREUM_STAKING} /> That yield is paid in ether,
        so it does not make up for a fall in the price.
      </p>
      <p>
        A <Term term={TERMS.STABLECOIN}>stablecoin</Term> aims to be worth one
        dollar. The issuer receives dollars, hands out tokens and keeps
        reserves. On December 7, 2026 about $279 billion were in circulation.
        <Cite source={SOURCES.DEFILLAMA_STABLES} /> They are used to move
        dollars between platforms, and in the person-to-person market in colones
        what people buy is usually USDT. Their risk lies in the reserves. USDC
        lost its peg in March 2023, when $3.3 billion of its reserves were stuck
        in a bank that failed, and regained it in four days.
        <Cite source={SOURCES.USDC_WIKI} /> TerraUSD, which had no dollar
        reserves, collapsed in May 2022.
        <Cite source={SOURCES.TERRA} />
      </p>
    </Prose>
    <FigureFrame kind='Comparison' title='Four things called crypto'>
      <CompareTable
        caption='Bitcoin, ether, stablecoins and new tokens compared by issuer, supply, use and risk'
        rowHeader='Criterion'
        columns={ASSET_COLUMNS}
        rows={ASSET_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        Creating a token takes minutes and costs almost nothing. CoinGecko
        counted the ones that appeared on its platform between July 2021 and
        December 2025: 53.2% no longer trade, and 86% of those failures happened
        in 2025.
        <Cite source={SOURCES.COINGECKO_FAILED} />
      </p>
    </Prose>
    <TokenFailures />
  </LessonSection>
)
