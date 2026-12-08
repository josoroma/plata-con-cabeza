import { FEEDBACK_DOTS } from '@/app/(es)/simulador/constants'
import type { FeedbackLineProps } from '@/app/(es)/simulador/types'
import { cn } from '@/lib/utils'

/** What the last action did, in words, read aloud by screen readers. */
export const FeedbackLine = ({ feedback }: FeedbackLineProps) => (
  <p
    aria-live='polite'
    className='flex min-h-16 gap-2.5 border-t px-5 py-3.5 text-sm leading-6'
  >
    <span
      aria-hidden
      className={cn(
        'mt-2 size-2 shrink-0 rounded-full',
        FEEDBACK_DOTS[feedback.tone],
      )}
    />
    <span>{feedback.text}</span>
  </p>
)
