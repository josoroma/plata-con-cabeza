import { describe, expect, it } from 'vitest'

import { LESSONS } from '@/lib/course/constants'
import { PAGE_REFERENCES } from '@/lib/registry/constants'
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
