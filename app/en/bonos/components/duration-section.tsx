import { DurationShock } from '@/app/en/bonos/components/duration-shock'
import { SOURCES, TERMS } from '@/app/en/bonos/constants'
import { durationFacts, fundChart } from '@/app/en/bonos/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DurationSection = () => {
  const facts = durationFacts()
  const chart = fundChart()

  return (
    <LessonSection
      id='duracion'
      title='Duration measures how far the price moves'
    >
      <Prose>
        <p>
          <Term term={TERMS.DURACION}>Duration</Term> sums up in one number how
          much a bond’s price reacts to the rate. It is measured in years: it is
          the average time in which the bond pays the money back, with each
          payment weighted by its value today. To estimate the price, people use
          a variant, modified duration: if the rate rises one percentage point,
          the price falls about 1% for each year of modified duration.
          <Cite source={SOURCES.WIKIPEDIA_DURATION} /> With a duration of 7
          years, a one-point rise takes about 7% off the price.
        </p>
        <p>
          Two things lengthen duration: more years to maturity and a lower
          coupon, because with a low coupon almost all the money arrives at the
          end. Bought at par, a 10-year bond with a 5% coupon has a modified
          duration of {facts.modHigh}; with a 1.5% coupon, {facts.modLow}.
        </p>
        <p>
          The 10-year US Treasury bond yielded {facts.tenYearStart} on December
          31, 2021 and {facts.tenYearEnd} a year later, and the 2-year went from{' '}
          {facts.twoYearStart} to {facts.twoYearEnd}.
          <Cite source={SOURCES.FRED_TREASURY} /> That year, the Federal Reserve
          raised its rate seven times.
          <Cite source={SOURCES.FED_OPEN_MARKET} /> The 10-year bond lost{' '}
          {facts.tenYearLoss}, counting its interest.
          <Cite source={SOURCES.DAMODARAN} /> The US aggregate bond index lost{' '}
          {facts.aggregateLoss}, the worst year in a series that starts in 1990;
          the next worst had been 1994, with a drop of {facts.aggregate1994}.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
        </p>
        <p>
          A 10-year bond bought at par at the end of 2021, with a{' '}
          {facts.coupon2022} coupon, was a year later a {facts.yearsLeft2022}{' '}
          bond in a market that asked for about {facts.tenYearEnd}. Its price:{' '}
          {facts.price2022} per 100, {facts.priceLoss2022} less.
        </p>
      </Prose>
      <DurationShock />
      <Prose>
        <p>
          If you hold a bond to maturity and the issuer pays, you receive the
          100 of face value: the fall in price along the way does not change
          what you collect at the end, although inflation can still take away
          some of its value. A bond fund never matures. It sells the bonds that
          get shorter and buys others to keep its duration, so its price has no
          date by which it must return to where it was. A US aggregate bond fund
          (BND) fell {facts.fundFall} between August 2020 and October 2022, with
          interest reinvested, and as of November 30, 2026 it had not returned
          to that peak.
          <Cite source={SOURCES.LAZY_BND} /> In exchange, the fund buys new
          bonds at the new rates, and when rates rise, the interest it collects
          rises too.
        </p>
        <p>
          In 2026 something similar happened, on a small scale. From December
          31, 2025 to December 3, 2026, the yield on the 10-year Treasury bond
          rose from {facts.tenYearEnd2025} to {facts.tenYearLatest},{' '}
          {facts.rise2026} more.
          <Cite source={SOURCES.FRED_TREASURY} /> The funds with more duration
          ended further down.
        </p>
      </Prose>
      <FigureFrame
        title='Five bond funds in 2026, from shortest to longest duration'
        caption={
          <>
            Return in dollars from January 1 to December 3, 2026, based on the
            value of each fund’s assets. Effective duration: {facts.durations}.
            AGG holds investment-grade US bonds; the other four, Treasury bonds.
            <Cite source={SOURCES.ISHARES_SGOV} />
            <Cite source={SOURCES.ISHARES_SHY} />
            <Cite source={SOURCES.ISHARES_AGG} />
            <Cite source={SOURCES.ISHARES_IEF} />
            <Cite source={SOURCES.ISHARES_TLT} />
          </>
        }
      >
        <BarsChart
          label={chart.label}
          data={chart.data}
          series={chart.series}
          xKey='fund'
          yFormat='percent'
        />
      </FigureFrame>
      <Callout tone='cuidado' title='A safe payment is not a safe price'>
        <p>
          A US Treasury bond fund has almost no default risk, but it does have
          price risk. {facts.longFund} had a duration of {facts.longDuration} as
          of December 3, 2026:
          <Cite source={SOURCES.ISHARES_TLT} /> if rates rise one point, its
          price falls about {facts.longRule}. If you keep the money you will
          need in a year there, you may have to sell right after a rise. If the
          money has a date, compare that date with the duration of what you buy.
        </p>
      </Callout>
    </LessonSection>
  )
}
