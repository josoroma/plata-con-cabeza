import type { Metadata } from 'next'

import { AccessSection } from '@/app/(es)/bots-de-trading/components/access-section'
import { KeysSection } from '@/app/(es)/bots-de-trading/components/keys-section'
import { LimitsSection } from '@/app/(es)/bots-de-trading/components/limits-section'
import { PartsSection } from '@/app/(es)/bots-de-trading/components/parts-section'
import { RealMarketSection } from '@/app/(es)/bots-de-trading/components/real-market-section'
import { ReviewSection } from '@/app/(es)/bots-de-trading/components/review-section'
import { RulesSection } from '@/app/(es)/bots-de-trading/components/rules-section'
import { SECTIONS, SLUG, SOURCES } from '@/app/(es)/bots-de-trading/constants'
import { LessonLayout } from '@/components/lesson/lesson-layout'

export const metadata: Metadata = {
  title: 'Bots de trading',
  description:
    'Las piezas de un bot, las APIs abiertas a residentes de Costa Rica, los límites que evitan un desastre y las estafas que usan la palabra bot.',
}

const BotsDeTradingPage = () => (
  <LessonLayout
    slug={SLUG}
    sections={SECTIONS}
    sources={Object.values(SOURCES)}
  >
    <PartsSection />
    <AccessSection />
    <LimitsSection />
    <KeysSection />
    <RealMarketSection />
    <RulesSection />
    <ReviewSection />
  </LessonLayout>
)

export default BotsDeTradingPage
