import Link from 'next/link'

import { FlagDrill } from '@/app/en/bots-de-trading/components/flag-drill'
import { SOURCES, TERMS } from '@/app/en/bots-de-trading/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RulesSection = () => (
  <LessonSection
    id='reglas-y-estafas'
    title='The rules that reach a bot and the scams that use the word'
  >
    <Prose>
      <p>
        A bot connected to a U.S. broker trades under that broker’s rules. FINRA
        replaced the pattern day trader rule, with its $25,000 minimum equity,
        with an intraday margin requirement in effect since June 4, 2026.
        Brokers have until October 20, 2027 to apply it, so, as of December 6,
        2026, some could still be using the old rule.
        <Cite source={SOURCES.FINRA_26_10} />
      </p>
      <p>
        The SEC’s Rule 15c3-5 requires the broker to have controls that reject
        orders above credit or capital limits, orders with erroneous prices or
        sizes and orders that appear to be duplicates.
        <Cite source={SOURCES.CFR_15C3_5} /> In 2013, over the 2012 episode,
        Knight Capital agreed to pay $12 million to settle the SEC’s charges of
        violating that rule, without admitting or denying the findings.
        <Cite source={SOURCES.SEC_KNIGHT_ACUERDO} /> Those controls protect the
        broker and the market; in this lesson’s simulator, the broker’s check
        stopped the bot only when the cash ran out. The limits of your bot are
        set by you.
      </p>
      <p>
        Taxes do not change because a bot does the trading. As of December 7,
        2026, the United States withholds 30% of most U.S.-source income of a
        foreign person, such as dividends, unless a treaty lowers the rate.
        <Cite source={SOURCES.IRS_RETENCION} /> As of December 6, 2026, Costa
        Rica was not on the IRS list of countries with an income tax treaty with
        the United States.
        <Cite source={SOURCES.IRS_TRATADOS} /> The broker uses{' '}
        <Term term={TERMS.W_8BEN}>Form W-8BEN</Term> to know how much to
        withhold. The{' '}
        <Link href='/en/costa-rica#impuestos'>Investing from Costa Rica</Link>{' '}
        lesson explains the rest; confirm your own case with a tax professional.
      </p>
      <p>
        A search on December 7, 2026 found no written rule for bots in Costa
        Rica. The alerts page of SUGEVAL (Costa Rica’s securities regulator),
        read on December 6, had none about bots, signals or artificial
        intelligence; it lists entities that are not registered in the Registro
        Nacional de Valores e Intermediarios (the national register of
        securities and intermediaries).
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> In 2018, the regulator warned
        that foreign exchange (forex) investment offers fall outside its
        supervision and that some had turned out to be fraudulent.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> In June 2026, according to
        the press, SUGEVAL explained that it applies the principle of “same
        activity, same risk, same regulation”: the rules do not change because a
        program carries out the activity.
        <Cite source={SOURCES.OBSERVADOR_SUGEVAL_IA} />
      </p>
      <p>
        On crypto, Costa Rica’s Central Bank (BCCR) said in 2017 that
        cryptocurrencies are not legal tender and that those who use them do so
        at their own risk, without banning them, according to the press that
        year.
        <Cite source={SOURCES.CRIPTONOTICIAS_BCCR_2017} /> Ley 10961 has been in
        force since September 19, 2026.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> It requires virtual asset
        service providers (<Term term={TERMS.PSAV}>PSAV</Term>, from the Spanish
        initials) to register with SUGEF (Costa Rica’s regulator of financial
        institutions).
        <Cite source={SOURCES.LEY_10961_LEXLATIN} /> That registration is an
        anti-money-laundering control: it is not a licence, it does not check
        anyone’s solvency and it does not protect against losses.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} />
      </p>
      <h3>The scams sold as bots</h3>
      <p>
        In January 2024, the CFTC, the U.S. derivatives regulator, announced a
        public advisory titled “AI Won’t Turn Trading Bots into Money Machines.”
        It flags high or guaranteed returns as a warning sign, because no
        artificial intelligence can predict the future or sudden market changes,
        and it recommends researching whoever offers the service, checking how
        old their website is, getting a second opinion and adding up
        commissions, spreads and subscriptions before deciding.
        <Cite source={SOURCES.CFTC_8854} />
      </p>
      <p>
        The current version of the advisory uses Mirror Trading International as
        an example.
        <Cite source={SOURCES.CFTC_AVISO} /> Between May 2018 and March 2021,
        that South African company and its head, Cornelius Johannes Steynberg,
        took in at least 29,421 bitcoins, worth more than $1.733 billion, from
        about 23,000 people in the United States and many more in the rest of
        the world, with the story of an in-house bot that traded currencies. The
        CFTC called it the largest bitcoin fraud of all its cases.
        <Cite source={SOURCES.CFTC_MTI_2022} /> It promised at least 10% a month
        from $100 in bitcoin and with no experience needed, paid referral
        bonuses and showed made-up balances in MetaTrader demo accounts. In
        reality it hardly traded: it was a{' '}
        <Term term={TERMS.PONZI}>Ponzi scheme</Term>.
        <Cite source={SOURCES.CFTC_AVISO} /> In April 2023, a federal court in
        Texas ordered Steynberg to pay more than $1.733 billion in restitution
        and a civil penalty of the same amount, the highest in a CFTC case, and
        the CFTC warned that orders like that may not return anything to the
        victims.
        <Cite source={SOURCES.CFTC_MTI_2023} />
      </p>
      <p>
        On the same day as the advisory, the SEC, the state regulators’
        association NASAA and FINRA published a joint alert on artificial
        intelligence and fraud. It mentions unregistered platforms that promote
        AI systems that supposedly cannot lose, fake videos and voices made with
        AI, pressure to decide quickly and unsolicited requests to move money.
        <Cite source={SOURCES.FINRA_IA_FRAUDE} /> In March 2024, the SEC fined
        two investment advisers, Delphia and Global Predictions, for making
        false statements about their use of artificial intelligence, a practice
        known as AI-washing: the fines were $225,000 and $175,000.
        <Cite source={SOURCES.SEC_IA_2024} />
      </p>
    </Prose>
    <FlagDrill />
    <Callout tone='cuidado' title='Where the money is lost with a bot'>
      <p>
        Scams sold as bots tend to repeat a pattern: a fixed return, a bot
        nobody can inspect, balances on a screen the seller controls, bonuses
        for bringing in others and a request to send the money or a key with
        withdrawal permission. With a bot you control, the money stays in an
        account in your name, you can check what it does and the key only views
        and trades.
      </p>
      <p>
        That bot brings other risks: a bug with no limits that repeats orders, a
        stop that sells far below its level or leverage that liquidates the
        account before you have time to react.
      </p>
    </Callout>
  </LessonSection>
)
