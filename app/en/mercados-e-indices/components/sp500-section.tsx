import { SOURCES } from '@/app/en/mercados-e-indices/constants'
import { sp500Facts } from '@/app/en/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const Sp500Section = () => {
  const facts = sp500Facts()

  return (
    <LessonSection id='sp500' title='A committee decides who joins the S&P 500'>
      <Prose>
        <p>
          About 500 large US companies, from every sector, make up the S&amp;P
          500. S&amp;P Dow Jones Indices calculates it, and the list comes from
          a committee that chooses among the companies that meet the
          requirements.
          <Cite source={SOURCES.SP500_TR} />
        </p>
        <p>
          The requirements are public. On {facts.minimumCapSince}, S&amp;P set
          the minimum market value to join at {facts.minimumCap}. It reviews
          that minimum at the start of each quarter, so the figure in force may
          be different.
          <Cite source={SOURCES.SPDJI_UMBRALES_2025} /> The company must also
          have been trading for at least {facts.seasoningMonths} months, have
          enough shares in public hands and have made money, under US accounting
          rules, both in the latest quarter and over the sum of the last four.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          The earnings rule and the time-on-the-exchange rule keep out huge
          companies that still lose money or that have just started trading. In
          2026 S&amp;P consulted on whether to relax them for giant IPOs, and on{' '}
          {facts.rulesConfirmed}, it announced that the S&amp;P 500 would stay
          as it was.
          <Cite source={SOURCES.SPDJI_MEGACAP_2026} />
        </p>
        <p>
          On {facts.asOf}, the index had {facts.lines} lines for 500 companies,
          because some have more than one class of shares. Alphabet, Google’s
          parent company, held two places among the top ten.
          <Cite source={SOURCES.SSGA_SPY} /> On {facts.indexValueAsOf}, all of
          them together were worth {facts.indexValue}.
          <Cite source={SOURCES.SP500_TR} />
        </p>
        <p>
          On that same date, {facts.asOf}, the ten largest lines weighed{' '}
          {facts.topTen} in the portfolio of the SPY fund, which copies the
          index, and the information technology sector weighed {facts.tech}.
          <Cite source={SOURCES.SSGA_SPY} /> Three months earlier, on{' '}
          {facts.concentrationAsOf}, the ten largest came to{' '}
          {facts.topTenAugust} of the index, the twenty largest to{' '}
          {facts.topTwentyAugust} and the fifty largest to{' '}
          {facts.topFiftyAugust}.
          <Cite source={SOURCES.SP500_TR} /> With the December weights, anyone
          who bought the whole index put more than a third of their money in ten
          lines.
        </p>
      </Prose>
      <Callout tone='dato' title='Billion and billón are different amounts'>
        <p>
          In English, a billion is a thousand million and a trillion is a
          million million. Spanish calls a million million <em>un billón</em>,
          and writes a thousand million as <em>mil millones</em>. Index fact
          sheets and platforms write in English, and Costa Rican reports in
          Spanish: where a Spanish text says <em>billón</em>, read trillion.
        </p>
      </Callout>
    </LessonSection>
  )
}
