import type { Locale } from '@/lib/i18n/types'

/** A reference the reader can check. Every figure in a lesson points to one. */
export type Source = {
  /** Unique across the course; used as the anchor on /fuentes. */
  id: string
  /** Short name shown inline, e.g. "BCCR". */
  short: string
  title: string
  publisher: string
  url: string
  /** When the source was published, or the date its data refers to (ISO, may be YYYY or YYYY-MM). */
  published: string
  /** The day it was last consulted (ISO). */
  accessed: string
  note?: string
}

export type CiteProps = {
  source: Source
}

export type SourceListProps = {
  sources: Source[]
  title?: string
  locale?: Locale
}
