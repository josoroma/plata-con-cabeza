import { describe, expect, it } from 'vitest'

import { LESSONS, LESSONS_EN } from '@/lib/course/constants'
import { PAGE_REFERENCES, PAGE_REFERENCES_EN } from '@/lib/registry/constants'
import type { PageReferences } from '@/lib/registry/types'
import {
  answerKeyFor,
  answerKeyParams,
  collectEntries,
  findConflicts,
  missingLessons,
  pickSources,
  pickTerms,
  searchKey,
  sourceEntries,
  termEntries,
} from '@/lib/registry/utils'

const SOURCE = {
  id: 'bccr',
  short: 'BCCR',
  title: 'Tipo de cambio',
  publisher: 'Banco Central de Costa Rica',
  url: 'https://www.bccr.fi.cr/',
  published: '2026-12-04',
  accessed: '2026-12-06',
}

const PAGES: PageReferences[] = [
  { slug: 'velas', sources: { BCCR: SOURCE }, terms: {} },
  { slug: 'bitcoin-y-cripto', sources: { BCCR: SOURCE }, terms: {} },
  {
    slug: 'bonos',
    sources: { BCCR: { ...SOURCE, accessed: '2026-11-01' } },
    terms: {},
  },
]

describe('registry', () => {
  it('merges a source cited by two lessons and lists both', () => {
    const [entry] = collectEntries(PAGES.slice(0, 2), pickSources)
    expect(entry.pages.map((page) => page.number)).toEqual(['07', '11'])
  })

  it('reports an id defined with different data', () => {
    expect(findConflicts(PAGES, pickSources)).toEqual([
      { id: 'bccr', slugs: ['velas', 'bitcoin-y-cripto', 'bonos'] },
    ])
  })

  it('folds accents and case for search', () => {
    expect(searchKey('Índice Ñandú')).toBe('indice nandu')
  })

  it('has no source or term defined two different ways', () => {
    expect(findConflicts(PAGE_REFERENCES, pickSources)).toEqual([])
    expect(findConflicts(PAGE_REFERENCES, pickTerms)).toEqual([])
  })

  it('gives every source a dated, absolute link', () => {
    sourceEntries().forEach((source) => {
      expect(source.url).toMatch(/^https?:\/\//)
      expect(source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(source.published).toMatch(/^\d{4}(-\d{2}){0,2}$/)
    })
  })

  it('registers every lesson in LESSONS', () => {
    expect(missingLessons()).toEqual([])
  })

  it('writes an answer key for every lesson', () => {
    expect(answerKeyParams().map(({ archivo }) => archivo)).toEqual(
      LESSONS.map((lesson) => `${lesson.slug}.json`),
    )
  })

  it('serves each answer key with every question and nothing else', () => {
    const key = answerKeyFor('velas.json')
    expect(key?.slug).toBe('velas')
    expect(key?.answers).toHaveLength(5)
    expect(Object.keys(key?.answers[0] ?? {})).toEqual([
      'id',
      'answer',
      'explanation',
    ])
    expect(answerKeyFor('no-existe.json')).toBeNull()
  })

  it('gives every term a definition', () => {
    termEntries().forEach((term) => {
      expect(term.definition.length).toBeGreaterThan(10)
    })
  })
})

describe('English registry', () => {
  it('has no source or term defined two different ways', () => {
    expect(findConflicts(PAGE_REFERENCES_EN, pickSources)).toEqual([])
    expect(findConflicts(PAGE_REFERENCES_EN, pickTerms)).toEqual([])
  })

  it('registers every lesson in LESSONS_EN', () => {
    expect(missingLessons('en')).toEqual([])
  })

  it('writes an answer key for every lesson', () => {
    expect(answerKeyParams('en').map(({ archivo }) => archivo)).toEqual(
      LESSONS_EN.map((lesson) => `${lesson.slug}.json`),
    )
  })

  it('cites the same sources, with the same links and dates, on the same pages', () => {
    const shape = (locale: 'es' | 'en') =>
      sourceEntries(locale)
        .map(({ id, url, published, accessed, pages }) => ({
          id,
          url,
          published,
          accessed,
          pages: pages.map((page) => page.slug),
        }))
        .sort((a, b) => a.id.localeCompare(b.id))
    expect(shape('en')).toEqual(shape('es'))
  })

  it('defines the same terms on the same pages', () => {
    const shape = (locale: 'es' | 'en') =>
      termEntries(locale)
        .map(({ id, pages }) => ({ id, pages: pages.map((page) => page.slug) }))
        .sort((a, b) => a.id.localeCompare(b.id))
    expect(shape('en')).toEqual(shape('es'))
    termEntries('en').forEach((term) => {
      expect(term.definition.length).toBeGreaterThan(10)
    })
  })

  it('keeps every quiz question, option and answer', () => {
    const shape = (pages: PageReferences[]) =>
      pages.map(({ slug, quiz }) => ({
        slug,
        quiz: quiz?.map(({ id, answer, options }) => ({
          id,
          answer,
          options: options.map((option) => option.id),
        })),
      }))
    expect(shape(PAGE_REFERENCES_EN)).toEqual(shape(PAGE_REFERENCES))
  })
})
