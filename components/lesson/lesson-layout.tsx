import { LessonComplete } from '@/components/lesson/lesson-complete'
import { LessonHero } from '@/components/lesson/lesson-hero'
import { LessonPager } from '@/components/lesson/lesson-pager'
import { SectionToc } from '@/components/lesson/section-toc'
import { SourceList } from '@/components/lesson/source-list'
import type { LessonLayoutProps } from '@/lib/course/types'
import { findLesson, partLabel } from '@/lib/course/utils'

/** The frame of every lesson: hero, sections, sources, pager and section rail. */
export const LessonLayout = ({
  slug,
  sections,
  sources = [],
  children,
}: LessonLayoutProps) => {
  const lesson = findLesson(slug)

  return (
    <div className='flex gap-12'>
      <article className='min-w-0 flex-1'>
        <LessonHero lesson={lesson} partLabel={partLabel(lesson)} />
        {children}
        <SourceList sources={sources} />
        <LessonComplete slug={slug} />
        <LessonPager slug={slug} />
      </article>
      <SectionToc sections={sections} />
    </div>
  )
}
