'use client'

import { SOURCES } from '@/app/(es)/bonos/constants'
import { useInflationLab } from '@/app/(es)/bonos/hooks/use-inflation-lab'
import { ControlGrid } from '@/components/controls/control-grid'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const InflationLab = () => {
  const { fields, onReset, stats, reading } = useInflationLab()

  return (
    <FigureFrame
      kind='Laboratorio'
      title='TIPS o bono corriente: decide la inflación'
      caption={
        <>
          Rendimientos a 10 años del Tesoro al 3 de diciembre de 2026, antes de
          impuestos, para quien conserva el bono hasta el vencimiento.
          <Cite source={SOURCES.FRED_TREASURY} />
          <Cite source={SOURCES.FRED_REAL_AND_CREDIT} /> El TIPS se aproxima
          como su tasa real más la inflación. La inflación es un supuesto suyo,
          no un pronóstico.
        </>
      }
    >
      <ControlGrid>
        {fields.map((field) => (
          <SliderField
            key={field.id}
            label={field.label}
            display={field.display}
            value={field.value}
            min={field.min}
            max={field.max}
            step={field.step}
            onChange={field.onChange}
          />
        ))}
        <Button
          variant='outline'
          size='sm'
          className='self-end justify-self-start'
          onClick={onReset}
        >
          Volver al inicio
        </Button>
      </ControlGrid>
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
