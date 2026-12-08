import { TradeJournal } from '@/app/en/simulador/components/trade-journal'
import { TERMS } from '@/app/en/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const JournalSection = () => (
  <LessonSection
    id='bitacora'
    title='Read the journal in R, twenty trades at a time'
  >
    <Prose>
      <p>
        Each closed trade goes into the{' '}
        <Term term={TERMS.BITACORA}>journal</Term> with its side, its plan, the
        entry, the exit, the result in dollars and in R, and the reason for the
        exit: stop, target, manual close or end of session. The result in R is
        what the trade left, after commissions and slippage, divided by what it
        risked at entry.
      </p>
      <p>
        A single trade says little. Read the journal in groups of at least
        twenty trades made with the same plan; with five or six, one big win
        moves the whole average. In each group, the win rate, the average win
        and the average loss all count, and{' '}
        <Term term={TERMS.ESPERANZA}>expectancy</Term> puts them together in one
        number: the average R per trade. If it comes out negative, the rule lost
        money on these candles even if it was right several times in a row.
      </p>
      <p>
        The “Expectancy by entry plan” table splits the results by the label you
        put on each order. The curve shows the cumulative result in dollars
        after each trade, and its dips tell you how much the account had to sit
        through between one high and the next.
      </p>
      <p>
        The last number in the panel compares the current session with doing
        almost nothing: buying on the first candle you can trade and holding to
        the end. If session after session your trades end up below that idle
        buy, getting in and out added nothing in those markets.
      </p>
    </Prose>
    <TradeJournal />
    <Callout tone='idea' title='What the journal cannot record'>
      <p>
        The journal keeps numbers. The reason for each entry and what you felt
        when you closed it go in your notebook: the line you wrote before the
        order and another one when you got out, with what you would do
        differently. When you review a group of twenty, those lines tell you
        which losses followed the rule and which did not.
      </p>
    </Callout>
  </LessonSection>
)
