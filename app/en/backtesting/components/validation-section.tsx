import Link from 'next/link'

import { BootstrapLab } from '@/app/en/backtesting/components/bootstrap-lab'
import { WalkForwardDiagram } from '@/app/en/backtesting/components/walk-forward-diagram'
import { PROTOCOL_STEPS, SOURCES, TERMS } from '@/app/en/backtesting/constants'
import { validationFacts } from '@/app/en/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ValidationSection = () => {
  const facts = validationFacts()

  return (
    <LessonSection
      id='validacion'
      title='Set the test data aside before you look'
    >
      <Prose>
        <p>
          The defence against overfitting is to test the rule on data that were
          not used to tune it. Splitting the history only once, into one stretch
          for tuning and another for testing, leaves a single test result, with
          a lot of noise, and that test stretch is often reused until some
          variant passes. Bailey and his co-authors argue that these simple
          holdout tests are often unreliable in investment backtests.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <p>
          With market data, the order of the dates matters. Ordinary
          cross-validation splits the data into stretches and uses each one in
          turn for testing while tuning on all the others. With prices, that
          means tuning on the future to test on the past. For that reason, the
          documentation of scikit-learn, a Python library for machine learning,
          considers it unsuitable for time series. Its TimeSeriesSplit places
          each test stretch after its training stretch, the one used for tuning,
          and allows a gap between the two with the gap parameter.
          <Cite source={SOURCES.SKLEARN_SPLIT} />
        </p>
        <p>
          <Term term={TERMS.WALK_FORWARD}>Walk-forward analysis</Term> puts that
          idea into practice: it tunes the rule on a window, tests it on the
          next stretch, which it did not see, and moves the window forward. In
          the QuantConnect example, the strategy is re-optimised every month
          with the previous 365 days and trades with the winning parameters
          until the next optimisation. Its documentation warns that the optimal
          values change depending on where the window starts and where it ends.
          <Cite source={SOURCES.QC_WALK_FORWARD} /> The MetaTrader 5 tester has
          a simple version: it optimises on the first part of the period and
          shows separately the result of the last part, which can be half, a
          third or a quarter of the period, or start on a chosen date.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          A subtler leak remains. If the rule is trained to predict something
          that is known several days later, such as “did it rise 2% in the next
          5 days?”, the answer for the last training days depends on prices that
          fall inside the test stretch.{' '}
          <Term term={TERMS.PURGA_Y_EMBARGO}>Purging and embargo</Term> drop
          those overlapping data and a margin after each test stretch. The gap
          parameter in scikit-learn does something similar to purging with a gap
          of fixed size.
        </p>
      </Prose>
      <WalkForwardDiagram />
      <Prose>
        <p>
          Bailey, Borwein, López de Prado and Zhu proposed measuring the
          probability of overfitting: the probability that the variant that won
          in sample ends up below the median of all the variants out of sample.
          To estimate it they split the history into blocks and try every way of
          using half of the blocks to choose and the other half to evaluate.
          With {facts.blocks} blocks there are {facts.combinations}{' '}
          combinations. The usual rule rejects a model when that probability
          exceeds {facts.threshold}. In an example with synthetic data,{' '}
          {facts.inSample} of the in-sample Sharpe ratios were positive, about{' '}
          {facts.outOfSample} of the out-of-sample ones were negative and the
          probability of overfitting came to {facts.probability}.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <p>
          The authors acknowledge its limits. The method needs the complete
          record of attempts, so hiding attempts hides overfitting. It does not
          detect a test with badly set costs or with data from the future, and
          it does not see market changes that fall outside the sample.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <h3>The drawdown in the test is only one of many possible</h3>
        <p>
          With the rule already fixed, the{' '}
          <Term term={TERMS.REMUESTREO}>bootstrap</Term> builds alternative
          histories with the same trades, in another order or drawn at random
          with replacement. Sullivan, Timmermann and White used the bootstrap to
          calculate their p-values corrected for the search.
          <Cite source={SOURCES.STW_1999} />
        </p>
        <p>
          The lab uses an example history of 100 trades measured in{' '}
          <Term term={TERMS.MULTIPLO_R}>R multiples</Term>, what was risked on
          each one. The highlighted bar contains the drawdown of the original
          history, which need not be the worst. The{' '}
          <Link href='/en/gestion-de-riesgo#rachas'>risk management</Link>{' '}
          lesson covers losing streaks in more detail.
        </p>
      </Prose>
      <BootstrapLab />
      <Prose>
        <p>
          All of this is lost if, after seeing the out-of-sample result, you
          adjust the rule again. Each adjustment of that kind adds attempts, and
          the holdout stops being a holdout. One working order that brings those
          precautions together:
        </p>
        <ol>
          {PROTOCOL_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Prose>
    </LessonSection>
  )
}
