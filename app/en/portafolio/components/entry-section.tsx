import { EntryLab } from '@/app/en/portafolio/components/entry-lab'
import { SOURCES, TERMS } from '@/app/en/portafolio/constants'
import { contributionFacts } from '@/app/en/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const EntrySection = () => {
  const facts = contributionFacts()

  return (
    <LessonSection
      id='aportes'
      title='Investing all at once won two times out of three'
    >
      <Prose>
        <p>
          <Term term={TERMS.APORTES_PERIODICOS}>Periodic contributions</Term>{' '}
          come up in two different situations. Someone who puts part of their
          salary in every month invests each amount as soon as they have it;
          there is no moment to choose. The decision comes up when the money is
          already there in full, such as an aguinaldo (Costa Rica’s mandatory
          year-end bonus), an inheritance or the sale of a car: invest it all at
          once or split it into several entries.
        </p>
        <p>
          Vanguard compared those two options with the MSCI World from{' '}
          {facts.studyFrom} to {facts.studyTo}, over {facts.windows} one-year
          periods: investing all at once beat spreading the entry over three
          months in {facts.lumpWins} of cases. If the waiting money earned the
          Treasury bill rate, the share fell to {facts.lumpWinsOverBills}.
          Spreading over more months lost more often: in US stocks since{' '}
          {facts.sixMonthsFrom}, the lump sum beat a six-month entry in{' '}
          {facts.lumpWinsSixMonths} of cases. In the worst 5% of outcomes,
          investing in instalments did better.
          <Cite source={SOURCES.VANGUARD_2026} />
        </p>
        <p>
          In most of those periods stocks rose, and the money that waited earned
          less. Against staying in cash, on the other hand, spreading the entry
          came out ahead: in Vanguard’s earlier study, with data from 1976 to
          2022, going in with three parts beat not investing in{' '}
          {facts.splitBeatsCash} of cases.
          <Cite source={SOURCES.VANGUARD_2023} />
        </p>
        <p>
          With calendar-year data, the comparison uses yearly parts: with the
          S&amp;P 500 and {facts.parts} parts, the lump sum won in{' '}
          {facts.exampleWins} of {facts.exampleStarts} start years; with
          emerging markets, in {facts.emergingWins} of {facts.emergingStarts}.
        </p>
      </Prose>
      <EntryLab />
      <Callout tone='idea' title='In instalments, but on a calendar'>
        Investing in instalments trades expected return for a milder worst case.
        That trade holds if the dates and the amounts are written down from the
        start. When each entry depends on how the market looks that month, the
        decision turns into an attempt to time the market, and the money can end
        up waiting.
      </Callout>
    </LessonSection>
  )
}
