import { ALPHABET, OTHER_LETTER } from '@/app/(es)/glosario/constants'
import type { LetterLink, TermGroup } from '@/app/(es)/glosario/types'
import { formatNumber } from '@/lib/format/utils'
import type { TermEntry } from '@/lib/registry/types'
import { searchKey } from '@/lib/registry/utils'

export const termLetter = (term: string) => {
  const first = searchKey(term).charAt(0).toUpperCase()
  return ALPHABET.includes(first) ? first : OTHER_LETTER
}

export const letterAnchor = (letter: string) =>
  letter === OTHER_LETTER ? 'letra-otros' : `letra-${letter.toLowerCase()}`

export const filterTerms = (entries: TermEntry[], query: string) => {
  const key = searchKey(query.trim())
  return key === ''
    ? entries
    : entries.filter((entry) =>
        searchKey(`${entry.term} ${entry.definition}`).includes(key),
      )
}

/** Terms grouped by first letter, accents folded, in alphabetical order. */
export const groupTerms = (entries: TermEntry[]): TermGroup[] => {
  const groups = new Map<string, TermEntry[]>()
  entries.forEach((entry) => {
    const letter = termLetter(entry.term)
    groups.set(letter, [...(groups.get(letter) ?? []), entry])
  })
  return [OTHER_LETTER, ...ALPHABET]
    .filter((letter) => groups.has(letter))
    .map((letter) => ({
      letter,
      anchor: letterAnchor(letter),
      terms: groups.get(letter) ?? [],
    }))
}

export const letterLinks = (groups: TermGroup[]): LetterLink[] =>
  ALPHABET.map((letter) => ({
    letter,
    href: `#${letterAnchor(letter)}`,
    isActive: groups.some((group) => group.letter === letter),
  }))

export const termSummary = (shown: number, total: number) =>
  shown === total
    ? `${formatNumber(total)} términos`
    : `${formatNumber(shown)} de ${formatNumber(total)} términos`
