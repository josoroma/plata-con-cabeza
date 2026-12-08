import Link from 'next/link'

import { StrategyLab } from '@/app/en/estrategias/components/strategy-lab'
import { SOURCES, TERMS } from '@/app/en/estrategias/constants'
import { strategyFacts } from '@/app/en/estrategias/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const FamiliesSection = () => {
  const facts = strategyFacts()

  return (
    <LessonSection
      id='familias'
      title='Every rule has a market where it works and one where it loses'
    >
      <Prose>
        <p>
          The best-known families of strategies make one of two bets. The first
          is that a move continues.{' '}
          <Term term={TERMS.SEGUIR_TENDENCIA}>Trend following</Term> buys what
          is already rising and stays in while the rise lasts. A{' '}
          <Term term={TERMS.RUPTURA}>breakout</Term> strategy buys when the
          price closes above a ceiling it had been respecting. Buying on a{' '}
          <Term term={TERMS.RETROCESO}>pullback</Term>, as in the earlier
          example, waits for a pause within the rise to get in cheaper.
        </p>
        <p>
          The second bet is the opposite: that the move reverses.{' '}
          <Term term={TERMS.REVERSION}>Mean reversion</Term> buys a price that
          has moved down and away from its average, on the idea that it will
          come back to it.
        </p>
        <p>
          Each bet needs a kind of market. The continuation bets win when the
          price travels far and for a good while, and they lose in a range,
          where every breakout falls back and leaves a{' '}
          <Term term={TERMS.SENAL_FALSA}>false signal</Term>. Mean reversion
          wins in a range and loses when a trend starts, because it buys every
          drop of a price that keeps falling.
        </p>
        <p>
          The lab applies three simple rules to three example series, one for
          each kind of market. It starts with the breakout in a trend. Switch
          the market to range, and then try the other rules.
        </p>
      </Prose>
      <StrategyLab />
      <Prose>
        <p>
          None of the three rules wins in all three markets. When the
          trend-following rule traded the range, {facts.trendInRange}. With mean
          reversion, in the range {facts.reversionInRange}, and in the trending
          series {facts.reversionInTrend}. A rule’s win rate describes the
          market it was measured in as much as it describes the rule.
        </p>
        <p>
          In practice, the kind of market only becomes clear afterwards. The
          first sessions of the trending series looked like a range, and in the
          range series every rise could have been the start of a trend. A rule
          that changes with the market needs another rule to recognise it, and
          that one gets it wrong too.
        </p>
        <p>
          Long-term studies reach different conclusions depending on what they
          measure. Hurst, Ooi and Pedersen simulated trend following in 67
          markets between 1880 and 2016, and found positive results in every
          decade even after estimating costs. It is a simulation by an asset
          manager that sells the strategy, and it spreads the risk across dozens
          of markets at once.
          <Cite source={SOURCES.HURST_2017} /> With rules applied to a single
          index, the Dow Jones from 1897 to 2011, Bajgrowicz and Scaillet
          concluded that nobody could have picked in advance the rules that were
          going to work, and that low transaction costs were enough to wipe out
          their gains.
          <Cite source={SOURCES.BAJGROWICZ_2012} /> On the reversion side,
          Avramov, Chordia and Goyal found that short-term reversals in US
          stocks are concentrated in illiquid stocks, and that the gains from
          betting on them are smaller than the likely costs of trading them.
          <Cite source={SOURCES.AVRAMOV_2006} /> The{' '}
          <Link href='/en/analisis-tecnico'>technical analysis</Link> lesson
          reviews that evidence in more detail.
        </p>
      </Prose>
    </LessonSection>
  )
}
