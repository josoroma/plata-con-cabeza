import type { Metadata } from 'next'

import { EntrySection } from '@/app/en/mercados-e-indices/components/entry-section'
import { IndexSection } from '@/app/en/mercados-e-indices/components/index-section'
import { NasdaqSection } from '@/app/en/mercados-e-indices/components/nasdaq-section'
import { RecordSection } from '@/app/en/mercados-e-indices/components/record-section'
import { ReviewSection } from '@/app/en/mercados-e-indices/components/review-section'
import { SharesSection } from '@/app/en/mercados-e-indices/components/shares-section'
import { Sp500Section } from '@/app/en/mercados-e-indices/components/sp500-section'
import { WorldSection } from '@/app/en/mercados-e-indices/components/world-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/mercados-e-indices/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Markets and indexes',
  description:
    'What a share is, how a cap-weighted index is built, what is inside the S&P 500, the Nasdaq-100 and the world indexes, and what their history from 1990 to 2025 shows and does not promise.',
}

const EnglishMercadosEIndicesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <SharesSection />
    <IndexSection />
    <Sp500Section />
    <NasdaqSection />
    <WorldSection />
    <RecordSection />
    <EntrySection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishMercadosEIndicesPage
