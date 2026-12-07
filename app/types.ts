import type { Lesson, NavLesson } from '@/lib/course/types'

/** A suggested order through the course for one kind of reader. */
export type ReadingPath = {
  id: string
  title: string
  text: string
  /** Lesson slugs, in the order to read them. */
  lessons: string[]
}

export type PathStep = Lesson & { href: string }

export type ReadingPathView = Omit<ReadingPath, 'lessons'> & {
  steps: PathStep[]
}

export type Principle = {
  id: string
  title: string
  text: string
}

/** Where the reader left off, for the "continue" strip on the home page. */
export type ResumeView = {
  label: string
  /** Share of lessons finished, 0 to 100. */
  width: number
  hasStarted: boolean
  next: PathStep | null
}

export type LessonCardProps = {
  lesson: NavLesson
}

export type HomeFactsProps = {
  sourceCount: number
  termCount: number
}
