import type { Metadata } from 'next'

import { AllocationSection } from '@/app/(es)/portafolio/components/allocation-section'
import { BalanceSection } from '@/app/(es)/portafolio/components/balance-section'
import { BehaviourSection } from '@/app/(es)/portafolio/components/behaviour-section'
import { DiversificationSection } from '@/app/(es)/portafolio/components/diversification-section'
import { EntrySection } from '@/app/(es)/portafolio/components/entry-section'
import { GoalsSection } from '@/app/(es)/portafolio/components/goals-section'
import { RebalanceSection } from '@/app/(es)/portafolio/components/rebalance-section'
import { ReviewSection } from '@/app/(es)/portafolio/components/review-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/portafolio/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Armar un portafolio',
  description:
    'Metas y plazo, el reparto entre acciones y bonos, diversificación, el ROP y el colón, aportes, rebalanceo y una política escrita, con la historia de 1990 a 2025.',
}

const PortafolioPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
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

export default PortafolioPage
