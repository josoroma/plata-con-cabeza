import { lessonHref, lessonsFor } from '@/lib/course/utils'
import type { GlossaryTerm } from '@/lib/glossary/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath } from '@/lib/i18n/utils'
import type { AnswerKey } from '@/lib/quiz/schema'
import { answerKeyFile, toAnswerKey } from '@/lib/quiz/utils'
import { REFERENCES_BY_LOCALE } from '@/lib/registry/constants'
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

export const pageLink = (slug: string, locale: Locale = 'es'): PageLink => {
  const lesson = lessonsFor(locale).find((item) => item.slug === slug)
  return lesson
    ? {
        slug,
        number: lesson.number,
        title: lesson.title,
        href: lessonHref(slug, locale),
      }
    : {
        slug,
        number: '',
        title: locale === 'en' ? 'Home' : 'Inicio',
        href: localizePath('/', locale),
      }
}

/** Every page's references in one edition. */
export const referencesFor = (locale: Locale = 'es') =>
  REFERENCES_BY_LOCALE[locale]

/** Merges the pages' records by id and lists the pages that use each one. */
export const collectEntries = <Item extends { id: string }>(
  pages: PageReferences[],
  pick: (page: PageReferences) => Record<string, Item>,
  locale: Locale = 'es',
) => {
  const entries = new Map<string, Item & { pages: PageLink[] }>()
  pages.forEach((page) =>
    Object.values(pick(page)).forEach((item) => {
      const entry = entries.get(item.id)
      if (!entry)
        entries.set(item.id, { ...item, pages: [pageLink(page.slug, locale)] })
      else if (!entry.pages.some((link) => link.slug === page.slug))
        entry.pages.push(pageLink(page.slug, locale))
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

export const sourceEntries = (locale: Locale = 'es'): SourceEntry[] =>
  collectEntries(referencesFor(locale), pickSources, locale).sort(
    (a, b) =>
      a.short.localeCompare(b.short, locale) ||
      a.title.localeCompare(b.title, locale),
  )

export const termEntries = (locale: Locale = 'es'): TermEntry[] =>
  collectEntries(referencesFor(locale), pickTerms, locale).sort((a, b) =>
    a.term.localeCompare(b.term, locale),
  )

export const countSources = (locale: Locale = 'es') =>
  sourceEntries(locale).length

export const countTerms = (locale: Locale = 'es') => termEntries(locale).length

/** One answer-key file per page with a quiz: `{ archivo: 'velas.json' }`. */
export const answerKeyParams = (locale: Locale = 'es') =>
  referencesFor(locale)
    .filter((page) => page.quiz?.length)
    .map((page) => ({ archivo: answerKeyFile(page.slug) }))

/** The answer key a file name stands for, or null if no quiz matches it. */
export const answerKeyFor = (
  file: string,
  locale: Locale = 'es',
): AnswerKey | null => {
  const page = referencesFor(locale).find(
    (item) => item.quiz?.length && answerKeyFile(item.slug) === file,
  )
  return page?.quiz ? toAnswerKey(page.slug, page.quiz) : null
}

/** Lessons in an edition's course map that have no references entry yet. */
export const missingLessons = (locale: Locale = 'es') =>
  lessonsFor(locale)
    .filter(
      (lesson) =>
        !referencesFor(locale).some((page) => page.slug === lesson.slug),
    )
    .map((lesson) => lesson.slug)
