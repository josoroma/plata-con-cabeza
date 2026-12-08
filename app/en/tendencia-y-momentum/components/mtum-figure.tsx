import { mtumData } from '@/app/(es)/tendencia-y-momentum/utils'
import { MTUM_SERIES, SOURCES } from '@/app/en/tendencia-y-momentum/constants'
import { mtumFacts, mtumLabel } from '@/app/en/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const MtumFigure = () => {
  const facts = mtumFacts()

  return (
    <FigureFrame
      kind='Chart'
      title='MTUM, a momentum fund that only buys, year by year'
      caption={
        <>
          Return at net asset value, in dollars. From 2021 to 2025, according to
          the fund’s fact sheet.
          <Cite source={SOURCES.ISHARES_MTUM_FACT_SHEET} /> 2026, from January 1
          to {facts.date2026}.
          <Cite source={SOURCES.ISHARES_MTUM} />
        </>
      }
    >
      <BarsChart
        label={mtumLabel()}
        data={mtumData()}
        series={MTUM_SERIES}
        xKey='periodo'
        yFormat='percent'
        size='sm'
      />
    </FigureFrame>
  )
}
