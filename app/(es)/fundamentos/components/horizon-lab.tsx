'use client'

import { HORIZON_SERIES, SOURCES } from '@/app/(es)/fundamentos/constants'
import { useHorizonLab } from '@/app/(es)/fundamentos/hooks/use-horizon-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SeriesLegend } from '@/components/charts/series-legend'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const HorizonLab = () => {
  const { value, options, onChange, data, stats, reading, label, period } =
    useHorizonLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='El peor y el mejor resultado según los años'
      caption={
        <>
          Rendimiento compuesto anual en dólares, antes de costos e impuestos,
          de todos los periodos de años calendario seguidos de {period}. Las
          acciones incluyen dividendos reinvertidos. Los periodos se superponen
          y son resultados pasados: no anticipan los que vienen.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.MSCI_WORLD} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </>
      }
    >
      <ControlGrid>
        <ChoiceField
          label='Activo'
          options={options}
          value={value}
          onChange={onChange}
        />
      </ControlGrid>
      <SeriesLegend series={HORIZON_SERIES} />
      <BarsChart
        label={label}
        data={data}
        series={HORIZON_SERIES}
        xKey='window'
        yFormat='percent'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
