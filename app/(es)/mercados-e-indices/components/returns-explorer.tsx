'use client'

import { useReturnsExplorer } from '@/app/(es)/mercados-e-indices/hooks/use-returns-explorer'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const ReturnsExplorer = () => {
  const view = useReturnsExplorer()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Rendimiento de cada año calendario'
      caption={
        <>
          Rendimientos en dólares, sin descontar inflación. Describen el pasado
          y no anticipan resultados futuros.
          {view.sources.map((source) => (
            <Cite key={source.id} source={source} />
          ))}
        </>
      }
    >
      <div className='px-5 pb-3'>
        <ChoiceField
          label='Índice'
          options={view.choice.options}
          value={view.choice.value}
          onChange={view.choice.onChange}
        />
      </div>
      <BarsChart
        label={view.label}
        data={view.data}
        series={view.series}
        xKey='year'
        yFormat='signed-percent'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
