'use client'

import { LessonCard } from '@/app/(es)/components/lesson-card'
import { useCourseMap } from '@/app/(es)/hooks/use-course-map'
import { Reveal } from '@/components/lesson/reveal'

export const CourseMap = () => {
  const { parts } = useCourseMap()

  return (
    <section
      id='lecciones'
      aria-labelledby='lecciones-titulo'
      className='scroll-mt-20'
    >
      <h2
        id='lecciones-titulo'
        className='font-heading text-3xl font-semibold tracking-tight'
      >
        Las diecisiete lecciones
      </h2>
      <div className='mt-8 flex flex-col gap-10'>
        {parts.map((part) => (
          <Reveal key={part.id}>
            <p className='mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
              {part.label} · {part.title}
            </p>
            <ul className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
              {part.lessons.map((lesson) => (
                <li key={lesson.slug}>
                  <LessonCard lesson={lesson} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
