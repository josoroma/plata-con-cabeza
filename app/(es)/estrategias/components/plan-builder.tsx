'use client'

import { PlanFieldInput } from '@/app/(es)/estrategias/components/plan-field-input'
import { PlanSheet } from '@/app/(es)/estrategias/components/plan-sheet'
import { usePlanBuilder } from '@/app/(es)/estrategias/hooks/use-plan-builder'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const PlanBuilder = () => {
  const plan = usePlanBuilder()

  return (
    <FigureFrame
      kind='Práctica'
      title='Su plan en una página'
      caption='Lo que escriba se guarda solo en este navegador, en su almacenamiento local. No sale de su computadora ni de su teléfono.'
    >
      <div className='grid gap-5 px-5 pb-5 lg:grid-cols-2'>
        <div className='grid content-start gap-4'>
          {plan.fields.map((field) => (
            <PlanFieldInput key={field.id} field={field} />
          ))}
        </div>
        <PlanSheet rows={plan.rows} progress={plan.progress} />
      </div>
      <div className='flex justify-end border-t px-5 py-3'>
        <Button
          variant='outline'
          size='sm'
          onClick={plan.onClear}
          disabled={!plan.canClear}
        >
          Borrar el plan
        </Button>
      </div>
    </FigureFrame>
  )
}
