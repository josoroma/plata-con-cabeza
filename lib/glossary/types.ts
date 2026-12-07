import type { ReactNode } from 'react'

export type GlossaryTerm = {
  /** Anchor on /glosario; unique across the course. */
  id: string
  term: string
  definition: string
}

export type TermProps = {
  term: GlossaryTerm
  /** Text to show when it differs from the term itself (plural, lower case…). */
  children?: ReactNode
}
