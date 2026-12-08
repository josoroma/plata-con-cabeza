'use client'

import { LabSliders } from '@/app/en/costa-rica/components/lab-sliders'
import { SOURCES, WIRE_SERIES } from '@/app/en/costa-rica/constants'
import { useWireLab } from '@/app/en/costa-rica/hooks/use-wire-lab'
import { BarsChart } from '@/components/charts/bars-chart'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const WireLab = () => {
  const { fields, onReset, data, stats, reading } = useWireLab()

  return (
    <FigureFrame
      kind='Lab'
      title='What the bank charges for each transfer'
      caption={
        <>
          Each bar is the year’s total fees if the same amount is sent in 1, 2,
          4, 6, 12 or 24 transfers; the red one is the number you picked. Banco
          Nacional’s outgoing wire fee as compiled by Wise on October 11, 2024:
          0.35% of the amount plus $7, with a minimum of $22 and a maximum of
          $85.
          <Cite source={SOURCES.WISE_BNCR} /> It does not include the
          intermediary banks’ charges, the receiving bank’s fee or the exchange
          rate spread if the money starts in colones. BAC’s help centre does not
          publish the amount of its sending fee.
          <Cite source={SOURCES.BAC_ENVIAR} />
        </>
      }
    >
      <LabSliders fields={fields} onReset={onReset} />
      <BarsChart
        label='Bar chart: fees for the year depending on how many transfers carry the same yearly amount'
        data={data}
        series={WIRE_SERIES}
        xKey='envios'
        xFormat='number'
        yFormat='dollars'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
