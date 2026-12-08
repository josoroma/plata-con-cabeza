import Link from 'next/link'

import { CarryLab } from '@/app/en/reversion-y-pares/components/carry-lab'
import { SOURCES, TERMS } from '@/app/en/reversion-y-pares/constants'
import { costaRicaFacts } from '@/app/en/reversion-y-pares/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CarrySection = () => {
  const facts = costaRicaFacts()

  return (
    <LessonSection
      id='carry'
      title='Carry collects the rate gap and bears the currency risk'
    >
      <Prose>
        <p>
          <Term term={TERMS.CARRY}>Carry</Term> is what an asset yields if its
          price does not change: the interest on a currency, the dividend on a
          stock, what is earned by rolling over a futures contract. A carry
          strategy, or carry trade, buys what pays the most carry and funds
          itself with what pays the least. Koijen, Moskowitz, Pedersen and Vrugt
          showed that carry predicted returns in stocks and bonds from several
          countries, currencies, commodities, US Treasury bonds, credit and
          index options.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          To compare strategies with different risks, the authors used the
          Sharpe ratio, which divides the return above the risk-free rate by its
          volatility. Within each asset class, carry had an average annual ratio
          of 0.74, against 0.21 for passive exposure to those same assets.
          Combined across all classes, it reached 1.10, against 0.47 for a
          diversified passive portfolio, in the study’s data, which run to
          September 2012. The authors warn that trading carry costs more than
          holding the passive position.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          The three worst drawdowns of global carry ran from August 1972 to
          September 1975, from March 1980 to June 1982 and from August 2008 to
          February 2009, all during global recessions. In those drawdowns, carry
          lost in every asset class at once and did worse than passive exposure.
          <Cite source={SOURCES.KOIJEN_2013} />
        </p>
        <p>
          In currencies, the loss arrives all at once. Brunnermeier, Nagel and
          Pedersen found that, against low-rate currencies, high-rate currencies
          suffer more sudden crashes than sudden jumps, because carry positions
          are unwound abruptly when risk appetite and the ease of getting
          funding drop.
          <Cite source={SOURCES.BRUNNERMEIER_2008} />
        </p>
        <p>
          Something like this happened in early August 2024. A weak piece of US
          economic data moved the markets, and the unwinding of leveraged
          positions in stocks and currencies amplified the reaction. Currency
          carry suffered from the cutting of debt and from the higher margins
          that intermediaries demanded. The Bank for International Settlements
          estimated, roughly, that carry positions funded in yen added up to
          about 40 trillion yen, close to $250 billion, and warned that the
          figure was probably too low.
          <Cite source={SOURCES.BIS_2024} /> On August 5, the Nikkei 225 index
          of the Tokyo stock exchange fell about 12%, its worst day since
          October 1987, and the next day it had its biggest rise since 2008.
          <Cite source={SOURCES.REUTERS_NIKKEI_2024} /> According to the same
          analysis by the Bank for International Settlements, markets stabilised
          quickly.
          <Cite source={SOURCES.BIS_2024} />
        </p>
        <p>
          On the US stock market there was a currency carry ETF, the Invesco DB
          G10 Currency Harvest Fund (DBV), which bought the highest-rate
          currencies in the G10, a group of ten developed-country currencies,
          and sold the lowest-rate ones. According to a summary of a supplement
          to its prospectus filed with the SEC, the fund was liquidated in March
          2023.
          <Cite source={SOURCES.SEC_DBV_2023} />
        </p>
      </Prose>
      <Callout tone='tico' title='The carry of a saver in Costa Rica'>
        <p>
          As of December 6, 2026, the{' '}
          <Term term={TERMS.TPM}>monetary policy rate</Term> (Tasa de Política
          Monetaria, TPM) of the Banco Central de Costa Rica (BCCR, the
          country’s central bank) had been {facts.tpm} since {facts.tpmSince},
          <Cite source={SOURCES.BCCR_TPM_2026_11} /> below the range of{' '}
          {facts.fedLow} to {facts.fedHigh} that the US Federal Reserve had held
          since {facts.fedSince}.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> In deposits, the gap ran the
          other way: in September 2026, deposits of 360 to 539 days paid on
          average {facts.colonesDeposit} in colones and {facts.dollarsDeposit}{' '}
          in dollars, before taxes.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> A saver gets the carry of
          those deposit rates, not that of the central banks’ rates.
        </p>
        <p>
          As of December 6, 2026, the{' '}
          <Term term={TERMS.RETENCION_EN_LA_FUENTE}>withholding tax</Term> on
          the interest from a certificado de depósito a plazo (CDP, a fixed-term
          deposit certificate) was, as a general rule, {facts.withholding}.
          <Cite source={SOURCES.LEY_9635} />
          <Cite source={SOURCES.BAC_CDP} /> With those rates and that
          withholding, a year of deposit in colones leaves more colones than one
          in dollars, unless the dollar rises more than {facts.breakEven} over
          the year. Confirm your own case with a tax professional.
        </p>
        <p>
          The{' '}
          <Term term={TERMS.PREMIO_POR_AHORRAR_EN_COLONES}>
            premium for saving in colones
          </Term>
          , which the{' '}
          <Link href='/en/costa-rica'>Investing from Costa Rica</Link> lesson
          introduces, does a similar calculation with the exchange-rate change
          the market expects. In September 2026 it was {facts.premiumLatest}{' '}
          percentage points for those terms, practically zero.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> The colón’s extra rate
          barely made up for the depreciation the market expected.
        </p>
      </Callout>
      <Prose>
        <p>
          The lab compares a year of saving in each currency, measured in
          colones at maturity. The rates start from the September 2026 averages,
          and the change in the dollar over the year is an assumption you
          choose.
        </p>
      </Prose>
      <CarryLab />
      <Prose>
        <p>
          A single year of exchange-rate moves can shift far more than that rate
          gap. On <Term term={TERMS.MONEX}>Monex</Term>, the central bank’s
          wholesale dollar market, the dollar reached {facts.peak} on{' '}
          {facts.peakDate}, {facts.rise2022} more than at the close of 2021.
          <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} /> On {facts.lowDate} it
          fell to {facts.low}, the lowest level since the series began, in
          December 2007.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> In 2026 alone,
          through {facts.range2026To}, it moved between {facts.low2026} and{' '}
          {facts.high2026}, a difference of about {facts.swing2026}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_11} /> In 2018, the
          dollar rose almost 7% against the colón.
          <Cite source={SOURCES.DELFINO_TIPO_DE_CAMBIO_2018} />
        </p>
        <p>
          The expected change also misses. In March 2025, the premium for saving
          in colones stood at {facts.premiumEarly} points: according to the
          market, the colón was going to depreciate by more than the rate gap
          made up for.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> The opposite happened. In
          December 2026, the dollar cost less than at any time from 2023 to
          2025, when its low was {facts.low2023To2025}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_11} />
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} />
        </p>
        <p>
          Carry also shows up in debts. In September 2026, loans in colones were
          agreed at an average of {facts.colonesLoan} and loans in dollars at{' '}
          {facts.dollarsLoan}.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Someone who earns a salary
          in colones and borrows in dollars because the rate is lower is doing a
          carry trade: they fund themselves in the low-rate currency and live in
          the high-rate one. Between the June 2022 peak and December 2026, the
          dollar became much cheaper and that bet paid off. A sharp depreciation
          of the colón, like the one in 2018 or in the first half of 2022, turns
          it against them, because each dollar payment costs more colones while
          the salary stays the same. The{' '}
          <Link href='/en/portafolio'>building a portfolio</Link> lesson shows
          how that payment moves with the exchange rate.
        </p>
      </Prose>
    </LessonSection>
  )
}
