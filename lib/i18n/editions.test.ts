import { describe, expect, it } from 'vitest'

import { LESSONS } from '@/lib/course/constants'

type Module = Record<string, unknown>

/** Every number inside a value, in a stable order; text is skipped. */
const numbersOf = (value: unknown): number[] => {
  if (typeof value === 'number') return [value]
  if (Array.isArray(value)) return value.flatMap(numbersOf)
  if (value && typeof value === 'object')
    return Object.keys(value)
      .sort()
      .flatMap((key) => numbersOf((value as Module)[key]))
  return []
}

const constantsOf = async (slug: string) => ({
  es: (await import(`@/app/(es)/${slug}/constants.ts`)) as Module,
  en: (await import(`@/app/en/${slug}/constants.ts`)) as Module,
})

// The English route copies a Spanish constant only when it has text to
// translate. A copy that keeps figures must keep the Spanish ones; a copy
// with text only (the figures read from the Spanish route) is skipped.
describe('English edition', () => {
  it.each(LESSONS.map((lesson) => lesson.slug))(
    '%s keeps the Spanish numbers in every shared constant',
    async (slug) => {
      const { es, en } = await constantsOf(slug)
      const names = Object.keys(en).filter(
        (name) => name in es && numbersOf(en[name]).length > 0,
      )
      names.forEach((name) => {
        expect({ name, numbers: numbersOf(en[name]) }).toEqual({
          name,
          numbers: numbersOf(es[name]),
        })
      })
    },
  )
})
