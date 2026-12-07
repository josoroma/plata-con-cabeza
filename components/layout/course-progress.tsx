'use client'

import { useCourseProgress } from '@/hooks/use-course-progress'

export const CourseProgress = () => {
  const { label, width } = useCourseProgress()

  return (
    <div>
      <div
        role='progressbar'
        aria-label='Avance del curso'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={width}
        className='h-1 overflow-hidden rounded-full bg-sidebar-accent'
      >
        <div
          className='h-full rounded-full bg-sidebar-primary transition-[width] duration-500'
          style={{ width: `${width}%` }}
        />
      </div>
      <p className='mt-2 text-xs text-muted-foreground tabular-nums'>{label}</p>
    </div>
  )
}
