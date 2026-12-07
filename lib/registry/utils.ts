import { LESSONS } from '@/lib/course/constants'
import { lessonHref } from '@/lib/course/utils'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { AnswerKey } from '@/lib/quiz/schema'
import { answerKeyFile, toAnswerKey } from '@/lib/quiz/utils'
import { PAGE_REFERENCES } from '@/lib/registry/constants'
import type {
  PageLink,
  PageReferences,
  ReferenceConflict,
  SourceEntry,
  TermEntry,
} from '@/lib/registry/types'
import type { Source } from '@/lib/sources/types'

/** Lower case without accents, for grouping by letter and for searching. */
export const searchKey = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

export const pageLink = (slug: string): PageLink => {
  const lesson = LESSONS.find((item) => item.slug === slug)
  return lesson
    ? {
        slug,
        number: lesson.number,
        title: lesson.title,
        href: lessonHref(slug),
      }
    : { slug, number: '', title: 'Inicio', href: '/' }
}

/** Merges the pages' records by id and lists the pages that use each one. */
export const collectEntries = <Item extends { id: string }>(
  pages: PageReferences[],
  pick: (page: PageReferences) => Record<string, Item>,
) => {
  const entries = new Map<string, Item & { pages: PageLink[] }>()
  pages.forEach((page) =>
    Object.values(pick(page)).forEach((item) => {
      const entry = entries.get(item.id)
      if (!entry)
        entries.set(item.id, { ...item, pages: [pageLink(page.slug)] })
      else if (!entry.pages.some((link) => link.slug === page.slug))
        entry.pages.push(pageLink(page.slug))
    }),
  )
  return [...entries.values()]
}

/** Ids that two pages define with different data (they must match). */
export const findConflicts = <Item extends { id: string }>(
  pages: PageReferences[],
  pick: (page: PageReferences) => Record<string, Item>,
): ReferenceConflict[] => {
  const seen = new Map<string, { json: string; slugs: string[] }>()
  const conflicts = new Set<string>()
  pages.forEach((page) =>
    Object.values(pick(page)).forEach((item) => {
      const json = JSON.stringify(item)
      const record = seen.get(item.id)
      if (!record) seen.set(item.id, { json, slugs: [page.slug] })
      else {
        record.slugs.push(page.slug)
        if (record.json !== json) conflicts.add(item.id)
      }
    }),
  )
  return [...conflicts].map((id) => ({ id, slugs: seen.get(id)?.slugs ?? [] }))
}

export const pickSources = (page: PageReferences): Record<string, Source> =>
  page.sources

export const pickTerms = (page: PageReferences): Record<string, GlossaryTerm> =>
  page.terms

export const sourceEntries = (): SourceEntry[] =>
  collectEntries(PAGE_REFERENCES, pickSources).sort(
    (a, b) =>
      a.short.localeCompare(b.short, 'es') ||
      a.title.localeCompare(b.title, 'es'),
  )

export const termEntries = (): TermEntry[] =>
  collectEntries(PAGE_REFERENCES, pickTerms).sort((a, b) =>
    a.term.localeCompare(b.term, 'es'),
  )

export const countSources = () => sourceEntries().length

export const countTerms = () => termEntries().length

/** One answer-key file per page with a quiz: `{ archivo: 'velas.json' }`. */
export const answerKeyParams = () =>
  PAGE_REFERENCES.filter((page) => page.quiz?.length).map((page) => ({
    archivo: answerKeyFile(page.slug),
  }))

/** The answer key a file name stands for, or null if no quiz matches it. */
export const answerKeyFor = (file: string): AnswerKey | null => {
  const page = PAGE_REFERENCES.find(
    (item) => item.quiz?.length && answerKeyFile(item.slug) === file,
  )
  return page?.quiz ? toAnswerKey(page.slug, page.quiz) : null
}

/** Lessons in LESSONS that have no entry in PAGE_REFERENCES yet. */
export const missingLessons = () =>
  LESSONS.filter(
    (lesson) => !PAGE_REFERENCES.some((page) => page.slug === lesson.slug),
  ).map((lesson) => lesson.slug)
