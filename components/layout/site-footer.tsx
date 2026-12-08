import { JosoromaLogo } from '@/components/layout/josoroma-logo'
import { COURSE_REVIEWED, COURSE_TITLE } from '@/lib/course/constants'
import type { LocaleOnlyProps } from '@/lib/course/types'
import { formatDate } from '@/lib/format/utils'
import { uiText } from '@/lib/i18n/utils'

export const SiteFooter = ({ locale }: LocaleOnlyProps) => (
  <footer className='mt-24 border-t px-5 py-10 text-sm text-muted-foreground sm:px-8 lg:px-12 xl:px-16'>
    <div className='flex max-w-[68ch] flex-col gap-3'>
      <p>
        {COURSE_TITLE} {uiText(locale).footerDisclaimer}
      </p>
      <p>
        {uiText(locale).footerReviewed} {formatDate(COURSE_REVIEWED, locale)}.{' '}
        {uiText(locale).footerChanges}
      </p>
      <p>
        {uiText(locale).footerChartsBefore}{' '}
        <a
          href='https://www.tradingview.com/lightweight-charts/'
          target='_blank'
          rel='noreferrer'
          className='underline underline-offset-4'
        >
          {uiText(locale).footerChartsLink}
        </a>
        .
      </p>
      <div className='flex items-center gap-2 pt-2 text-xs lg:hidden'>
        <span>{uiText(locale).madeBy}</span>
        <JosoromaLogo className='w-24' />
      </div>
    </div>
  </footer>
)
