import { Clock01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import type { LessonCardProps } from '@/app/(es)/types'

export const LessonCard = ({ lesson }: LessonCardProps) => (
  <Link
    href={lesson.href}
    className='group flex h-full flex-col gap-2 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-all hover:-translate-y-0.5 hover:bg-accent hover:shadow-md dark:ring-foreground/10'
  >
    <span className='flex items-center justify-between'>
      <span className='font-mono text-xs text-signal tabular-nums'>
        {lesson.number}
      </span>
      {lesson.isDone && (
        <span className='inline-flex items-center gap-1 text-xs text-bull'>
          <HugeiconsIcon
            icon={Tick02Icon}
            strokeWidth={2.5}
            className='size-3.5'
          />
          Completada
        </span>
      )}
    </span>
    <span className='font-heading text-lg leading-6 font-semibold tracking-tight text-balance'>
      {lesson.title}
    </span>
    <span className='flex-1 text-sm leading-6 text-pretty text-muted-foreground'>
      {lesson.summary}
    </span>
    <span className='mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground'>
      <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} className='size-3' />
      {lesson.minutes} min · {lesson.level}
    </span>
  </Link>
)
