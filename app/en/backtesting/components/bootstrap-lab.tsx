'use client'

import { useBootstrapLab } from '@/app/en/backtesting/hooks/use-bootstrap-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const BootstrapLab = () => {
  const lab = useBootstrapLab()

  return (
    <FigureFrame
      kind='Lab'
      title='A thousand histories with the same trades'
      caption={lab.caption}
    >
      <div className='flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-5 pb-3'>
        <div className='flex min-w-0 flex-col gap-2'>
          <p aria-hidden className='text-sm text-muted-foreground'>
            How each history is built
          </p>
          <ChoiceField
            label='How each history is built'
            options={lab.mode.options}
            value={lab.mode.value}
            onChange={lab.mode.onChange}
          />
        </div>
        <Button variant='outline' size='sm' onClick={lab.onStory}>
          Another original history
        </Button>
      </div>
      <BarsChart
        label={lab.label}
        data={lab.data}
        series={lab.series}
        xKey='tramo'
        yFormat='percent'
      />
      <StatRow stats={lab.stats} className='border-t' />
      <Reading>{lab.reading}</Reading>
    </FigureFrame>
  )
}
