import type { GlossaryTerm } from '@/lib/glossary/types'
import type { QuizQuestion } from '@/lib/quiz/types'
import type { Source } from '@/lib/sources/types'

/** What one page contributes to /fuentes, /glosario and the answer keys. */
export type PageReferences = {
  /** Lesson slug, or '' for the home page. */
  slug: string
  sources: Record<string, Source>
  terms: Record<string, GlossaryTerm>
  /** The lesson's quiz, answers included; written to /respuestas/<slug>.json. */
  quiz?: QuizQuestion[]
}

/** A page that cites a source or uses a term. */
export type PageLink = {
  slug: string
  /** Two-digit lesson number; empty for the home page. */
  number: string
  title: string
  href: string
}

export type SourceEntry = Source & { pages: PageLink[] }

export type TermEntry = GlossaryTerm & { pages: PageLink[] }

/** An id that two pages define with different data. */
export type ReferenceConflict = {
  id: string
  slugs: string[]
}
