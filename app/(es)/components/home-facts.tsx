import type { HomeFactsProps } from '@/app/(es)/types'
import { courseFacts } from '@/app/(es)/utils'
import { StatRow } from '@/components/controls/stat-row'

export const HomeFacts = ({ sourceCount, termCount }: HomeFactsProps) => (
  <section
    aria-label='El curso en cifras'
    className='rounded-4xl bg-card ring-1 ring-foreground/5 dark:ring-foreground/10'
  >
    <StatRow stats={courseFacts(sourceCount, termCount)} className='py-5' />
  </section>
)
