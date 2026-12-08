import type { Metadata } from 'next'

import { CarrySection } from '@/app/en/reversion-y-pares/components/carry-section'
import { PairsSection } from '@/app/en/reversion-y-pares/components/pairs-section'
import { PremiumsSection } from '@/app/en/reversion-y-pares/components/premiums-section'
import { ReversionSection } from '@/app/en/reversion-y-pares/components/reversion-section'
import { ReviewSection } from '@/app/en/reversion-y-pares/components/review-section'
import { ZooSection } from '@/app/en/reversion-y-pares/components/zoo-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/reversion-y-pares/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Reversion, pairs and premiums',
  description:
    'Betting that a price comes back, that two prices meet again or on collecting a premium: what is left of each idea after costs and after it was published.',
}

const EnglishReversionYParesPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <ReversionSection />
    <PairsSection />
    <CarrySection />
    <PremiumsSection />
    <ZooSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishReversionYParesPage
