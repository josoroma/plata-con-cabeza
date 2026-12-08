import type { Metadata } from 'next'

import { GlossaryBrowser } from '@/app/en/glosario/components/glossary-browser'
import { PageHero } from '@/components/lesson/page-hero'
import { termEntries } from '@/lib/registry/utils'

export const metadata: Metadata = {
  title: 'Glossary',
  description:
    'The investing, trading and crypto terms the course uses, defined in a few words and linked to the lessons where they appear.',
}

const EnglishGlossaryPage = () => (
  <div className='flex flex-col gap-6 pb-8'>
    <PageHero
      eyebrow='Reference'
      title='Glossary'
      summary='The terms the course defines, in alphabetical order. Each one links to the lessons where it appears. In the lessons, a word with a dotted underline leads to its entry here.'
    />
    <GlossaryBrowser entries={termEntries('en')} />
  </div>
)

export default EnglishGlossaryPage
