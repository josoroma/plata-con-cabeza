'use client'

import { PLAN_MAX_LENGTH } from '@/app/(es)/estrategias/constants'
import type { PlanFieldInputProps } from '@/app/(es)/estrategias/types'

/** One part of the plan: a question and a short answer box. */
export const PlanFieldInput = ({ field }: PlanFieldInputProps) => (
  <label className='grid gap-1'>
    <span className='text-sm font-medium'>{field.label}</span>
    <span className='text-xs leading-5 text-muted-foreground'>
      {field.hint}
    </span>
    <textarea
      value={field.value}
      placeholder={field.placeholder}
      onChange={field.onChange}
      maxLength={PLAN_MAX_LENGTH}
      rows={2}
      spellCheck
      className='mt-1 w-full resize-y rounded-2xl border bg-background px-3.5 py-2.5 text-sm leading-6 transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 dark:bg-input/30'
    />
  </label>
)
