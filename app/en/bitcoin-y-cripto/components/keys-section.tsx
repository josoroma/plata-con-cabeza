import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { VerdictDrill } from '@/app/en/bitcoin-y-cripto/components/verdict-drill'
import {
  ADDRESS_ROUNDS,
  CUSTODY_DETAILS,
  CUSTODY_OPTIONS,
  SOURCES,
  TERMS,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KeysSection = () => (
  <LessonSection id='llaves' title='Who holds the keys'>
    <Prose>
      <p>
        In Bitcoin there are no accounts in anyone’s name. Coins are linked to
        addresses, and spending them requires signing with the{' '}
        <Term term={TERMS.LLAVE_PRIVADA}>private key</Term> that matches that
        address.
        <Cite source={SOURCES.DEV_GUIDE_TX} /> Whoever knows the key controls
        the coins, with no other requirement.
      </p>
      <p>
        Wallets generate their keys from a{' '}
        <Term term={TERMS.FRASE_SEMILLA}>seed phrase</Term> of 12 to 24 words
        taken from a list of 2,048.
        <Cite source={SOURCES.BIP39} /> That phrase is the complete backup. With
        it you can restore the wallet on another device, and with it anyone can
        empty it.
      </p>
      <p>
        That leads to the first decision for anyone who buys: who keeps the
        keys. Each option swaps one risk for another. The prices and fees in the
        comparison are those published as of December 6, 2026.
        <Cite source={SOURCES.LEDGER_SHOP} />
        <Cite source={SOURCES.IBIT} />
      </p>
    </Prose>
    <DetailExplorer
      kind='Comparison'
      title='Four ways to hold bitcoin'
      label='Type of custody'
      options={CUSTODY_OPTIONS}
      initial='exchange'
      details={CUSTODY_DETAILS}
    />
    <Prose>
      <p>
        Because transfers cannot be reversed, there is a fraud that consists of
        getting you to copy an address almost identical to yours. In a single
        2024 campaign, 2,774 people sent $69.7 million to fake addresses.
        <Cite source={SOURCES.ADDRESS_POISONING} /> The defence is to compare
        the whole address. The ones in this exercise are made up.
      </p>
    </Prose>
    <VerdictDrill
      kind='Practice'
      title='Is it the same address?'
      rounds={ADDRESS_ROUNDS}
      yesLabel='It is the same'
      noLabel='It is different'
    />
  </LessonSection>
)
