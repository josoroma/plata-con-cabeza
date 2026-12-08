import { formatDate } from '@/lib/format/utils'
import { uiText } from '@/lib/i18n/utils'
import type { SourceListProps } from '@/lib/sources/types'
import { formatPublished, titleStop } from '@/lib/sources/utils'

/** The references behind a lesson, with publication and consultation dates. */
export const SourceList = ({
  sources,
  locale = 'es',
  title = uiText(locale).sourcesTitle,
}: SourceListProps) => (
  <section
    aria-label={title}
    className='border-t py-14 empty:hidden'
    hidden={sources.length === 0}
  >
    <h2 className='font-heading text-2xl font-semibold tracking-tight'>
      {title}
    </h2>
    <ol className='mt-6 flex max-w-[76ch] flex-col gap-4 text-sm leading-6'>
      {sources.map((source) => (
        <li key={source.id} id={source.id} className='scroll-mt-24'>
          <span className='mr-2 rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground'>
            {source.short}
          </span>
          <a
            href={source.url}
            target='_blank'
            rel='noreferrer'
            className='font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground'
          >
            {source.title}
          </a>
          <span className='text-muted-foreground'>
            {titleStop(source.title)} {source.publisher},{' '}
            {formatPublished(source.published, locale)}.{' '}
            {uiText(locale).accessed} {formatDate(source.accessed, locale)}.
            {source.note ? ` ${source.note}` : ''}
          </span>
        </li>
      ))}
    </ol>
  </section>
)
