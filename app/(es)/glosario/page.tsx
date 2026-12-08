import type { Metadata } from 'next'

import { GlossaryBrowser } from '@/app/(es)/glosario/components/glossary-browser'
import { PageHero } from '@/components/lesson/page-hero'
import { termEntries } from '@/lib/registry/utils'

export const metadata: Metadata = {
  title: 'Glosario',
  description:
    'Los términos de inversión, trading y cripto que usa el curso, definidos en pocas palabras y enlazados a las lecciones donde aparecen.',
}

const GlossaryPage = () => (
  <div className='flex flex-col gap-6 pb-8'>
    <PageHero
      eyebrow='Referencia'
      title='Glosario'
      summary='Los términos que el curso define, en orden alfabético. Cada uno enlaza a las lecciones donde aparece. En las lecciones, una palabra subrayada con puntos lleva a su entrada aquí.'
    />
    <GlossaryBrowser entries={termEntries()} />
  </div>
)

export default GlossaryPage
