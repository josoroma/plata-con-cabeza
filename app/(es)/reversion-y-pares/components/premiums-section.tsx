import Link from 'next/link'

import { PatienceLab } from '@/app/(es)/reversion-y-pares/components/patience-lab'
import {
  FACTOR_FUND_COLUMNS,
  SOURCES,
  TERMS,
} from '@/app/(es)/reversion-y-pares/constants'
import {
  factorFundRows,
  premiumFacts,
} from '@/app/(es)/reversion-y-pares/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PremiumsSection = () => {
  const facts = premiumFacts()
  const rows = factorFundRows()

  return (
    <LessonSection
      id='primas'
      title='Las primas existen, pero se cobran en décadas'
    >
      <Prose>
        <p>
          La{' '}
          <Term term={TERMS.INVERSION_POR_FACTORES}>
            inversión por factores
          </Term>{' '}
          (factor investing) inclina una cartera hacia acciones con un rasgo que
          la investigación asoció con rendimientos más altos durante periodos
          largos. Fama y French encontraron en 1992 que dos medidas, el tamaño
          de la empresa y la razón entre su valor en libros y su precio de
          mercado, recogían juntas las diferencias de rendimiento promedio que,
          en las acciones de Estados Unidos, se asociaban con la beta, el
          tamaño, el endeudamiento, esa misma razón y la razón entre ganancias y
          precio. Cuando la <Term term={TERMS.BETA}>beta</Term> se medía por
          aparte del tamaño, las acciones de beta más alta no rindieron más en
          promedio.
          <Cite source={SOURCES.FAMA_FRENCH_1992} />
        </p>
        <p>
          Las <Term term={TERMS.ACCIONES_DE_VALOR}>acciones de valor</Term>{' '}
          muestran cuánto tiempo puede pasar una prima en contra. Según Arnott,
          Harvey, Kalesnik y Linnainmaa, el factor de valor de Fama y French,
          que compra las acciones baratas y vende en corto las caras, venía
          perdiendo desde 2007, y a mediados de 2020 acumulaba una caída cercana
          al 55%, la peor desde 1963. Lo atribuyen en parte a que el valor en
          libros deja por fuera los activos intangibles, como patentes, marcas y
          programas, y sobre todo a que las acciones de valor se abarataron
          frente a las demás: su valoración relativa pasó de estar entre la
          cuarta parte más alta de su historia, a inicios de 2007, a casi la más
          baja, en junio de 2020.
          <Cite source={SOURCES.ARNOTT_2021} />
        </p>
        <p>
          Después, el valor volvió a ganarle al crecimiento en algunos años. En
          2022, el índice Russell 1000 Value cayó cerca de 7,5% y el Russell
          1000 Growth, cerca de 29%.
          <Cite source={SOURCES.FTSE_RUSSELL_2022} /> En 2026, hasta el 3 de
          diciembre, el valor liquidativo del ETF VLUE de iShares, de acciones
          de valor de Estados Unidos, subió {facts.value}, y el del MTUM, de
          momentum, {facts.momentum}.
          <Cite source={SOURCES.ISHARES_VLUE} />
          <Cite source={SOURCES.ISHARES_MTUM} />
        </p>
        <h3>
          Rentabilidad, calidad y baja volatilidad también tienen décadas de
          datos
        </h3>
        <p>
          Novy-Marx encontró que la ganancia bruta dividida entre los activos
          predijo los rendimientos casi tan bien como la razón entre valor en
          libros y precio, y que las empresas rentables rindieron más aunque
          fueran más caras y más grandes. Sumar la rentabilidad mejoró bastante
          las estrategias de valor, sobre todo entre acciones grandes y
          líquidas.
          <Cite source={SOURCES.NOVY_MARX_2010} /> Asness, Frazzini y Pedersen
          llamaron calidad a una mezcla de seguridad, rentabilidad, crecimiento
          y buena administración. Las acciones de calidad rindieron más,
          ajustado por riesgo, que las de baja calidad, en Estados Unidos y en
          unos 24 países más.
          <Cite source={SOURCES.QMJ_2018} />
        </p>
        <p>
          La baja volatilidad va contra la idea de que más riesgo paga más.
          Baker, Bradley y Wurgler calcularon que $1 invertido en enero de 1968
          en las acciones menos volátiles de Estados Unidos llegó a cerca de $60
          a finales de 2008, mientras que $1 en las más volátiles terminó en
          unos 58 centavos, sin contar costos. Lo explican por el gusto de los
          inversionistas por acciones que se parecen a un billete de lotería y
          por los índices de referencia, que desaniman a los gestores
          profesionales de aprovechar la diferencia.
          <Cite source={SOURCES.BAKER_2011} />
        </p>
        <p>
          Frazzini y Pedersen dieron otra explicación: quien tiene límites para
          endeudarse compra acciones de beta alta para buscar más rendimiento, y
          las encarece. Su factor, que compra con apalancamiento activos de beta
          baja y vende los de beta alta, tuvo rendimientos ajustados por riesgo
          significativos en acciones de Estados Unidos y de otros 20 mercados,
          en bonos del Tesoro, en bonos de empresas y en futuros, y le fue mal
          cuando el financiamiento se volvió más difícil.
          <Cite source={SOURCES.BAB_2010} /> Novy-Marx y Velikov lo
          cuestionaron: según ellos, el resultado depende de una forma poco
          usual de estimar la beta, y se puede reproducir con carteras que le
          dan demasiado peso a acciones diminutas.
          <Cite source={SOURCES.NOVY_MARX_VELIKOV_2022} />
        </p>
        <p>
          El tamaño, por sí solo, recibió críticas por un historial débil, que
          cambia con el tiempo y se concentra en las empresas más diminutas.
          Asness y sus coautores encontraron que, al separar las empresas
          pequeñas de calidad de las de baja calidad, la prima del tamaño se
          volvía estable en el tiempo y aparecía en unas 30 industrias y 24
          mercados.
          <Cite source={SOURCES.ASNESS_SIZE_2018} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Cinco fondos de factores que cotizan en Estados Unidos'
        caption={
          <>
            Datos de cada emisor. En los fondos de iShares, activos netos al 4
            de diciembre de 2026 y rendimiento del valor liquidativo en 2026
            hasta el 3 de diciembre; en AVUV, rendimiento hasta el 30 de
            noviembre y gasto anual al 1 de enero de 2026. Rendimientos pasados,
            en dólares y antes de impuestos. Son ejemplos para comparar rasgos,
            no una recomendación.
            <Cite source={SOURCES.ISHARES_MTUM} />
            <Cite source={SOURCES.ISHARES_QUAL} />
            <Cite source={SOURCES.ISHARES_USMV} />
            <Cite source={SOURCES.ISHARES_VLUE} />
            <Cite source={SOURCES.AVANTIS_AVUV} />
          </>
        }
      >
        <CompareTable
          caption='Factor, gasto anual, activos netos, fecha de inicio, número de acciones y rendimiento en 2026 de cinco ETF de factores'
          rowHeader='Rasgo'
          columns={FACTOR_FUND_COLUMNS}
          rows={rows}
        />
      </FigureFrame>
      <Prose>
        <h3>Un fondo de factores compra solo un lado de la prima</h3>
        <p>
          Los factores de los estudios compran un grupo de acciones y venden en
          corto otro. Los fondos de la tabla solo compran: inclinan una cartera
          de acciones hacia el rasgo, así que la mayor parte de lo que rinden es
          el rendimiento del mercado, y la prima se nota en la diferencia entre
          unos y otros, como la de VLUE y MTUM en 2026. Antes de comparar fondos
          así desde Costa Rica, revise dónde está domiciliado cada uno: la
          lección de <Link href='/etfs'>ETF</Link> explica cómo cambian según
          ese domicilio la retención sobre los dividendos y el impuesto de
          sucesión. El momentum tiene su propia lección,{' '}
          <Link href='/tendencia-y-momentum'>tendencia y momentum</Link>.
        </p>
        <p>
          El laboratorio supone una prima anual y una volatilidad, y calcula la
          probabilidad de que la prima acumulada siga en negativo después de
          cada número de años. Los dos valores son supuestos, no estimaciones de
          ningún factor.
        </p>
      </Prose>
      <PatienceLab />
      <Callout tone='cuidado' title='Comprar el factor después de su mejor año'>
        <p>
          La subida de {facts.value} de VLUE en 2026 llegó después de una racha
          mala que, para el factor de valor, empezó en 2007 y a mediados de 2020
          llevaba una caída cercana al 55%.
          <Cite source={SOURCES.ISHARES_VLUE} />
          <Cite source={SOURCES.ARNOTT_2021} /> Quien escoge un factor por su
          último año compra después de la subida. Si vende en la siguiente racha
          mala, se queda con la caída y se pierde la recuperación.
        </p>
        <p>
          Morningstar encontró que la brecha entre lo que rindieron los fondos y
          lo que ganaron sus inversionistas fue mayor en los fondos más
          volátiles.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> La lección de{' '}
          <Link href='/portafolio'>armar un portafolio</Link> explica esa brecha
          y cómo una política de inversión escrita deja la decisión tomada antes
          de que llegue la racha mala.
        </p>
      </Callout>
    </LessonSection>
  )
}
