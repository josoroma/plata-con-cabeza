import { describe, expect, it } from 'vitest'

import {
  basePathOf,
  languageLinks,
  localeFromPath,
  localizePath,
  switchLocalePath,
  withTrailingSlash,
} from '@/lib/i18n/utils'

describe('locale paths', () => {
  it('reads the locale from the route', () => {
    expect(localeFromPath('/')).toBe('es')
    expect(localeFromPath('/velas')).toBe('es')
    expect(localeFromPath('/en')).toBe('en')
    expect(localeFromPath('/en/velas/')).toBe('en')
    expect(localeFromPath('/entrada')).toBe('es')
  })

  it('prefixes English paths and leaves Spanish ones alone', () => {
    expect(localizePath('/', 'en')).toBe('/en')
    expect(localizePath('/velas', 'en')).toBe('/en/velas')
    expect(localizePath('/velas', 'es')).toBe('/velas')
  })

  it('switches between editions of the same page', () => {
    expect(basePathOf('/en')).toBe('/')
    expect(switchLocalePath('/en/glosario', 'es')).toBe('/glosario')
    expect(switchLocalePath('/bonos', 'en')).toBe('/en/bonos')
    expect(switchLocalePath('/', 'en')).toBe('/en')
  })

  it('marks the current language in the switch', () => {
    const links = languageLinks('/en/etfs')
    expect(links.map((link) => [link.href, link.isActive])).toEqual([
      ['/etfs/', false],
      ['/en/etfs/', true],
    ])
  })

  it('links the switch to folder URLs', () => {
    expect(languageLinks('/').map((link) => link.href)).toEqual(['/', '/en/'])
    expect(languageLinks('/en/').map((link) => link.href)).toEqual([
      '/',
      '/en/',
    ])
    expect(withTrailingSlash('/velas/')).toBe('/velas/')
  })
})
