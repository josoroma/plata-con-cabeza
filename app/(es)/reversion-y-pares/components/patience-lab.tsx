'use client'

import { LabSliders } from '@/app/(es)/reversion-y-pares/components/lab-sliders'
import { PATIENCE_SERIES } from '@/app/(es)/reversion-y-pares/constants'
import { usePatienceLab } from '@/app/(es)/reversion-y-pares/hooks/use-patience-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const PatienceLab = () => {
  const lab = usePatienceLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='Cuántos años puede una prima real pasar en contra'
      caption='Modelo de ejemplo: cada año la prima rinde un valor al azar con la media y la volatilidad de los controles, independiente de los demás años y con distribución normal. Los factores reales no cumplen esos supuestos al pie de la letra; el cálculo solo muestra cuánto azar cabe alrededor de una prima. El eje horizontal cuenta años.'
    >
      <LabSliders fields={lab.fields} onReset={lab.onReset} />
      <TrendChart
        label='Probabilidad de que la prima acumulada siga en negativo, de 1 a 20 años'
        data={lab.curve}
        series={PATIENCE_SERIES}
        xKey='anios'
        xFormat='number'
        yFormat='percent'
      />
      <SeriesLegend series={PATIENCE_SERIES} />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
