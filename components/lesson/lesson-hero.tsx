import { Clock01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { Reveal } from '@/components/lesson/reveal'
import { Badge } from '@/components/ui/badge'
import type { LessonHeroProps } from '@/lib/course/types'

export const LessonHero = ({
  lesson,
  partLabel,
  lessonLabel,
}: LessonHeroProps) => (
  <header className='pt-12 pb-12 sm:pt-16'>
    <Reveal trigger='load'>
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        {partLabel} · {lessonLabel} {lesson.number}
      </p>
      <h1 className='mt-3 max-w-[20ch] font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {lesson.title}
      </h1>
      <p className='mt-4 max-w-[60ch] text-lg leading-8 text-pretty text-muted-foreground'>
        {lesson.summary}
      </p>
      <div className='mt-6 flex flex-wrap items-center gap-2'>
        <Badge variant='outline'>
          <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} />
          {lesson.minutes} min
        </Badge>
        <Badge variant='outline'>{lesson.level}</Badge>
      </div>
    </Reveal>
  </header>
)
