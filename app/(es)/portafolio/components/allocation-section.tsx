import { AllocationBuilder } from '@/app/(es)/portafolio/components/allocation-builder'
import { StockBondDial } from '@/app/(es)/portafolio/components/stock-bond-dial'
import { SOURCES, TERMS } from '@/app/(es)/portafolio/constants'
import { allocationFacts } from '@/app/(es)/portafolio/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AllocationSection = () => {
  const facts = allocationFacts()

  return (
    <LessonSection
      id='reparto'
      title='El reparto entre acciones y bonos marca el viaje'
    >
      <Prose>
        <p>
          La <Term term={TERMS.ASIGNACION}>asignación de activos</Term> es el
          reparto de la plata entre clases de activos, como acciones, bonos y
          efectivo. Ese reparto define el viaje: cuánto puede rendir la mezcla,
          cuánto se mueve de un año a otro y qué tan hondo cae en un mal año.
        </p>
        <p>
          En una tabla de rendimientos por año calendario, en dólares y antes de
          costos e impuestos, el S&amp;P 500 con dividendos reinvertidos rindió{' '}
          {facts.sharesReturn} anual de {facts.firstYear} a {facts.lastYear}, o{' '}
          {facts.sharesReal} de{' '}
          <Term term={TERMS.RENDIMIENTO_REAL}>rendimiento real</Term> después de
          la inflación de Estados Unidos, y su peor año fue{' '}
          {facts.sharesWorstYear}, con {facts.sharesWorst}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.FRED_CPI} /> Los bonos de Estados Unidos con
          grado de inversión rindieron {facts.bondsReturn} anual,{' '}
          {facts.bondsReal} en términos reales, y su peor año fue{' '}
          {facts.bondsWorstYear}, con {facts.bondsWorst}.
          <Cite source={SOURCES.NOVEL_INVESTOR} /> Las letras del Tesoro a tres
          meses apenas le ganaron a la inflación: {facts.billsReal} real al año.
          <Cite source={SOURCES.DAMODARAN} />
        </p>
      </Prose>
      <StockBondDial />
      <Prose>
        <p>
          Cada paso hacia las acciones subió el rendimiento anualizado de ese
          período y hundió su peor año. Con {facts.mixShares} en el S&amp;P 500
          y {facts.mixBonds} en bonos, la mezcla rindió {facts.mixReturn} anual
          y su peor año fue {facts.mixWorstYear}, con {facts.mixWorst}. Dos
          medidas resumen ese vaivén: la{' '}
          <Term term={TERMS.VOLATILIDAD}>volatilidad</Term>, que dice cuánto se
          alejaron los años del promedio, y la{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>caída máxima</Term>, que mide la peor
          bajada desde un punto alto.
        </p>
        <p>
          Con volatilidad alta, el promedio simple engaña. El MSCI Emergentes
          tuvo un año promedio de {facts.emergingAverage}, pero compuesto rindió{' '}
          {facts.emergingReturn} anual.
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} /> Las caídas pesan más que las
          subidas del mismo tamaño: después de perder 50%, hace falta ganar 100%
          para volver al punto de partida.
        </p>
      </Prose>
      <AllocationBuilder />
      <Prose>
        <p>
          El dial y el laboratorio muestran un solo camino: el que ocurrió entre{' '}
          {facts.firstYear} y {facts.lastYear}. Otro período da otro orden. De{' '}
          {facts.lostDecadeFrom} a {facts.lostDecadeTo}, el S&amp;P 500 con
          dividendos terminó con {facts.sharesLostDecade}: una década entera en
          rojo.
          <Cite source={SOURCES.SP500_TR} /> Con datos desde {facts.longFrom},
          un dólar invertido en acciones de Estados Unidos se convirtió en{' '}
          {facts.longShares} al cierre de {facts.longTo}, frente a{' '}
          {facts.longBonds} en bonos y {facts.longBills} en letras del Tesoro,
          en términos nominales; la inflación de Estados Unidos promedió{' '}
          {facts.longInflation} al año en ese lapso.
          <Cite source={SOURCES.UBS_YEARBOOK_2026} /> Ese registro también es de
          un solo país, y el peor año de una tabla solo marca lo peor que ya
          pasó.
        </p>
      </Prose>
    </LessonSection>
  )
}
