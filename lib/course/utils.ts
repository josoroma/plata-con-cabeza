import { LESSONS, PARTS, REFERENCE_LINKS } from '@/lib/course/constants'
import type { Lesson, LessonSectionLink, NavPart } from '@/lib/course/types'

export const lessonHref = (slug: string) => `/${slug}`

export const findLesson = (slug: string): Lesson => {
  const lesson = LESSONS.find((item) => item.slug === slug)
  if (!lesson) throw new Error(`No hay una lección con el slug "${slug}"`)
  return lesson
}

export const findPart = (lesson: Lesson) => {
  const part = PARTS.find((item) => item.id === lesson.part)
  if (!part) throw new Error(`La lección "${lesson.slug}" no tiene parte`)
  return part
}

export const partLabel = (lesson: Lesson) => {
  const part = findPart(lesson)
  return `${part.label} · ${part.title}`
}

export const neighbours = (slug: string) => {
  const index = LESSONS.findIndex((item) => item.slug === slug)
  return {
    previous: index > 0 ? LESSONS[index - 1] : null,
    next: index < LESSONS.length - 1 ? LESSONS[index + 1] : null,
  }
}

export const lessonsOf = (partId: Lesson['part']) =>
  LESSONS.filter((lesson) => lesson.part === partId)

export const totalMinutes = () =>
  LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0)

/** The course map with what the sidebar needs to draw each row. */
export const buildNav = (pathname: string, completed: string[]): NavPart[] =>
  PARTS.map((part) => ({
    ...part,
    lessons: lessonsOf(part.id).map((lesson) => ({
      ...lesson,
      href: lessonHref(lesson.slug),
      isActive: pathname === lessonHref(lesson.slug),
      isDone: completed.includes(lesson.slug),
    })),
  }))

export const progressOf = (completed: string[]) => {
  const done = LESSONS.filter((lesson) =>
    completed.includes(lesson.slug),
  ).length
  return { done, total: LESSONS.length, share: done / LESSONS.length }
}

export const toggleSlug = (completed: string[], slug: string) =>
  completed.includes(slug)
    ? completed.filter((item) => item !== slug)
    : [...completed, slug]

export const buildReferences = (pathname: string) =>
  REFERENCE_LINKS.map((link) => ({
    ...link,
    isActive: pathname === link.href,
  }))

export const progressLabel = (completed: string[]) => {
  const { done, total } = progressOf(completed)
  return `${done} de ${total} lecciones completadas`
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
