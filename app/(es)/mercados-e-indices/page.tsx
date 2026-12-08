import type { Metadata } from 'next'

import { EntrySection } from '@/app/(es)/mercados-e-indices/components/entry-section'
import { IndexSection } from '@/app/(es)/mercados-e-indices/components/index-section'
import { NasdaqSection } from '@/app/(es)/mercados-e-indices/components/nasdaq-section'
import { RecordSection } from '@/app/(es)/mercados-e-indices/components/record-section'
import { ReviewSection } from '@/app/(es)/mercados-e-indices/components/review-section'
import { SharesSection } from '@/app/(es)/mercados-e-indices/components/shares-section'
import { Sp500Section } from '@/app/(es)/mercados-e-indices/components/sp500-section'
import { WorldSection } from '@/app/(es)/mercados-e-indices/components/world-section'
import {
  SECTIONS,
  SLUG,
  SOURCES,
} from '@/app/(es)/mercados-e-indices/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Mercados e índices',
  description:
    'Qué es una acción, cómo se arma un índice por capitalización, qué hay dentro del S&P 500, el Nasdaq-100 y los índices mundiales, y qué muestra y qué no promete su historia de 1990 a 2025.',
}

const MercadosEIndicesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default MercadosEIndicesPage
