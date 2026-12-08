import type { TermEntry } from '@/lib/registry/types'

export type TermGroup = {
  letter: string
  /** Anchor of the group: "letra-a". */
  anchor: string
  terms: TermEntry[]
}

export type LetterLink = {
  letter: string
  href: string
  isActive: boolean
}

export type GlossaryBrowserProps = {
  entries: TermEntry[]
}

export type TermItemProps = {
  entry: TermEntry
}
