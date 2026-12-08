'use client'

import { PlanFieldInput } from '@/app/(es)/estrategias/components/plan-field-input'
import { PlanSheet } from '@/app/en/estrategias/components/plan-sheet'
import { usePlanBuilder } from '@/app/en/estrategias/hooks/use-plan-builder'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { Button } from '@/components/ui/button'

export const PlanBuilder = () => {
  const plan = usePlanBuilder()

  return (
    <FigureFrame
      kind='Practice'
      title='Your plan on one page'
      caption='What you write is saved only in this browser, in its local storage. It does not leave your computer or your phone.'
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
          Clear the plan
        </Button>
      </div>
    </FigureFrame>
  )
}
