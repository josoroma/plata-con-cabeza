import { ArrowLeft01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import type { LessonPagerProps } from '@/lib/course/types'
import { lessonHref, neighbours } from '@/lib/course/utils'
import { uiText } from '@/lib/i18n/utils'

export const LessonPager = ({ slug, locale = 'es' }: LessonPagerProps) => {
  const { previous, next } = neighbours(slug, locale)

  return (
    <nav
      aria-label={uiText(locale).pagerLabel}
      className='grid gap-3 pb-4 sm:grid-cols-2'
    >
      {previous ? (
        <Link
          href={lessonHref(previous.slug, locale)}
          className='flex flex-col gap-1 rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 transition-colors hover:bg-accent dark:ring-foreground/10'
        >
          <span className='inline-flex items-center gap-1.5 text-xs text-muted-foreground'>
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className='size-3.5'
            />
            {uiText(locale).previous}
          </span>
          <span className='font-medium'>{previous.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={lessonHref(next.slug, locale)}
          className='flex flex-col items-end gap-1 rounded-3xl bg-card px-5 py-4 text-right ring-1 ring-foreground/5 transition-colors hover:bg-accent dark:ring-foreground/10'
        >
          <span className='inline-flex items-center gap-1.5 text-xs text-muted-foreground'>
            {uiText(locale).next}
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              className='size-3.5'
            />
          </span>
          <span className='font-medium'>{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
