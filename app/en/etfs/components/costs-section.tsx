import { FeeDragSimulator } from '@/app/en/etfs/components/fee-drag-simulator'
import { SOURCES, TERMS } from '@/app/en/etfs/constants'
import { costFacts, evidenceFacts, factsDate } from '@/app/en/etfs/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const facts = costFacts()
  const evidence = evidenceFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='costos' title='What you pay without getting a bill'>
      <Prose>
        <p>
          The most visible cost of an ETF is its{' '}
          <Term term={TERMS.GASTOS_CORRIENTES}>ongoing charges</Term> (TER, or
          expense ratio on US pages): a yearly percentage the fund takes out of
          its own value, day by day, without sending you a bill. As of {asOf},
          IVV charged {facts.ivvFee} a year and SPY {facts.spyFee}, both on the
          S&amp;P 500.
          <Cite source={SOURCES.ISHARES_IVV} />
          <Cite source={SOURCES.SSGA_SPY} /> On {facts.balance}, that comes to{' '}
          {facts.ivvDollars} and {facts.spyDollars} a year.
        </p>
        <p>
          Every purchase and every sale also pays the{' '}
          <Term term={TERMS.DIFERENCIAL}>spread</Term> between the buying price
          and the selling price. The IVV and SPY pages publish theirs: the
          median over the previous 30 days was {facts.ivvSpread} for IVV and{' '}
          {facts.spySpread} for SPY.
          <Cite source={SOURCES.ISHARES_IVV} />
          <Cite source={SOURCES.SSGA_SPY} /> In European funds, which spread
          their trading across several exchanges, the on-screen spread can look
          wider.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          The broker charges its own commission. For example, on Interactive
          Brokers’ fixed-rate plan, a purchase of US stocks or ETFs pays{' '}
          {facts.perShare} per share, with a minimum of {facts.minimum} per
          order.
          <Cite source={SOURCES.IBKR_COMISIONES} /> On a {facts.smallOrder}{' '}
          purchase, that minimum is {facts.smallOrderShare} of the amount.
        </p>
        <p>
          The{' '}
          <Term term={TERMS.DIFERENCIA_DE_SEGUIMIENTO}>
            tracking difference
          </Term>{' '}
          gathers what happens inside the fund: the fee, the taxes withheld on
          dividends, trading costs and what the fund earns by lending
          securities. In the ten years ending {facts.trackingDate}, SPY returned{' '}
          {facts.spyFund} a year in dollars, after its costs, and the S&amp;P
          500 {facts.spyIndex}: {facts.spyGap} points less per year, a little
          more than its {facts.spyFee} fee.
          <Cite source={SOURCES.SSGA_SPY} />
        </p>
        <p>
          In funds of stocks from the whole world or from emerging markets, the
          taxes withheld on dividends can weigh more than the fee, and the TER
          does not show them. MSCI publishes each index in two versions: gross,
          with dividends in full, and net, after those withholdings. In 2025, in
          dollars, the MSCI ACWI returned {facts.acwiGross} in the gross version
          and {facts.acwiNet} in the net one; the MSCI Emerging Markets,{' '}
          {facts.emGross} and {facts.emNet}.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.MSCI_EM} /> That is {facts.acwiGap} and{' '}
          {facts.emGap} points in one year, more than the yearly fee of ISAC (
          {facts.isacFee}) or EIMI ({facts.eimiFee}).
          <Cite source={SOURCES.JUSTETF_ISAC} />
          <Cite source={SOURCES.JUSTETF_EIMI} />
        </p>
        <p>
          The fee is charged every year on the whole balance, including what the
          fund has already earned, so its effect grows over time. The simulator
          compares two funds that return the same before costs and differ only
          in what they charge.
        </p>
      </Prose>
      <FeeDragSimulator />
      <Prose>
        <h3>In 2025, most active funds fell behind their index</h3>
        <p>
          An <Term term={TERMS.GESTION_ACTIVA}>actively managed</Term> fund
          tries to beat its index by choosing what to buy and when. S&amp;P Dow
          Jones Indices measures twice a year how many succeed, in its SPIVA
          reports. According to InvestmentNews’ article on the year-end 2025
          report, {evidence.largeCap2025} of active US large-company funds
          returned less than the S&amp;P 500 in 2025, against{' '}
          {evidence.largeCap2024} in 2024. Averaged across the stock fund
          categories, the share was {evidence.equityAverage2025}.
          <Cite source={SOURCES.SPIVA_2025} /> Among large-company funds, it was{' '}
          {evidence.largeCapFirstHalf2026} in the first half of 2026, according
          to a summary of the mid-year report.
          <Cite source={SOURCES.SPIVA_MID_2026} />
        </p>
        <p>
          The index did not win in every category. Among small-company funds,{' '}
          {evidence.smallCap2025} fell short of their benchmark in 2025, so that
          year most of them beat it.
          <Cite source={SOURCES.SPIVA_2025} /> Single-year figures change a lot
          from one period to the next and are not enough to judge active
          management. The fee, by contrast, is known in advance: a fund that
          charges one point more a year needs to return, before costs, one point
          more than the index to end up level with a cheap index fund.
        </p>
      </Prose>
    </LessonSection>
  )
}
