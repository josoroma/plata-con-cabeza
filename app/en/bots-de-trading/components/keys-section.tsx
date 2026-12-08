import Link from 'next/link'

import { KeyLab } from '@/app/en/bots-de-trading/components/key-lab'
import { SOURCES, TERMS } from '@/app/en/bots-de-trading/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KeysSection = () => (
  <LessonSection
    id='llaves'
    title='An API key opens the whole account if you let it'
  >
    <Prose>
      <p>
        The API key is the bot’s credential, and the platforms reviewed let you
        choose what it allows: viewing, trading, withdrawing or transferring.
        Kraken separates those permissions one by one, lets you restrict the key
        to certain internet addresses and give it an expiry date, and advises
        giving each key only the permissions it needs. According to Kraken, a
        key for trading through a third-party service almost never needs the
        withdrawal permission, and keys belong in a password manager, never
        unencrypted.
        <Cite source={SOURCES.KRAKEN_LLAVES} />
      </p>
      <p>
        Binance requires an <Term term={TERMS.LISTA_IP}>IP allowlist</Term> to
        enable the withdrawal permission, and since January 30, 2023 the keys it
        generates without an IP restriction can only read.
        <Cite source={SOURCES.BINANCE_LLAVES} /> TradingView asks users not to
        put usernames or passwords in the text of its webhooks.
        <Cite source={SOURCES.TRADINGVIEW_WEBHOOKS} />
      </p>
      <p>For a bot of your own, that leaves a short list:</p>
      <ul>
        <li>
          one key per bot, with permission to view and trade, with no
          withdrawals or transfers;
        </li>
        <li>
          restricted to the IP of the bot’s server and with an expiry date;
        </li>
        <li>stored encrypted, outside the code and any message;</li>
        <li>
          two-factor authentication on the account, and a new key at the
          slightest doubt.
        </li>
      </ul>
    </Prose>
    <KeyLab />
    <Prose>
      <h3>3Commas: the keys in a third party’s hands</h3>
      <p>
        A cloud bot service stores its clients’ keys on its servers, so each key
        is only as well protected as that service. In December 2022, an
        anonymous person claimed to have about 100,000 keys belonging to 3Commas
        users and published more than 10,000. Some users reported trades they
        had not made on Binance, KuCoin and Coinbase, and the CEO of 3Commas
        confirmed that the files were authentic.
        <Cite source={SOURCES.COINDESK_3COMMAS} /> A Binance user said that a
        key of theirs linked to 3Commas was used to buy thinly traded coins and
        push up their price, and that Binance did not give the money back.
        <Cite source={SOURCES.COINTELEGRAPH_3COMMAS} /> The case is known from
        the press: among the sources for this lesson there is no regulator’s
        report, so the figures are approximate.
      </p>
      <p>
        Without withdrawal permission, a leaked key can still be used to trade
        against its owner; with the IP restriction, it also does not work from
        another computer. The keys of a wallet, which the{' '}
        <Link href='/en/bitcoin-y-cripto#llaves'>Bitcoin and crypto</Link>{' '}
        lesson explains, are something else: whoever has them controls the
        funds.
      </p>
    </Prose>
  </LessonSection>
)
