import type { GlossaryTerm } from '@/lib/glossary/types'
import { withBasePath } from '@/lib/site/utils'

/** A plain <a>, not next/link, so it needs the base path itself. */
export const termHref = (term: GlossaryTerm) =>
  withBasePath(`/glosario/#${term.id}`)
