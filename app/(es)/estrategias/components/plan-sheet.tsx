import type { PlanSheetProps } from '@/app/(es)/estrategias/types'
import { cn } from '@/lib/utils'

/** The plan read back as one page, with the missing parts marked. */
export const PlanSheet = ({ rows, progress }: PlanSheetProps) => (
  <section
    aria-label='Plan de trading escrito'
    className='rounded-3xl border bg-background p-4 sm:p-5'
  >
    <div className='flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1'>
      <h3 className='font-heading text-base font-semibold tracking-tight'>
        Plan de trading
      </h3>
      <p aria-live='polite' className='text-xs text-muted-foreground'>
        {progress}
      </p>
    </div>
    <dl className='mt-4 grid gap-3 text-sm leading-6'>
      {rows.map((row) => (
        <div key={row.id} className='grid gap-0.5 border-t pt-3'>
          <dt className='font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            {row.label}
          </dt>
          <dd
            className={cn(
              'break-words',
              !row.isDone && 'text-muted-foreground italic',
            )}
          >
            {row.text}
          </dd>
        </div>
      ))}
    </dl>
  </section>
)
