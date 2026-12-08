'use client'

import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { useCourseNav } from '@/hooks/use-course-nav'
import type { CourseNavProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

export const CourseNav = ({ onNavigate }: CourseNavProps) => {
  const { parts, references, text } = useCourseNav()

  return (
    <nav aria-label={text.courseLessons} className='flex flex-col gap-6'>
      {parts.map((part) => (
        <div key={part.id}>
          <p className='mb-2 px-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
            {part.label} · {part.title}
          </p>
          <ul className='flex flex-col gap-0.5'>
            {part.lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={lesson.href}
                  onClick={onNavigate}
                  aria-current={lesson.isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-baseline gap-2.5 rounded-2xl px-3 py-1.5 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                    lesson.isActive &&
                      'bg-sidebar-accent font-medium text-sidebar-accent-foreground',
                  )}
                >
                  <span
                    className={cn(
                      'w-5 shrink-0 font-mono text-[11px] text-muted-foreground tabular-nums',
                      lesson.isActive && 'text-sidebar-primary',
                    )}
                  >
                    {lesson.number}
                  </span>
                  <span className='flex-1'>{lesson.title}</span>
                  {lesson.isDone && (
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      strokeWidth={2.5}
                      aria-label={text.lessonDone}
                      className='size-3.5 shrink-0 self-center text-bull'
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <p className='mb-2 px-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
          {text.reference}
        </p>
        <ul className='flex flex-col gap-0.5'>
          {references.map((reference) => (
            <li key={reference.href}>
              <Link
                href={reference.href}
                onClick={onNavigate}
                aria-current={reference.isActive ? 'page' : undefined}
                className={cn(
                  'flex items-baseline gap-2.5 rounded-2xl px-3 py-1.5 text-sm text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                  reference.isActive &&
                    'bg-sidebar-accent font-medium text-sidebar-accent-foreground',
                )}
              >
                <span className='w-5 shrink-0 font-mono text-[11px] text-muted-foreground'>
                  ·
                </span>
                {reference.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
