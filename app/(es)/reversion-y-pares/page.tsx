import type { Metadata } from 'next'

import { CarrySection } from '@/app/(es)/reversion-y-pares/components/carry-section'
import { PairsSection } from '@/app/(es)/reversion-y-pares/components/pairs-section'
import { PremiumsSection } from '@/app/(es)/reversion-y-pares/components/premiums-section'
import { ReversionSection } from '@/app/(es)/reversion-y-pares/components/reversion-section'
import { ReviewSection } from '@/app/(es)/reversion-y-pares/components/review-section'
import { ZooSection } from '@/app/(es)/reversion-y-pares/components/zoo-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/reversion-y-pares/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Reversión, pares y primas',
  description:
    'Apostar a que un precio vuelve, a que dos precios se reencuentran o a cobrar una prima: qué queda de cada idea después de los costos y de su publicación.',
}

const ReversionYParesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <ReversionSection />
    <PairsSection />
    <CarrySection />
    <PremiumsSection />
    <ZooSection />
    <ReviewSection />
  </LessonLayout>
)

export default ReversionYParesPage
