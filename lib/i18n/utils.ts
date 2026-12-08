import {
  ENGLISH_PREFIX,
  LANGUAGE_NAMES,
  LOCALES,
  UI_TEXT,
} from '@/lib/i18n/constants'
import type { LanguageLink, Locale } from '@/lib/i18n/types'

const ENGLISH_PATH = /^\/en(?=\/|$)/

/** The locale a route belongs to: /en and everything under it is English. */
export const localeFromPath = (pathname: string): Locale =>
  ENGLISH_PATH.test(pathname) ? 'en' : 'es'

/** A root-relative Spanish path ('/velas') in the given locale ('/en/velas'). */
export const localizePath = (path: string, locale: Locale) => {
  if (locale === 'es') return path
  return path === '/' ? ENGLISH_PREFIX : `${ENGLISH_PREFIX}${path}`
}

/** The Spanish path a route stands for: '/en/velas' → '/velas'. */
export const basePathOf = (pathname: string) =>
  pathname.replace(ENGLISH_PATH, '') || '/'

/** The same page in the other language. Both editions share their slugs. */
export const switchLocalePath = (pathname: string, locale: Locale) =>
  localizePath(basePathOf(pathname), locale)

export const uiText = (locale: Locale) => UI_TEXT[locale]

/** The export writes folder/index.html, so '/en/velas/' is served without a redirect. */
export const withTrailingSlash = (path: string) =>
  path.endsWith('/') ? path : `${path}/`

export const languageLinks = (pathname: string): LanguageLink[] =>
  LOCALES.map((locale) => ({
    locale,
    ...LANGUAGE_NAMES[locale],
    href: withTrailingSlash(switchLocalePath(pathname, locale)),
    isActive: localeFromPath(pathname) === locale,
  }))
