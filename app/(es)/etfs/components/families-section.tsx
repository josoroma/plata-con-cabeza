import { FundFinder } from '@/app/(es)/etfs/components/fund-finder'
import { SOURCES, TERMS } from '@/app/(es)/etfs/constants'
import { factsDate, familyFacts } from '@/app/(es)/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const FamiliesSection = () => {
  const facts = familyFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='familias' title='Un mismo índice, varios fondos'>
      <Prose>
        <p>
          Solo del S&amp;P 500, la tabla de abajo reúne {facts.sp500Funds}{' '}
          fondos, de distintos emisores, domicilios y clases. Entre fondos del
          mismo índice cambian la comisión, el domicilio, lo que hacen con los
          dividendos y la forma de <Term term={TERMS.REPLICA}>réplica</Term>.
        </p>
        <p>
          La mayoría de los ETF de índice compra todas las acciones del índice,
          en la misma proporción.
          <Cite source={SOURCES.WIKIPEDIA_ETF} /> CSPX lo hace con el S&amp;P
          500.
          <Cite source={SOURCES.JUSTETF_CSPX} /> Un índice con miles de empresas
          se puede copiar con una muestra: VWRA, que sigue el FTSE All-World,
          replica por muestreo y al {asOf} tenía {facts.vwraHoldings}{' '}
          posiciones.
          <Cite source={SOURCES.JUSTETF_VWRA} /> SPXS sigue el S&amp;P 500 con
          una réplica sintética: contrata con bancos permutas (swaps) que le
          pagan el rendimiento del índice, y eso agrega el riesgo de que un
          banco no cumpla.
          <Cite source={SOURCES.JUSTETF_SPXS} />
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          Dos fondos de la misma exposición pueden tener carteras distintas. VEA
          e IEFA, de mercados desarrollados, dejan por fuera a Estados Unidos;
          IWDA, que sigue el MSCI World, lo incluye. VT sigue un índice mundial
          que incluye empresas pequeñas. Los fondos de bonos de la tabla
          invierten en deuda con grado de inversión, y AGGU y VAGU cubren el
          riesgo de tipo de cambio frente al dólar.
        </p>
        <p>
          Los fondos irlandeses cotizan con varios tickers, uno por bolsa o
          moneda: CSPX y SXR8 son el mismo fondo.
          <Cite source={SOURCES.JUSTETF_CSPX} /> El{' '}
          <Term term={TERMS.ISIN}>ISIN</Term>, en cambio, es uno por cada clase
          del fondo y no cambia de una bolsa a otra: con él, usted confirma qué
          está comprando.
        </p>
      </Prose>
      <FundFinder />
      <Callout tone='idea' title='Ningún dato decide solo'>
        <p>
          Para comparar dos fondos del mismo índice, mire juntos la comisión, el
          domicilio, la clase, la diferencia de seguimiento y el diferencial con
          que se negocia en la bolsa donde usted compraría. Un fondo con la
          comisión más baja puede costar más si su diferencial es ancho o si su
          domicilio le retiene más dividendos.
        </p>
      </Callout>
    </LessonSection>
  )
}
