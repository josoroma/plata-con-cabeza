import { SupplyExplorer } from '@/app/en/bitcoin-y-cripto/components/supply-explorer'
import { SOURCES, TERMS } from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SupplySection = () => (
  <LessonSection id='oferta' title='A supply written into the code'>
    <Prose>
      <p>
        Bitcoin’s issuance follows a fixed schedule. Each new{' '}
        <Term term={TERMS.BLOQUE}>block</Term> creates coins: 50 at first, and
        half as many every 210,000 blocks, which is about four years. That cut
        is called a <Term term={TERMS.HALVING}>halving</Term>. There have been
        four, in November 2012, July 2016, May 2020 and April 2024. Today each
        block creates 3.125 BTC.
        <Cite source={SOURCES.CONTROLLED_SUPPLY} />
      </p>
      <p>
        Adding up all the cuts, the total never goes above 21 million. As of
        December 7, 2026 there were 20,122,228, or 95.8%.
        <Cite source={SOURCES.NETWORK_STATS} /> What is left will come out more
        and more slowly, until around the year 2140.
      </p>
      <p>
        A fixed supply does not fix the price. The price depends on how many
        people want to buy and sell, and that demand has swung violently. The
        schedule guarantees one thing only: nobody can issue extra coins and
        dilute those who already hold them.
      </p>
    </Prose>
    <SupplyExplorer />
    <Callout tone='cuidado' title='The halving is not a buy signal'>
      <p>
        The price rose in the calendar year after the halvings of 2012, 2016 and
        2020. The idea of a four-year cycle came from those three observations.
        In 2025, the year after the 2024 halving, bitcoin fell 6.3%, and in 2026
        it was down 47% as of December 6.
        <Cite source={SOURCES.COINBASE_CANDLES} />
        <Cite source={SOURCES.BLOCKCHAIN_PRICE} />
      </p>
    </Callout>
  </LessonSection>
)
