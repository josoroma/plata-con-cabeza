import { SOURCES, TERMS } from '@/app/(es)/mercados-e-indices/constants'
import { localMarketFacts } from '@/app/(es)/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SharesSection = () => {
  const local = localMarketFacts()

  return (
    <LessonSection id='acciones' title='Una acción es una parte de una empresa'>
      <Prose>
        <p>
          Las empresas grandes dividen su propiedad en millones de partes
          iguales para poder venderlas. Cada parte es una{' '}
          <Term term={TERMS.ACCION}>acción</Term>, y a su dueño le toca la
          suerte de la empresa. Si las ganancias crecen, la acción suele valer
          más, y la empresa puede repartir parte de ellas como{' '}
          <Term term={TERMS.DIVIDENDO}>dividendos</Term>. Si el negocio va mal,
          la acción vale menos, y en una quiebra puede quedar en cero. A
          diferencia de quien presta plata con un bono o un certificado a plazo,
          al accionista nadie le promete devolverle lo que puso.
        </p>
        <p>
          La <Term term={TERMS.BOLSA}>bolsa</Term> es el mercado donde esas
          partes cambian de dueño. Una empresa vende acciones al público por
          primera vez en una{' '}
          <Term term={TERMS.OFERTA_PUBLICA_INICIAL}>
            oferta pública inicial
          </Term>{' '}
          (IPO, por sus siglas en inglés) y con eso consigue capital. De ahí en
          adelante las acciones se negocian entre inversionistas, y la empresa
          no recibe plata por esas ventas. El precio de cada momento es el
          último en que un comprador y un vendedor se pusieron de acuerdo.
        </p>
        <p>
          El precio de una acción multiplicado por el número de acciones da la{' '}
          <Term term={TERMS.CAPITALIZACION}>capitalización bursátil</Term>, el
          valor que el mercado le da a la empresa entera. Con ese número se
          compara el tamaño de las empresas. El precio suelto de una acción dice
          poco: una empresa con acciones de US$50 puede valer más que otra con
          acciones de US$500 si tiene muchas más acciones en circulación.
        </p>
      </Prose>
      <Callout
        tone='tico'
        title='En la bolsa local casi no se negocian acciones'
      >
        <p>
          La Bolsa Nacional de Valores es sobre todo un mercado de deuda. En{' '}
          {local.month} se negociaron ahí {local.total} (millones de millones de
          colones), y {local.publicShare} fue papel del sector público. Las
          acciones sumaron unos {local.equity} en todo el mes: cerca de{' '}
          {local.equityPerHundredThousand} por cada {local.hundredThousand}{' '}
          negociados.
          <Cite source={SOURCES.BCCR_IMCE_OCT_2026} />
        </p>
        <p>
          Con tan poca negociación de acciones en el país, quien quiera ser
          dueño de empresas grandes las busca en bolsas de otros países, en
          dólares u otra moneda. Para quien gana y gasta en colones, el tipo de
          cambio se suma al resultado: un índice puede subir en dólares y,
          convertido a colones, rendir menos o más, según cómo se haya movido el
          tipo de cambio.
        </p>
      </Callout>
    </LessonSection>
  )
}
