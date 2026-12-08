import { describe, expect, it } from 'vitest'

import { termHref } from '@/lib/glossary/utils'
import { citeHref, formatPublished, titleStop } from '@/lib/sources/utils'

describe('reference links', () => {
  it('point at the entry with the trailing slash the static export uses', () => {
    const source = {
      id: 'bccr-tipo-cambio',
      short: 'BCCR',
      title: 'Tipo de cambio de referencia',
      publisher: 'Banco Central de Costa Rica',
      url: 'https://www.bccr.fi.cr/',
      published: '2026-12-04',
      accessed: '2026-12-06',
    }
    expect(citeHref(source)).toBe('/fuentes/#bccr-tipo-cambio')
    expect(citeHref(source, 'en')).toBe('/en/fuentes/#bccr-tipo-cambio')
    expect(termHref({ id: 'vela', term: 'Vela', definition: '…' })).toBe(
      '/glosario/#vela',
    )
  })
})

describe('titleStop', () => {
  it('adds a period only when the title does not end a sentence', () => {
    expect(titleStop('Tipo de cambio de referencia')).toBe('.')
    expect(titleStop('¿En qué invertir?')).toBe('')
    expect(titleStop('Informe anual 2026.')).toBe('')
  })
})

describe('formatPublished', () => {
  it('writes partial dates in Costa Rican Spanish', () => {
    expect(formatPublished('2026-09')).toBe('setiembre de 2026')
    expect(formatPublished('2026')).toBe('2026')
  })

  it('writes them in English for the English edition', () => {
    expect(formatPublished('2026-09', 'en')).toBe('September 2026')
    expect(formatPublished('2026-12-06', 'en')).toBe('December 6, 2026')
  })
})
