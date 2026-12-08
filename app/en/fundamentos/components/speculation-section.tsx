import Link from 'next/link'

import { ActivityDrill } from '@/app/en/fundamentos/components/activity-drill'
import { ActivityTable } from '@/app/en/fundamentos/components/activity-table'
import { SOURCES, TERMS } from '@/app/en/fundamentos/constants'
import { speculationFacts } from '@/app/en/fundamentos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SpeculationSection = () => {
  const facts = speculationFacts()

  return (
    <LessonSection
      id='especular'
      title='Investing, trading and betting are three different things'
    >
      <Prose>
        <p>
          The same market can be used in three ways. Investing is buying an
          asset for what it produces (profits, dividends, interest) and giving
          it years to produce it. Trading is looking for gains in price changes,
          over periods of minutes to weeks, with rules for entry, exit and size.
          Trading is a form of{' '}
          <Term term={TERMS.ESPECULACION}>speculation</Term>: the gain depends
          on what the price does and not on what the asset produces. Without a
          method or a loss limit, speculation turns into a bet.
        </p>
      </Prose>
      <ActivityTable />
      <Prose>
        <p>
          <Term term={TERMS.DAY_TRADING}>Day trading</Term> opens and closes
          trades within the same session.{' '}
          <Term term={TERMS.APALANCAMIENTO}>Leverage</Term> lets you move
          positions larger than your own money, with the gains and the losses
          multiplied. The lessons on{' '}
          <Link href='/en/velas'>candlestick charts</Link>,{' '}
          <Link href='/en/analisis-tecnico'>technical analysis</Link>,{' '}
          <Link href='/en/estrategias'>strategies</Link> and{' '}
          <Link href='/en/gestion-de-riesgo'>risk management</Link> explain how
          trading works, and the <Link href='/en/simulador'>simulator</Link>{' '}
          lets you practise without real money.
        </p>
      </Prose>
      <Callout
        tone='cuidado'
        title='Most people who trade short term lose money'
      >
        <p>
          In Brazil, of the people who started day trading futures on the stock
          exchange’s index between {facts.brazilFrom} and {facts.brazilTo} and
          kept at it for at least {facts.brazilSessions} sessions,{' '}
          {facts.brazil} lost money.
          <Cite source={SOURCES.CHAGUE_2020} /> In India, {facts.india} of the
          people who traded equity derivatives in the 2025–2026 fiscal year
          ended up with losses.
          <Cite source={SOURCES.SEBI_2026} />
        </p>
        <p>
          Keeping at it longer did not improve the result. In Brazil there were
          no signs that people learned with experience, and in India the share
          of losers was higher among those who had been trading for more years.
          <Cite source={SOURCES.CHAGUE_2020} />
          <Cite source={SOURCES.SEBI_2026} />
        </p>
      </Callout>
      <Prose>
        <p>
          Investing can also be done badly. Morningstar compared about{' '}
          {facts.funds} US funds and ETFs over the ten years to {facts.gapAsOf}:
          the funds returned {facts.fundReturn} a year and their investors’
          average dollar, {facts.investorReturn}.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> The difference, {facts.gap}{' '}
          points a year, largely reflects when they bought and sold; Morningstar
          notes that not all of it is a mistake, because when each person had
          the money to invest also plays a part.
        </p>
        <p>Classify the cases below.</p>
      </Prose>
      <ActivityDrill />
    </LessonSection>
  )
}
