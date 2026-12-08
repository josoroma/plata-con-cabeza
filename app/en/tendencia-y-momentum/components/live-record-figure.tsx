import { liveRecordData } from '@/app/(es)/tendencia-y-momentum/utils'
import { LIVE_SERIES, SOURCES } from '@/app/en/tendencia-y-momentum/constants'
import { liveFacts, liveRecordLabel } from '@/app/en/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const LiveRecordFigure = () => {
  const facts = liveFacts()

  return (
    <FigureFrame
      kind='Chart'
      title='Two indexes of managed futures funds, result by year'
      caption={
        <>
          2008 is the Barclay CTA Index, according to a press report.
          <Cite source={SOURCES.BARCLAY_CTA_2008} /> The other years are from
          the SG Trend Index: 2022, according to specialist press;
          <Cite source={SOURCES.FULLFX_2022} /> 2024, according to Alternatives
          Watch;
          <Cite source={SOURCES.SG_TREND_2025_H1} /> 2025, according to an asset
          manager that runs trend-following funds,
          <Cite source={SOURCES.SG_TREND_2025} /> and 2026, up to{' '}
          {facts.date2026}, according to a provisional estimate from Société
          Générale.
          <Cite source={SOURCES.SG_TREND_2026} /> The 2008, 2022, 2024 and 2025
          figures are approximate. The 2023 result could not be confirmed and is
          not shown. Nor could the currency of the figures be confirmed, or
          whether they take out all fees.
        </>
      }
    >
      <BarsChart
        label={liveRecordLabel()}
        data={liveRecordData()}
        series={LIVE_SERIES}
        xKey='periodo'
        yFormat='percent'
        size='sm'
      />
    </FigureFrame>
  )
}
