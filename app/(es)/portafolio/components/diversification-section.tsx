import Link from 'next/link'

import { CorrelationChart } from '@/app/(es)/portafolio/components/correlation-chart'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { diversificationFacts } from '@/app/(es)/portafolio/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const DiversificationSection = () => {
  const facts = diversificationFacts()

  return (
    <LessonSection
      id='diversificar'
      title='Diversificar es juntar activos que no caen igual'
    >
      <Prose>
        <p>
          <Term term={TERMS.DIVERSIFICACION}>Diversificar</Term> es repartir la
          plata entre activos, regiones y monedas para que el daño de uno solo
          no decida el resultado. Ayuda en la medida en que esos activos no
          suban y bajen al mismo tiempo. La{' '}
          <Term term={TERMS.CORRELACION}>correlación</Term> mide justamente eso:
          vale 1 si dos activos se movieron igual, 0 si no hubo relación y −1 si
          se movieron al revés.
        </p>
      </Prose>
      <CorrelationChart />
      <Prose>
        <p>
          De {facts.firstYear} a {facts.lastYear}, el MSCI World tuvo una
          correlación de {facts.correlationWorld} con el S&amp;P 500: juntarlos
          diversificó poco. Según el anuario de UBS de 2026, las empresas de
          Estados Unidos suman {facts.usShare} del valor de las bolsas del
          mundo, así que un índice de países desarrollados lleva mucho del
          S&amp;P 500 adentro.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} /> Los emergentes marcaron{' '}
          {facts.correlationEmerging} y los bonos {facts.correlationBonds}: sus
          años buenos y malos coincidieron menos con los de las acciones de
          Estados Unidos.
        </p>
        <p>
          Ninguna región va adelante siempre. Según UBS, desde 1900 las acciones
          de los mercados desarrollados rindieron más que las de los emergentes,
          y de 1960 a 2025 fue al revés.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} />
        </p>
        <p>
          Dentro de un mismo mercado pasa algo parecido con las empresas. Entre{' '}
          {facts.winnersFrom} y {facts.winnersTo}, el {facts.winners} de las
          empresas de Estados Unidos con mejores resultados explicó toda la
          ganancia neta de la bolsa sobre las letras del Tesoro.
          <Cite source={SOURCES.BESSEMBINDER_2018} /> Un portafolio de pocas
          empresas puede quedarse sin ninguna de esas; un índice amplio las
          incluye a todas.
        </p>
        <p>
          La diversificación tiene límites. En {facts.bothFellYear} cayeron a la
          vez el S&amp;P 500 ({facts.sharesBothFell}) y los bonos de Estados
          Unidos ({facts.bondsBothFell}).
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} /> Por qué cayeron también los
          bonos lo explica la lección de <Link href='/bonos'>bonos</Link>.
        </p>
      </Prose>
      <Callout tone='cuidado' title='Escoger el reparto por el retrovisor'>
        De {facts.boomFrom} a {facts.boomTo}, el Nasdaq-100 subió{' '}
        {facts.nasdaqBoom} al año sin contar dividendos, más que cualquier otro
        índice de la tabla. Quien armó su reparto en enero de 2000 pensando en
        esa década vio caer el índice {facts.nasdaqBust} hasta el cierre de{' '}
        {facts.bustTo}, con cierres de diciembre.
        <Cite source={SOURCES.NASDAQ100_PRICE} /> Sin dividendos, el índice
        volvió a su nivel de fin de 1999 {facts.nasdaqRegained}.
      </Callout>
    </LessonSection>
  )
}
