'use client'

import { useDrawdownExplorer } from '@/app/(es)/mercados-e-indices/hooks/use-drawdown-explorer'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const DrawdownExplorer = () => {
  const view = useDrawdownExplorer()

  return (
    <FigureFrame
      kind='Gráfico'
      title='Qué tan lejos de su máximo cerró cada año'
      caption={
        <>
          Cada barra mide la distancia entre el cierre de ese año y el cierre
          anual más alto hasta entonces. Cálculo propio con los rendimientos por
          año calendario; entre un cierre anual y el siguiente, el índice pudo
          caer más.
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
        yFormat='percent'
      />
      <StatRow stats={view.stats} className='border-t' />
      <Reading>{view.reading}</Reading>
    </FigureFrame>
  )
}
