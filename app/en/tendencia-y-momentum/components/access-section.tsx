import Link from 'next/link'

import { FundTable } from '@/app/en/tendencia-y-momentum/components/fund-table'
import { SOURCES, TERMS } from '@/app/en/tendencia-y-momentum/constants'
import {
  costaRicaFacts,
  fundFacts,
  liveFacts,
} from '@/app/en/tendencia-y-momentum/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AccessSection = () => {
  const funds = fundFacts()
  const live = liveFacts()
  const local = costaRicaFacts()

  return (
    <LessonSection
      id='desde-costa-rica'
      title='From Costa Rica you get there with a fund or a rule of your own'
    >
      <Prose>
        <p>
          There are three ways to add trend or momentum to a portfolio. One is a
          managed futures ETF, which buys and sells futures contracts according
          to rules, like the funds the SG Trend Index follows. Another is an
          equity ETF with momentum, which only buys. The third is a rule of your
          own, applied from an{' '}
          <Link href='/en/costa-rica#exterior'>account abroad</Link>.
        </p>
        <p>
          As of December 7, 2026, the three managed futures ETFs in the table
          had <Term term={TERMS.GASTOS_CORRIENTES}>ongoing charges</Term> of
          between {funds.lowFee} and {funds.highFee} a year, and MTUM,{' '}
          {funds.mtumFee}. The result of each one is measured by its{' '}
          <Term term={TERMS.VALOR_LIQUIDATIVO}>net asset value</Term>.
        </p>
      </Prose>
      <FundTable />
      <Prose>
        <p>
          Two funds with the same label can have very different results. As of{' '}
          {funds.yearDate}, KMLM was at {funds.kmlmYear} for the year and CTA at{' '}
          {funds.ctaYear}.
          <Cite source={SOURCES.KRANESHARES_KMLM} />
          <Cite source={SOURCES.SIMPLIFY_CTA} /> The SG Trend Index was up{' '}
          {live.year2026} as of {live.date2026}.
          <Cite source={SOURCES.SG_TREND_2026} /> Each fund chooses which
          markets it trades (KMLM and CTA do not use equity futures), with which
          rules and how much it charges, and DBMF tries to imitate the result of
          the largest funds. Choosing one also means choosing a design, with its
          own good and bad years. Among the funds in the SG Trend Index, Man
          Group calculated that the difference between the best and the worst
          has generally been about {funds.dispersion} percentage points in a
          calendar year, and sometimes close to double that.
          <Cite source={SOURCES.MAN_TREND_2025} />
        </p>
        <p>
          A rule of your own with equity or bond ETFs is easy to write and to
          automate, but it covers few markets. Doing it with futures, as in the
          studies, requires large contracts, margin deposits, rolling each
          contract over before it expires and access to dozens of markets, and
          every trade pays commissions and spreads. The{' '}
          <Link href='/en/bots-de-trading'>trading bots</Link> lesson covers the
          automation side.
        </p>
      </Prose>
      <Callout
        tone='tico'
        title='The exchange rate and the domicile also take their cut'
      >
        <p>
          These funds trade in dollars. On {local.rateDate}, at the counter,
          banks were buying the dollar at {local.buy} or less and selling it at{' '}
          {local.sell} or more.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> Even with the
          narrowest <Term term={TERMS.DIFERENCIAL}>spread</Term> that day,
          changing colones into dollars and back into colones cost about{' '}
          {local.roundTrip}, before any commission. The{' '}
          <Link href='/en/costa-rica#exterior'>Investing from Costa Rica</Link>{' '}
          lesson compares accounts abroad and what they cost.
        </p>
        <p>
          The four funds in the table have their{' '}
          <Term term={TERMS.DOMICILIO}>domicile</Term> in the United States. As
          of December 6, 2026, if a person who is neither a citizen nor a
          resident of that country dies with assets located there worth more
          than {local.threshold}, their estate must file a US{' '}
          <Term term={TERMS.IMPUESTO_SUCESORIO}>estate tax</Term> return.
          <Cite source={SOURCES.IRS_SUCESIONES} /> These funds can also pay
          distributions: KMLM paid {local.distribution} per share, with an
          ex-dividend date of {local.distributionDate}.
          <Cite source={SOURCES.KRANESHARES_KMLM} /> The{' '}
          <Link href='/en/etfs#domicilio'>ETFs</Link> lesson explains what the
          United States withholds on those payments, which assets count for the
          estate tax and what changes with a fund domiciled in Ireland. Confirm
          your own case with a tax professional.
        </p>
      </Callout>
      <Callout
        tone='cuidado'
        title='Flat stretches push people out before the good years'
      >
        <p>
          One way to lose money with trend following is to get in after a very
          good year and sell in the next bad stretch. The SG Trend Index lost{' '}
          {live.firstHalf2025} from January 1 to {live.firstHalf2025Date},
          closed that year with a gain of {live.year2025} and as of{' '}
          {live.date2026} was up {live.year2026} in 2026.
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} />
          <Cite source={SOURCES.SG_TREND_2026} /> Anyone who sold in mid-2025
          kept the loss and missed the recovery. Morningstar calculated that the{' '}
          <Term term={TERMS.BRECHA_COMPORTAMIENTO}>behaviour gap</Term> was
          about {local.calmGap} percentage points a year in the fifth of funds
          with the least volatility and more than {local.wildGap} points in the
          most volatile fifth, over the ten years that ended on December 31,
          2025.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> The{' '}
          <Link href='/en/portafolio#conducta'>portfolio</Link> lesson shows how
          a written plan holds those decisions back.
        </p>
        <p>
          A fund or an account that follows the trend with leverage multiplies
          those stretches. With double the exposure, a fall like the one in the
          first half of 2025 comes close to {live.doubledFirstHalf2025}, before
          costs and interest. The{' '}
          <Link href='/en/gestion-de-riesgo#apalancamiento'>
            risk management
          </Link>{' '}
          lesson shows how leverage brings liquidation closer.
        </p>
      </Callout>
    </LessonSection>
  )
}
