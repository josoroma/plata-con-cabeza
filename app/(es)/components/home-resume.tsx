'use client'

import Link from 'next/link'

import { useCourseMap } from '@/app/(es)/hooks/use-course-map'

/** Shows the reader's progress once they have finished a lesson. */
export const HomeResume = () => {
  const { resume } = useCourseMap()

  return (
    <div
      hidden={!resume.hasStarted}
      className='mt-8 max-w-md rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'
    >
      <div
        role='progressbar'
        aria-label='Avance del curso'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={resume.width}
        className='h-1 overflow-hidden rounded-full bg-muted'
      >
        <div
          className='h-full rounded-full bg-signal transition-[width] duration-500'
          style={{ width: `${resume.width}%` }}
        />
      </div>
      <p className='mt-3 text-sm text-muted-foreground tabular-nums'>
        {resume.label}
      </p>
      {resume.next && (
        <Link
          href={resume.next.href}
          className='mt-1 inline-block text-sm font-medium underline decoration-border underline-offset-4 hover:decoration-foreground'
        >
          Seguir con la lección {resume.next.number}: {resume.next.title}
        </Link>
      )}
    </div>
  )
}
