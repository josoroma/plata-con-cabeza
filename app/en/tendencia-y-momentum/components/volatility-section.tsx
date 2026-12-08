import { VolatilityLab } from '@/app/en/tendencia-y-momentum/components/volatility-lab'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import { volatilityFacts } from '@/app/en/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const VolatilitySection = () => {
  const facts = volatilityFacts()

  return (
    <LessonSection
      id='volatilidad'
      title='Scaling by volatility smooths the path more than it adds'
    >
      <Prose>
        <p>
          The trend strategies in the studies do not buy the same amount of each
          market. Moskowitz, Ooi and Pedersen adjusted each position to have an
          expected <Term term={TERMS.VOLATILIDAD}>volatility</Term> of 40% a
          year, which left the whole portfolio at about 12%.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> In the century study,
          Hurst, Ooi and Pedersen aimed for a volatility of 10% a year for the
          whole portfolio and rebalanced it every month.
          <Cite source={SOURCES.HURST_2017_PDF} />
        </p>
        <p>
          The rule is called{' '}
          <Term term={TERMS.VOLATILIDAD_OBJETIVO}>volatility targeting</Term>:
          the size of the position is the target divided by the volatility
          measured over recent sessions. With a target of 15% a year and a
          market moving at a pace of 30%, the position is 15 ÷ 30 = 0.5, half
          the account. If the pace drops to 10%, the rule would ask for a
          position of 1.5 times the account, and that can only be done with{' '}
          <Term term={TERMS.APALANCAMIENTO}>leverage</Term>. The lab uses no
          borrowed money, so it stays at 100%.
        </p>
      </Prose>
      <VolatilityLab />
      <Prose>
        <p>
          With the initial values, sizing by volatility kept the maximum
          drawdown at {facts.shortDrawdown}, against {facts.fixedDrawdown} with
          the whole account invested. If the window is lengthened to{' '}
          {facts.longWindow} sessions, with the same target of {facts.target},
          the measure is slow to notice the turbulence and the drawdown reaches{' '}
          {facts.longDrawdown}. The adjustment always looks back: a jump on a
          single day catches the full position, because the rule has not
          measured it yet.
        </p>
        <p>
          Moreira and Muir tested the idea on the US stock market, from 1926 to
          2015: they lowered exposure when the previous month’s variance (the
          square of volatility) was high. They found an extra risk-adjusted
          return of 4.86% a year against the unadjusted portfolio, and a Sharpe
          ratio 25% higher. To get there, the version without limits invested
          1.6 times the account or more in one month out of four, 2.6 times or
          more in one out of ten and 6.4 times or more in one out of a hundred.
          With volatility instead of variance, that extreme came down to about 3
          times, and with a cap of 1 or 1.5 times the Sharpe ratio stayed
          similar.
          <Cite source={SOURCES.MOREIRA_MUIR_2016} />
        </p>
        <p>
          Cederburg, O’Doherty, Wang and Yan reviewed 103 equity strategies. In
          direct comparisons, the volatility-scaled versions did not
          systematically beat the originals, and the ones that could be applied
          in real time had, in general, lower Sharpe ratios.
          <Cite source={SOURCES.CEDERBURG_2020} /> The firmest part of this
          evidence is the reduction in risk; the extra gain was not repeated in
          every test.
        </p>
        <p>
          With equity momentum the effect was more marked. Barroso and
          Santa-Clara found that its risk varied a lot and could be anticipated,
          and that adjusting exposure by recent volatility almost eliminated its
          crashes and almost doubled its Sharpe ratio.
          <Cite source={SOURCES.BARROSO_2015} /> Daniel and Moskowitz reached
          something similar with a version that adjusts exposure by expected
          return and variance: it roughly doubled the Sharpe ratio of unadjusted
          momentum and, applied across several markets and asset classes,
          reached 1.18.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
      </Prose>
    </LessonSection>
  )
}
