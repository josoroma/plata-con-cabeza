import type { SessionDebriefProps } from '@/app/(es)/simulador/types'

/** The end of a session: which market it was and what the trades show. */
export const SessionDebrief = ({ summary }: SessionDebriefProps) => (
  <div className='flex flex-col gap-2 border-t px-5 py-4 text-sm leading-6'>
    <p className='font-heading text-base font-semibold tracking-tight text-balance'>
      {summary.title}
    </p>
    <p>{summary.reveal}</p>
    <p>{summary.debrief.text}</p>
    <p className='text-muted-foreground'>{summary.debrief.comparison}</p>
    <p className='text-muted-foreground'>
      To keep going with the same account, load another market above.
    </p>
  </div>
)
