import { LivePanel } from '@/app/en/bitcoin-y-cripto/components/live-panel'
import { SOURCES, TERMS } from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IntroSection = () => (
  <LessonSection id='que-es' title='A ledger nobody controls'>
    <Prose>
      <p>
        Bitcoin is a record of who holds how many coins, copied on thousands of
        computers that do not depend on a bank or a government. The rules are
        enforced by the program all those computers run. Nobody can create coins
        outside those rules or undo a payment that has already been confirmed.
      </p>
      <p>
        The network started on January 3, 2009 with its first block,
        <Cite source={SOURCES.GENESIS} /> based on a design that someone using
        the pseudonym Satoshi Nakamoto had published in 2008.
        <Cite source={SOURCES.WHITE_PAPER} /> Each bitcoin is divided into one
        hundred million <Term term={TERMS.SATOSHI}>satoshis</Term>, so you can
        buy a fraction with a few thousand colones.
      </p>
      <p>
        The word names two things. Bitcoin, the network, has been running since
        2009. Bitcoin, the asset, has a price that has fallen more than 65% five
        times since 2013. This lesson explains the mechanism first and then the
        risk, in the same detail.
      </p>
    </Prose>
    <LivePanel />
    <Callout tone='dato' title='Where these figures come from'>
      <p>
        The price comes from Coinbase
        <Cite source={SOURCES.COINBASE_SPOT} /> and the exchange rate from the
        Ministerio de Hacienda.
        <Cite source={SOURCES.HACIENDA_RATE} /> The network fees come from
        mempool.space
        <Cite source={SOURCES.MEMPOOL_FEES} /> and the block count from
        Blockchain.com.
        <Cite source={SOURCES.NETWORK_STATS} /> The site queries those sources
        each time it is published and records the time of the query. Your
        browser sends nothing to any of them.
      </p>
    </Callout>
  </LessonSection>
)
