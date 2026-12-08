import type { Metadata } from 'next'

import { SourceBrowser } from '@/app/(es)/fuentes/components/source-browser'
import { Callout } from '@/components/lesson/callout'
import { PageHero } from '@/components/lesson/page-hero'
import { COURSE_REVIEWED } from '@/lib/course/constants'
import { formatDate } from '@/lib/format/utils'
import { sourceEntries } from '@/lib/registry/utils'

export const metadata: Metadata = {
  title: 'Fuentes',
  description:
    'Las referencias detrás de cada cifra del curso, con su fecha de publicación y la fecha en que se consultaron.',
}

const SourcesPage = () => (
  <div className='flex flex-col gap-8 pb-8'>
    <PageHero
      eyebrow='Referencia'
      title='Fuentes'
      summary='Cada precio, tasa, comisión, ley o estadística del curso remite a una de estas referencias. Al lado de cada una aparece cuándo se publicó, cuándo se consultó y en qué lecciones se usa.'
    />
    <Callout tone='dato' title='Cómo leer las fechas'>
      <p>
        La primera fecha es la del documento o la de los datos que contiene. La
        segunda es el día en que alguien abrió la página y leyó la cifra. El
        curso se revisó completo el {formatDate(COURSE_REVIEWED)}. Las tasas,
        las comisiones y las leyes cambian, así que antes de decidir conviene
        abrir la fuente y confirmar.
      </p>
    </Callout>
    <SourceBrowser entries={sourceEntries()} />
  </div>
)

export default SourcesPage
