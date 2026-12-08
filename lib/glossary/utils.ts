import type { GlossaryTerm } from '@/lib/glossary/types'
import type { Locale } from '@/lib/i18n/types'
import { localizePath } from '@/lib/i18n/utils'
import { withBasePath } from '@/lib/site/utils'

/** A plain <a>, not next/link, so it needs the base path itself. */
export const termHref = (term: GlossaryTerm, locale: Locale = 'es') =>
  withBasePath(`${localizePath('/glosario', locale)}/#${term.id}`)
