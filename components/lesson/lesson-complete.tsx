'use client'

import { CheckmarkCircle02Icon, CircleIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Button } from '@/components/ui/button'
import { useLessonComplete } from '@/hooks/use-lesson-complete'
import type { LessonCompleteProps } from '@/lib/course/types'

export const LessonComplete = ({ slug }: LessonCompleteProps) => {
  const { isDone, onToggle } = useLessonComplete(slug)

  return (
    <div className='flex flex-wrap items-center gap-4 border-t py-10'>
      <Button
        variant={isDone ? 'secondary' : 'default'}
        aria-pressed={isDone}
        onClick={onToggle}
      >
        <HugeiconsIcon
          icon={isDone ? CheckmarkCircle02Icon : CircleIcon}
          strokeWidth={2}
          data-icon='inline-start'
        />
        {isDone ? 'Lección completada' : 'Marcar como completada'}
      </Button>
      <p className='text-sm text-muted-foreground'>
        El avance se guarda solo en este navegador.
      </p>
    </div>
  )
}
