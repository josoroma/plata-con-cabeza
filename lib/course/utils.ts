import { COURSE_BY_LOCALE } from '@/lib/course/constants'
import type { Lesson, LessonSectionLink, NavPart } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath } from '@/lib/i18n/utils'

// Every helper takes the locale last and defaults to Spanish. Both editions
// share slugs, so a lesson's English page is its Spanish path under /en.

export const lessonsFor = (locale: Locale = 'es') =>
  COURSE_BY_LOCALE[locale].lessons

export const lessonHref = (slug: string, locale: Locale = 'es') =>
  localizePath(`/${slug}`, locale)

export const findLesson = (slug: string, locale: Locale = 'es'): Lesson => {
  const lesson = lessonsFor(locale).find((item) => item.slug === slug)
  if (!lesson) throw new Error(`No lesson with slug "${slug}" (${locale})`)
  return lesson
}

export const findPart = (lesson: Lesson, locale: Locale = 'es') => {
  const part = COURSE_BY_LOCALE[locale].parts.find(
    (item) => item.id === lesson.part,
  )
  if (!part) throw new Error(`Lesson "${lesson.slug}" has no part`)
  return part
}

export const partLabel = (lesson: Lesson, locale: Locale = 'es') => {
  const part = findPart(lesson, locale)
  return `${part.label} · ${part.title}`
}

export const neighbours = (slug: string, locale: Locale = 'es') => {
  const lessons = lessonsFor(locale)
  const index = lessons.findIndex((item) => item.slug === slug)
  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
  }
}

export const lessonsOf = (partId: Lesson['part'], locale: Locale = 'es') =>
  lessonsFor(locale).filter((lesson) => lesson.part === partId)

export const totalMinutes = () =>
  lessonsFor().reduce((sum, lesson) => sum + lesson.minutes, 0)

/** The course map with what the sidebar needs to draw each row. */
export const buildNav = (
  pathname: string,
  completed: string[],
  locale: Locale = 'es',
): NavPart[] =>
  COURSE_BY_LOCALE[locale].parts.map((part) => ({
    ...part,
    lessons: lessonsOf(part.id, locale).map((lesson) => ({
      ...lesson,
      href: lessonHref(lesson.slug, locale),
      isActive: pathname === lessonHref(lesson.slug, locale),
      isDone: completed.includes(lesson.slug),
    })),
  }))

export const progressOf = (completed: string[]) => {
  const lessons = lessonsFor()
  const done = lessons.filter((lesson) =>
    completed.includes(lesson.slug),
  ).length
  return { done, total: lessons.length, share: done / lessons.length }
}

export const toggleSlug = (completed: string[], slug: string) =>
  completed.includes(slug)
    ? completed.filter((item) => item !== slug)
    : [...completed, slug]

export const buildReferences = (pathname: string, locale: Locale = 'es') =>
  COURSE_BY_LOCALE[locale].references.map((link) => ({
    ...link,
    isActive: pathname === link.href,
  }))

export const progressLabel = (completed: string[], locale: Locale = 'es') => {
  const { done, total } = progressOf(completed)
  return locale === 'en'
    ? `${done} of ${total} lessons completed`
    : `${done} de ${total} lecciones completadas`
}

export const buildSectionLinks = (
  sections: LessonSectionLink[],
  activeId: string,
) =>
  sections.map((section) => ({
    ...section,
    href: `#${section.id}`,
    isActive: section.id === activeId,
  }))
