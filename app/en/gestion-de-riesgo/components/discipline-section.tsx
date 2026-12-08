import Link from 'next/link'

import { RJournal } from '@/app/en/gestion-de-riesgo/components/r-journal'
import { SOURCES, TERMS } from '@/app/en/gestion-de-riesgo/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DisciplineSection = () => (
  <LessonSection
    id='disciplina'
    title='The rules are written before the losing streak'
  >
    <Prose>
      <p>
        With several positions open, the risk of each one is no longer enough to
        know how much is at stake.{' '}
        <Term term={TERMS.RIESGO_ABIERTO}>Open risk</Term> adds up what would be
        lost if all the stops filled at once, and it is the figure that matters
        when the positions have a high{' '}
        <Term term={TERMS.CORRELACION}>correlation</Term>. Three purchases of
        technology stocks with 1% risk each behave like a single 3% bet, because
        bad news for the sector can hit all three stops on the same day.
      </p>
      <p>
        For the account as a whole you need limits set before trading: a maximum
        open risk, a daily loss that makes you stop for the rest of the day and
        a monthly loss that makes you review the method before going on. Each
        person sets their own numbers. Someone who risks 1% per trade might
        decide, for example, to stop trading on any day they lose 3R and to
        review everything if the month reaches −6R. Written in advance, the
        limit does not depend on how you feel after three losses.
      </p>
      <p>
        Trading more often does not help either. Between 1991 and 1996, at a US
        discount broker, the fifth of households that traded the most earned
        11.4% a year after costs, while the market returned 17.9%, both in
        nominal terms. The difference came mostly from what it cost to trade
        that much.
        <Cite source={SOURCES.BARBER_ODEAN_2000} />
      </p>
      <p>
        A <Term term={TERMS.BITACORA}>trading journal</Term> shows whether a
        method works in your hands. In it you record each closed trade, with its
        reason, its entry, its exit, what it risked and what it left, measured
        in R. With few trades recorded, a single large win still moves the
        average a lot.
      </p>
    </Prose>
    <RJournal />
    <Prose>
      <p>
        The course’s <Link href='/en/simulador'>simulator</Link> keeps its own
        journal of practice trades. The rules for stopping also go in writing:
        how many losses in a row, what drawdown in the account or what daily
        loss makes you stop trading and review the journal before going back.
      </p>
      <p>
        A guaranteed return implies a method without losing streaks. SUGEVAL
        (the Superintendencia General de Valores, Costa Rica’s securities
        regulator) lists among the signs of fraud high guaranteed returns,
        claims of being regulated that you have not checked, complex products
        “managed by experts” and pressure or deadlines to invest.
        <Cite source={SOURCES.SUGEVAL_FRAUDES} />
      </p>
    </Prose>
    <Callout tone='tico' title='What SUGEVAL supervises and what it does not'>
      <p>
        In its warning of November 22, 2018, SUGEVAL explained that forex
        investments fall outside the scope of its regulation, that some offers
        have turned out to be fraudulent and that, if something goes wrong, the
        ways to recover the money lie outside the country’s financial
        supervisors and often outside Costa Rican jurisdiction.
        <Cite source={SOURCES.SUGEVAL_FOREX_2018} /> On July 6, 2021 it warned
        about education platforms that could be taking in the public’s savings
        without regulation or supervision.
        <Cite source={SOURCES.SUGEVAL_EDUCACION_2021} /> As of December 6, 2026,
        its investor alerts page lists entities that are not registered in the
        Registro Nacional de Valores e Intermediarios (the national register of
        securities and intermediaries).
        <Cite source={SOURCES.SUGEVAL_ALERTAS} /> An entity that appears on that
        list is not registered; one that does not appear is not thereby proven
        safe.
      </p>
    </Callout>
  </LessonSection>
)
