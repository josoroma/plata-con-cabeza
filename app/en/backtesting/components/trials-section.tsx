import Link from 'next/link'

import { OverfitLab } from '@/app/en/backtesting/components/overfit-lab'
import { SOURCES, STW_COLUMNS, TERMS } from '@/app/en/backtesting/constants'
import { trialsView } from '@/app/en/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TrialsSection = () => {
  const { facts, rules } = trialsView()

  return (
    <LessonSection
      id='intentos'
      title='Enough attempts will manufacture a winner'
    >
      <Prose>
        <p>
          Testing an idea is almost never testing a single rule. Someone looking
          for the best moving-average crossover tries different lengths for each
          average, with and without filters, in several markets. A grid of{' '}
          {facts.gridParameters} parameters with {facts.gridValues} values each
          already adds up to {facts.grid} combinations, and each combination
          counts as an attempt, as do the ideas dropped along the way.
          Neighbouring combinations resemble one another, so they are not a
          thousand independent attempts, but they are many more than one.
        </p>
        <p>
          Keeping the best of many variants tested on the same data, and
          presenting it as if it were the only one, produces{' '}
          <Term term={TERMS.SELECCION}>selection bias</Term>, also called data
          snooping. Tuning the parameters until they fit the noise of the past
          is <Term term={TERMS.SOBREAJUSTE}>overfitting</Term>.
        </p>
        <p>
          Bailey, Borwein, López de Prado and Zhu worked out how many attempts
          it takes to manufacture a winner. With {facts.longYears} years of
          data, about {facts.longTrials} independent variants, none with a real
          edge, are enough to expect the best one to show an annual Sharpe ratio
          of {facts.sharpe} in sample, even though out of sample the expected
          value is 0. With {facts.shortYears} years of data, {facts.shortTrials}{' '}
          are enough.
          <Cite source={SOURCES.BAILEY_2014} /> A calculation made for this
          course with the formula in the same article gives about{' '}
          {facts.decadeTrials} for {facts.decadeYears} years of data. The
          authors also show that, when prices have memory, the overfitted
          variant tends to lose out of sample, not just to end up at zero.
          <Cite source={SOURCES.BAILEY_2014} />
        </p>
        <p>
          The lab repeats the experiment with independent variants that win or
          lose at random each month. It picks the one with the best Sharpe ratio
          over the years of data you set and follows it for two more years. The
          last control is an ad: the Sharpe ratio someone would show if their
          result had come out of a search like this.
        </p>
      </Prose>
      <OverfitLab />
      <Prose>
        <p>
          Bailey and López de Prado argue that the most important figure missing
          from published backtests is the number of attempts. Their{' '}
          <Term term={TERMS.SHARPE_DEFLACTADO}>deflated Sharpe ratio</Term>{' '}
          estimates the probability that the true Sharpe ratio is above 0 after
          discounting how many variants were tested and the shape of the
          returns, that is, their <Term term={TERMS.ASIMETRIA}>skewness</Term>{' '}
          and their <Term term={TERMS.CURTOSIS}>kurtosis</Term>. In their
          example, the best of {facts.dsrTrials} variants showed an annual
          Sharpe ratio of {facts.dsrSharpe} over {facts.dsrObservations} daily
          returns, about {facts.dsrYears} years, with a skewness of{' '}
          {facts.dsrSkew} and a kurtosis of {facts.dsrKurtosis}. The deflated
          ratio came to {facts.dsrValue}, below the {facts.confidence}{' '}
          confidence the test required. With {facts.passingTrials} variants it
          would have been {facts.passingValue} and would have passed; with
          normal returns, the limit would have been close to{' '}
          {facts.normalTrials} variants. The authors propose planning the tests
          in advance and letting financial theory, rather than computing power,
          decide what gets tested.
          <Cite source={SOURCES.BAILEY_DSR_2014} />
        </p>
        <p>
          Harvey and Liu reach the same place by another route. A{' '}
          <Term term={TERMS.VALOR_P}>p-value</Term> measures how likely a result
          at least as good would be if the strategy had no edge at all. With{' '}
          {facts.smallTests} independent tests, a p-value of {facts.smallP}{' '}
          turns into {facts.smallMultiple}: if none has an edge, that is the
          probability that at least one of the {facts.smallTests} passes by
          luck. In their example, {facts.haircutYears} years of monthly returns
          with an annual Sharpe ratio of {facts.haircutSharpe} give a p-value of{' '}
          {facts.pSingle} if the strategy was the only one tested. If it was the
          best of {facts.haircutTests} independent tests, the corrected p-value
          rises to {facts.pMultiple}, and the Sharpe ratio, discounted for the
          search, comes to {facts.haircutValue}, less than half.
          <Cite source={SOURCES.HARVEY_LIU_2015} />
        </p>
        <p>
          The discount is not even. Below an annual Sharpe ratio of {facts.weak}
          , the haircut is almost always more than {facts.weakCut}; above{' '}
          {facts.strong}, it is {facts.strongCut} at most. That is why the
          authors criticise the habit of cutting every Sharpe ratio in half: it
          punishes the mediocre ones too little and the good ones too much.
          <Cite source={SOURCES.HARVEY_LIU_2015} /> In another article, Harvey,
          Liu and Zhu propose that a new characteristic claiming to explain
          stock returns, what finance calls a factor, should show a t-statistic
          above {facts.newFactorT}. That number measures how many standard
          errors away from zero the result sits. They also conclude that most of
          the findings announced in financial economics are probably false.
          <Cite source={SOURCES.HARVEY_LIU_ZHU_2016} />
        </p>
        <p>
          Years earlier, Sullivan, Timmermann and White had applied a correction
          for the search to technical analysis. They tested {facts.stwRules}{' '}
          rules on the Dow Jones Industrial Average from 1897 to 1996, an
          expansion of the {facts.stwBase} used by an earlier study. In sample,
          the best rule passed the test even with the p-value corrected for the
          search. Out of sample, once that correction was made, its result could
          no longer be told apart from luck.
          <Cite source={SOURCES.STW_1999} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title={`The best of ${facts.stwRules} rules, before and after counting the search`}
        caption={
          <>
            Best rule by average return, from Table III of the article.
            <Cite source={SOURCES.STW_1999} /> The corrected p-value takes into
            account all the rules tested. The{' '}
            <Link href='/en/analisis-tecnico#evidencia'>
              technical analysis
            </Link>{' '}
            lesson sums up the rest of that evidence.
          </>
        }
      >
        <CompareTable
          caption='Return and p-values of the best technical rule, in and out of sample'
          rowHeader='Period and rules'
          columns={STW_COLUMNS}
          rows={rules}
        />
      </FigureFrame>
    </LessonSection>
  )
}
