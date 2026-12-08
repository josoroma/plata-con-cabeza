import type { ReactNode } from 'react'

import type { Locale } from '@/lib/i18n/types'
import type { Source } from '@/lib/sources/types'

export type PartId =
  'bases' | 'mercados' | 'trading' | 'cripto' | 'practica' | 'avanzadas'

export type Level =
  | 'Básico'
  | 'Intermedio'
  | 'Avanzado'
  | 'Beginner'
  | 'Intermediate'
  | 'Advanced'

/** One entry of the course map. Section lists live with each route. */
export type Lesson = {
  /** Route segment: `/velas`. */
  slug: string
  /** Two-digit position in the course, as shown to the reader. */
  number: string
  part: PartId
  title: string
  summary: string
  minutes: number
  level: Level
}

export type Part = {
  id: PartId
  label: string
  title: string
}

export type LessonSectionLink = {
  id: string
  title: string
}

export type ReferenceLink = {
  href: string
  title: string
  summary: string
}

export type NavLesson = Lesson & {
  href: string
  isActive: boolean
  isDone: boolean
}

export type NavPart = Part & {
  lessons: NavLesson[]
}

export type ChildrenProps = {
  children: ReactNode
}

export type ShellProps = ChildrenProps & {
  locale: Locale
}

export type LocaleOnlyProps = {
  locale: Locale
}

export type JosoromaLogoProps = {
  className?: string
}

export type CourseNavProps = {
  onNavigate?: () => void
}

export type LessonLayoutProps = {
  slug: string
  sections: LessonSectionLink[]
  sources?: Source[]
  /** 'en' for the English edition under /en; Spanish otherwise. */
  locale?: Locale
  children: ReactNode
}

export type LessonHeroProps = {
  lesson: Lesson
  partLabel: string
  /** "Lección" or "Lesson". */
  lessonLabel: string
}

export type LessonSectionProps = {
  id: string
  title: string
  eyebrow?: string
  children: ReactNode
}

export type SectionTocProps = {
  sections: LessonSectionLink[]
}

export type CalloutTone = 'idea' | 'cuidado' | 'tico' | 'dato'

export type CalloutProps = {
  tone?: CalloutTone
  title: string
  children: ReactNode
}

export type KeyPointsProps = {
  title?: string
  items: string[]
}

export type FigureFrameProps = {
  title: string
  /** Small label above the title, e.g. "Laboratorio" or "Gráfico". */
  kind?: string
  caption?: ReactNode
  children: ReactNode
  className?: string
}

export type RevealProps = {
  children: ReactNode
  /** `load` for headers at the top of a page; `scroll` (default) for the rest. */
  trigger?: 'load' | 'scroll'
  className?: string
}

export type LessonPagerProps = {
  slug: string
  locale?: Locale
}

export type LessonCompleteProps = {
  slug: string
}

export type ProseProps = {
  children: ReactNode
  className?: string
}

export type CompareColumn = {
  id: string
  label: string
}

export type CompareRow = {
  id: string
  label: string
  /** One cell per column id. */
  cells: Record<string, string>
}

export type CompareTableProps = {
  caption: string
  /** Header of the first column, which holds each row's label. */
  rowHeader: string
  columns: CompareColumn[]
  rows: CompareRow[]
}

export type PageHeroProps = {
  eyebrow: string
  title: string
  summary: string
}
