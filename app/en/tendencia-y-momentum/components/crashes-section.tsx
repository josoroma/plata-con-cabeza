import { CrashMonthsFigure } from '@/app/en/tendencia-y-momentum/components/crash-months-figure'
import { MtumFigure } from '@/app/en/tendencia-y-momentum/components/mtum-figure'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import { mtumFacts } from '@/app/en/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CrashesSection = () => {
  const facts = mtumFacts()

  return (
    <LessonSection
      id='caidas'
      title='Momentum falls hard when the market rebounds'
    >
      <Prose>
        <p>
          Daniel and Moskowitz studied the cross-sectional version in US stocks,
          from January 1927 to March 2013: buy the tenth of stocks that rose the
          most over twelve months and sell short the tenth with the worst
          return. That theoretical portfolio returned on average 17.9% a year
          above the risk-free rate, with a volatility of 30%. Its monthly
          results had a very marked{' '}
          <Term term={TERMS.ASIMETRIA_NEGATIVA}>negative skew</Term>, of −4.70:
          many good months and a few disastrous ones.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
      </Prose>
      <CrashMonthsFigure />
      <Prose>
        <p>
          The crashes came at moments of panic, after sharp market falls and
          with volatility high, just when the market rebounded. In those
          rebounds, the previous year’s beaten-down stocks rose much more than
          the winners, and they were the same stocks the portfolio had sold
          short. In July and August 1932, the losers rose 232% and the winners,
          32%. From March to May 2009, with the market up 26%, the losers rose
          163% and the winners, 8%. Long stretches of weak results followed:
          from June 1932 to December 1939 and from March 2009 to March 2013.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
        <p>
          There was a recent episode in the weeks before July 7, 2026. A widely
          followed momentum strategy, which buys winning stocks and sells the
          losers short, fell more than 3% for the second week in a row, its
          worst run in more than three years according to S&amp;P Global data.
          According to Goldman Sachs data, systematic funds that buy some stocks
          and sell others short lost 3.1% in five days and then another 2.1%.
          The Hedgeweek article puts the fall down to money moving out of the
          stocks boosted by artificial intelligence and into cheaper, more
          defensive stocks, to risk limits that forced funds to cut positions,
          to many funds holding the same bets after several years of gains and
          to buying by small investors chasing breakouts. The S&amp;P momentum
          index had just reached its highest level since it began, in 2002.
          <Cite source={SOURCES.HEDGEWEEK_MOMENTUM_2026} /> The exact size of
          the fall in a standard momentum factor could not be confirmed.
        </p>
        <p>
          The value strategy, which buys what is cheap relative to its
          fundamentals, tended to move in the opposite direction to momentum.
          Asness, Moskowitz and Pedersen measured an average correlation of
          −0.60 between the two within equity markets and −0.54 in the other
          asset classes. A mix of half value and half momentum across all asset
          classes had a Sharpe ratio of 1.42 in the June 2012 working version.
          <Cite source={SOURCES.ASNESS_2013} />
        </p>
        <p>
          A momentum fund you can buy on an exchange looks little like the
          portfolio in the studies. MTUM, a momentum{' '}
          <Term term={TERMS.ETF}>ETF</Term>, holds about 125 US stocks and sells
          none short.
          <Cite source={SOURCES.ISHARES_MTUM} /> Because it only buys, it rises
          and falls with the market, besides tilting towards the stocks that
          rose the most. It fell {facts.year2022} in 2022, rose {facts.year2024}{' '}
          in 2024 and {facts.year2025} in 2025, and as of {facts.date2026} it
          was up {facts.year2026} for the year.
          <Cite source={SOURCES.ISHARES_MTUM_FACT_SHEET} />
          <Cite source={SOURCES.ISHARES_MTUM} />
        </p>
      </Prose>
      <MtumFigure />
    </LessonSection>
  )
}
