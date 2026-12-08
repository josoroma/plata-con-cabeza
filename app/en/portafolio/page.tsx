import type { Metadata } from 'next'

import { AllocationSection } from '@/app/en/portafolio/components/allocation-section'
import { BalanceSection } from '@/app/en/portafolio/components/balance-section'
import { BehaviourSection } from '@/app/en/portafolio/components/behaviour-section'
import { DiversificationSection } from '@/app/en/portafolio/components/diversification-section'
import { EntrySection } from '@/app/en/portafolio/components/entry-section'
import { GoalsSection } from '@/app/en/portafolio/components/goals-section'
import { RebalanceSection } from '@/app/en/portafolio/components/rebalance-section'
import { ReviewSection } from '@/app/en/portafolio/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/en/portafolio/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Building a portfolio',
  description:
    'Goals and time frame, the split between stocks and bonds, diversification, the ROP and the colón, contributions, rebalancing and a written policy, with the record from 1990 to 2025.',
}

const EnglishPortafolioPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
    locale='en'
  >
    <GoalsSection />
    <AllocationSection />
    <DiversificationSection />
    <BalanceSection />
    <EntrySection />
    <RebalanceSection />
    <BehaviourSection />
    <ReviewSection />
  </LessonLayout>
)

export default EnglishPortafolioPage
