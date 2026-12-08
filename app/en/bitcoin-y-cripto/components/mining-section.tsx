import { MiningDemo } from '@/app/en/bitcoin-y-cripto/components/mining-demo'
import { SOURCES, TERMS } from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const MiningSection = () => (
  <LessonSection id='mineria' title='How a block gets closed'>
    <Prose>
      <p>
        Someone has to decide which transactions go into the next block. In
        Bitcoin that is decided by a competition called{' '}
        <Term term={TERMS.PRUEBA_DE_TRABAJO}>proof of work</Term>. Miners put
        together a candidate block and look for a number, the nonce, that
        together with the contents produces a{' '}
        <Term term={TERMS.HASH}>hash</Term> below a certain limit.
        <Cite source={SOURCES.DEV_GUIDE_CHAIN} />
      </p>
      <p>
        A hash is a digital fingerprint of the contents. It changes completely
        if a single character changes, and there is no way to work backwards to
        the contents that produce a given fingerprint. All you can do is try one
        nonce after another.
      </p>
      <p>
        The first to find a valid nonce publishes the block and collects the new
        coins plus the fees. Every 2,016 blocks, about two weeks, the network
        adjusts the difficulty so that the average stays at ten minutes per
        block, no matter how many machines compete.
        <Cite source={SOURCES.DEV_GUIDE_CHAIN} />
      </p>
      <p>
        Below you can mine a toy block. It uses SHA-256, the same function as
        Bitcoin, with an incomparably lower difficulty. Mine the block and then
        change the contents.
      </p>
    </Prose>
    <MiningDemo />
    <Prose>
      <p>
        That work consumes real electricity. On December 6, 2026, the University
        of Cambridge index estimated consumption at 144.6 TWh a year, with a
        range of 78.3 to 227.5 TWh depending on the assumptions.
        <Cite source={SOURCES.CBECI} /> The expense is what makes forging the
        ledger costly. It is also the most repeated environmental criticism of
        Bitcoin.
      </p>
    </Prose>
    <Callout title='What this changes for someone who only wants to buy'>
      <p>
        A payment becomes firmer with each block added on top of its own.
        <Cite source={SOURCES.WHITE_PAPER} /> That is why platforms wait for
        several confirmations before crediting a deposit, and why a confirmed
        transfer cannot be undone. There is nobody to ask for a reversal.
      </p>
    </Callout>
  </LessonSection>
)
