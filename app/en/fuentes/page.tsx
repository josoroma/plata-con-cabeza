import type { Metadata } from 'next'

import { SourceBrowser } from '@/app/en/fuentes/components/source-browser'
import { Callout } from '@/components/lesson/callout'
import { PageHero } from '@/components/lesson/page-hero'
import { COURSE_REVIEWED } from '@/lib/course/constants'
import { formatDate } from '@/lib/format-en/utils'
import { sourceEntries } from '@/lib/registry/utils'

export const metadata: Metadata = {
  title: 'Sources',
  description:
    'The references behind every figure in the course, with their publication date and the date they were checked.',
}

const EnglishSourcesPage = () => (
  <div className='flex flex-col gap-8 pb-8'>
    <PageHero
      eyebrow='Reference'
      title='Sources'
      summary='Every price, rate, fee, law or statistic in the course points to one of these references. Next to each one you can see when it was published, when it was checked and which lessons use it.'
    />
    <Callout tone='dato' title='How to read the dates'>
      <p>
        The first date is the date of the document or of the data it holds. The
        second is the day someone opened the page and read the figure. The whole
        course was reviewed on {formatDate(COURSE_REVIEWED)}. Rates, fees and
        laws change, so open the source and confirm before you decide. Many
        sources are Costa Rican documents and keep their original Spanish
        titles.
      </p>
    </Callout>
    <SourceBrowser entries={sourceEntries('en')} />
  </div>
)

export default EnglishSourcesPage
