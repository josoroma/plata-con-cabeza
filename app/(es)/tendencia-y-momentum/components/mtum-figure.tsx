import { MTUM_SERIES, SOURCES } from '@/app/(es)/tendencia-y-momentum/constants'
import {
  mtumData,
  mtumFacts,
  mtumLabel,
} from '@/app/(es)/tendencia-y-momentum/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const MtumFigure = () => {
  const facts = mtumFacts()

  return (
    <FigureFrame
      kind='Gráfico'
      title='MTUM, un fondo de momentum que solo compra, año por año'
      caption={
        <>
          Rendimiento según el valor liquidativo, en dólares. De 2021 a 2025,
          según la hoja informativa del fondo.
          <Cite source={SOURCES.ISHARES_MTUM_FACT_SHEET} /> 2026, del 1 de enero
          al {facts.date2026}.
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
