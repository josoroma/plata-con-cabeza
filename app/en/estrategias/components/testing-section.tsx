import { TrapDrill } from '@/app/en/estrategias/components/trap-drill'
import { SOURCES, TERMS } from '@/app/en/estrategias/constants'
import { testingFacts } from '@/app/en/estrategias/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TestingSection = () => {
  const facts = testingFacts()

  return (
    <LessonSection
      id='pruebas'
      title='An honest test looks for where the rule fails'
    >
      <Prose>
        <p>
          A <Term term={TERMS.BACKTEST}>backtest</Term> applies a rule to past
          prices to see which trades it would have taken and how they would have
          ended. It lets you gather hundreds of trades without risking a single
          colón, and it is also the easiest way to fool yourself with a rule.
          There are four well-known traps.
        </p>
        <h3>A few trades cannot tell a rule from a streak</h3>
        <p>
          A rule with no edge at all, right half the time like a coin, wins{' '}
          {facts.luckWins} or more of {facts.luckTrades} trades with a
          probability of {facts.luckChance}, roughly once in six. With a hundred
          trades luck weighs less, but if they all come from the same kind of
          market, the result describes that market as much as the rule.
        </p>
        <h3>The best combination from the past may be chance</h3>
        <p>
          Trying many combinations of parameters and keeping the one that best
          fitted the past is <Term term={TERMS.SOBREAJUSTE}>overfitting</Term>.
          Among enough attempts, one fits by chance. The defence is to set aside
          from the start a stretch of{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>out-of-sample</Term> data that is
          not used to tune anything, and to test the rule there just once, at
          the end.
        </p>
        <p>
          Even that is no guarantee. McLean and Pontiff studied{' '}
          {facts.predictors} predictors of stock returns published in academic
          journals. Their portfolios returned {facts.outOfSample} less outside
          the original sample and {facts.postPublication} less after
          publication, and that is before costs.
          <Cite source={SOURCES.MCLEAN_PONTIFF_2016} />
        </p>
        <h3>The test can only use what was already known</h3>
        <p>
          A test with <Term term={TERMS.ANTICIPACION}>look-ahead bias</Term>{' '}
          uses a piece of data that did not exist yet when trading live. The
          simplest case is calculating the signal with the day’s close and
          buying at that same close. That is why the three rules in the families
          lab read the signal at the close and buy at the next open.
        </p>
        <h3>Today’s list leaves out the ones that went bust</h3>
        <p>
          Testing on the list of stocks that exist today brings in{' '}
          <Term term={TERMS.SUPERVIVENCIA}>survivorship bias</Term>. That list
          leaves out the companies that went bankrupt or left the index, which
          are exactly the ones that hurt a dip-buying rule the most.
        </p>
        <p>
          The ads in the drill are invented, in the tone of an advertisement.
          Look for the main trap in each one.
        </p>
      </Prose>
      <TrapDrill />
      <Callout tone='cuidado' title='A profit curve is not a track record'>
        <p>
          In the United States, rule 4.41 of the Commodity Futures Trading
          Commission requires anyone who shows simulated results of an advisor
          or a futures fund to warn that they do not reflect real trades, that
          they are usually designed with hindsight and that nothing guarantees
          similar results in an account.
          <Cite source={SOURCES.CFTC_4_41} /> A course, a signals group or a
          video that shows a profit curve without saying how many trades it
          holds, in which markets it was measured and whether there was an
          out-of-sample stretch does not give you what you need to judge it. The
          same goes for a winning month on a demo account: it is useful for
          practising orders and the journal, not for proving that a rule has an
          edge.
        </p>
      </Callout>
    </LessonSection>
  )
}
