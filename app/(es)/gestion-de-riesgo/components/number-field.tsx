import type { NumberFieldProps } from '@/app/(es)/gestion-de-riesgo/types'
import { cn } from '@/lib/utils'

/** A labelled number box. The hook keeps the raw text, so it can be cleared. */
export const NumberField = ({
  label,
  value,
  step,
  prefix,
  onChange,
}: NumberFieldProps) => (
  <label className='flex flex-col gap-2 text-sm'>
    <span className='text-muted-foreground'>{label}</span>
    <span className='relative flex items-center'>
      {prefix && (
        <span
          aria-hidden
          className='pointer-events-none absolute left-4 font-mono text-muted-foreground'
        >
          {prefix}
        </span>
      )}
      <input
        type='number'
        inputMode='decimal'
        min={0}
        step={step}
        value={value}
        onChange={onChange}
        className={cn(
          'h-10 w-full rounded-4xl border bg-background pr-4 font-mono text-sm tabular-nums transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 dark:bg-input/30',
          prefix ? 'pl-8' : 'pl-4',
        )}
      />
    </span>
  </label>
)
