import Link from 'next/link'

import { FACTOR_FUND_COLUMNS } from '@/app/(es)/reversion-y-pares/constants'
import { PatienceLab } from '@/app/en/reversion-y-pares/components/patience-lab'
import { SOURCES, TERMS } from '@/app/en/reversion-y-pares/constants'
import { factorFundRows, premiumFacts } from '@/app/en/reversion-y-pares/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PremiumsSection = () => {
  const facts = premiumFacts()
  const rows = factorFundRows()

  return (
    <LessonSection
      id='primas'
      title='Premiums exist, but they pay out over decades'
    >
      <Prose>
        <p>
          <Term term={TERMS.INVERSION_POR_FACTORES}>Factor investing</Term>{' '}
          tilts a portfolio toward stocks with a trait that research associated
          with higher returns over long periods. In 1992, Fama and French found
          that two measures, the size of the company and the ratio of its book
          value to its market price, together captured the differences in
          average return that, in US stocks, had been associated with beta,
          size, leverage, that same ratio and the ratio of earnings to price.
          When <Term term={TERMS.BETA}>beta</Term> was measured separately from
          size, higher-beta stocks did not return more on average.
          <Cite source={SOURCES.FAMA_FRENCH_1992} />
        </p>
        <p>
          <Term term={TERMS.ACCIONES_DE_VALOR}>Value stocks</Term> show how long
          a premium can go against you. According to Arnott, Harvey, Kalesnik
          and Linnainmaa, the Fama and French value factor, which buys cheap
          stocks and sells expensive ones short, had been losing since 2007, and
          by mid-2020 it had piled up a drop of close to 55%, the worst since
          1963. They attribute it partly to book value leaving out intangible
          assets, such as patents, brands and software, and above all to value
          stocks becoming cheaper relative to the rest: their relative valuation
          went from the top quarter of its history, in early 2007, to almost the
          bottom, in June 2020.
          <Cite source={SOURCES.ARNOTT_2021} />
        </p>
        <p>
          Afterwards, value beat growth again in some years. In 2022, the
          Russell 1000 Value index fell about 7.5% and the Russell 1000 Growth
          about 29%.
          <Cite source={SOURCES.FTSE_RUSSELL_2022} /> In 2026, through December
          3, the net asset value of the iShares VLUE ETF, which holds US value
          stocks, rose {facts.value}, and that of MTUM, a momentum fund,{' '}
          {facts.momentum}.
          <Cite source={SOURCES.ISHARES_VLUE} />
          <Cite source={SOURCES.ISHARES_MTUM} />
        </p>
        <h3>
          Profitability, quality and low volatility also have decades of data
        </h3>
        <p>
          Novy-Marx found that gross profit divided by assets predicted returns
          almost as well as the ratio of book value to price, and that
          profitable companies returned more even though they were more
          expensive and larger. Adding profitability improved value strategies
          considerably, especially among large, liquid stocks.
          <Cite source={SOURCES.NOVY_MARX_2010} /> Asness, Frazzini and Pedersen
          gave the name quality to a mix of safety, profitability, growth and
          good management. Quality stocks returned more, risk-adjusted, than
          low-quality ones, in the United States and in about 24 other
          countries.
          <Cite source={SOURCES.QMJ_2018} />
        </p>
        <p>
          Low volatility runs against the idea that more risk pays more. Baker,
          Bradley and Wurgler calculated that $1 invested in January 1968 in the
          least volatile US stocks grew to about $60 by the end of 2008, while
          $1 in the most volatile ended at about 58 cents, without counting
          costs. They explain it by investors’ taste for stocks that resemble a
          lottery ticket and by benchmark indexes, which discourage professional
          managers from exploiting the difference.
          <Cite source={SOURCES.BAKER_2011} />
        </p>
        <p>
          Frazzini and Pedersen gave another explanation: investors who face
          limits on borrowing buy high-beta stocks to seek more return, and push
          their prices up. Their factor, which buys low-beta assets with
          leverage and sells high-beta ones, had significant risk-adjusted
          returns in stocks from the United States and 20 other markets, in
          Treasury bonds, in corporate bonds and in futures, and did poorly when
          funding became harder to get.
          <Cite source={SOURCES.BAB_2010} /> Novy-Marx and Velikov challenged
          it: according to them, the result depends on an unusual way of
          estimating beta, and it can be reproduced with portfolios that give
          too much weight to tiny stocks.
          <Cite source={SOURCES.NOVY_MARX_VELIKOV_2022} />
        </p>
        <p>
          Size, on its own, drew criticism for a weak track record that changes
          over time and is concentrated in the tiniest companies. Asness and his
          co-authors found that, once small quality companies were separated
          from low-quality ones, the size premium became stable over time and
          appeared in about 30 industries and 24 markets.
          <Cite source={SOURCES.ASNESS_SIZE_2018} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Five factor funds listed in the United States'
        caption={
          <>
            Data from each issuer. For the iShares funds, net assets as of
            December 4, 2026 and net asset value return in 2026 through December
            3; for AVUV, return through November 30 and expense ratio as of
            January 1, 2026. Past returns, in dollars and before taxes. They are
            examples for comparing features, not a recommendation.
            <Cite source={SOURCES.ISHARES_MTUM} />
            <Cite source={SOURCES.ISHARES_QUAL} />
            <Cite source={SOURCES.ISHARES_USMV} />
            <Cite source={SOURCES.ISHARES_VLUE} />
            <Cite source={SOURCES.AVANTIS_AVUV} />
          </>
        }
      >
        <CompareTable
          caption='Factor, expense ratio, net assets, inception date, number of holdings and 2026 return of five factor ETFs'
          rowHeader='Feature'
          columns={FACTOR_FUND_COLUMNS}
          rows={rows}
        />
      </FigureFrame>
      <Prose>
        <h3>A factor fund buys only one side of the premium</h3>
        <p>
          The factors in the studies buy one group of stocks and sell another
          short. The funds in the table only buy: they tilt a stock portfolio
          toward the trait, so most of what they return is the market’s return,
          and the premium shows in the difference between one fund and another,
          like the one between VLUE and MTUM in 2026. Before comparing funds
          like these from Costa Rica, check where each one is domiciled: the{' '}
          <Link href='/en/etfs'>ETFs</Link> lesson explains how the withholding
          on dividends and the estate tax change with that domicile. Momentum
          has its own lesson,{' '}
          <Link href='/en/tendencia-y-momentum'>trend and momentum</Link>.
        </p>
        <p>
          The lab assumes an annual premium and a volatility, and calculates the
          probability that the cumulative premium is still negative after each
          number of years. Both values are assumptions, not estimates for any
          factor.
        </p>
      </Prose>
      <PatienceLab />
      <Callout tone='cuidado' title='Buying the factor after its best year'>
        <p>
          VLUE’s {facts.value} rise in 2026 came after a bad run that, for the
          value factor, began in 2007 and by mid-2020 had brought a drop of
          close to 55%.
          <Cite source={SOURCES.ISHARES_VLUE} />
          <Cite source={SOURCES.ARNOTT_2021} /> Whoever picks a factor by its
          last year buys after the rise. If they sell in the next bad run, they
          keep the drop and miss the recovery.
        </p>
        <p>
          Morningstar found that the gap between what funds returned and what
          their investors earned was wider in the more volatile funds.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> The{' '}
          <Link href='/en/portafolio'>building a portfolio</Link> lesson
          explains that gap and how a written investment policy settles the
          decision before the bad run arrives.
        </p>
      </Callout>
    </LessonSection>
  )
}
