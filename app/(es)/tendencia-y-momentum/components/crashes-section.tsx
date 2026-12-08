import { CrashMonthsFigure } from '@/app/(es)/tendencia-y-momentum/components/crash-months-figure'
import { MtumFigure } from '@/app/(es)/tendencia-y-momentum/components/mtum-figure'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import { mtumFacts } from '@/app/(es)/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CrashesSection = () => {
  const facts = mtumFacts()

  return (
    <LessonSection
      id='caidas'
      title='El momentum cae fuerte cuando el mercado rebota'
    >
      <Prose>
        <p>
          Daniel y Moskowitz estudiaron la versión transversal en acciones de
          Estados Unidos, de enero de 1927 a marzo de 2013: comprar la décima
          parte de las acciones que más subieron en doce meses y vender en corto
          la décima parte con peor rendimiento. Esa cartera teórica rindió en
          promedio 17,9% al año por encima de la tasa sin riesgo, con una
          volatilidad de 30%. Sus resultados mensuales tuvieron una{' '}
          <Term term={TERMS.ASIMETRIA_NEGATIVA}>asimetría negativa</Term> muy
          marcada, de −4,70: muchos meses buenos y unos pocos desastrosos.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
      </Prose>
      <CrashMonthsFigure />
      <Prose>
        <p>
          Los desplomes llegaron en momentos de pánico, después de caídas
          fuertes del mercado y con la volatilidad alta, justo cuando el mercado
          rebotó. En esos rebotes, las acciones castigadas del año anterior
          subieron mucho más que las ganadoras, y eran las mismas que la cartera
          tenía vendidas en corto. En julio y agosto de 1932, las perdedoras
          subieron 232% y las ganadoras, 32%. De marzo a mayo de 2009, con el
          mercado arriba 26%, las perdedoras subieron 163% y las ganadoras, 8%.
          Después vinieron tramos largos de resultados flojos: de junio de 1932
          a diciembre de 1939 y de marzo de 2009 a marzo de 2013.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
        <p>
          Hubo un episodio reciente en las semanas previas al 7 de julio de
          2026. Una estrategia de momentum muy seguida, que compra acciones
          ganadoras y vende en corto las perdedoras, cayó más de 3% por segunda
          semana consecutiva, su peor racha en más de tres años según datos de
          S&amp;P Global. Con datos de Goldman Sachs, los fondos sistemáticos
          que compran unas acciones y venden en corto otras perdieron 3,1% en
          cinco días y después otro 2,1%. La nota de Hedgeweek atribuye la caída
          a la salida de plata de las acciones favorecidas por la inteligencia
          artificial hacia acciones más baratas y defensivas, a límites de
          riesgo que obligaron a reducir posiciones, a que muchos fondos tenían
          las mismas apuestas después de varios años de subidas y a compras de
          pequeños inversionistas que perseguían rupturas. El índice de momentum
          de S&amp;P acababa de tocar su nivel más alto desde que empezó, en
          2002.
          <Cite source={SOURCES.HEDGEWEEK_MOMENTUM_2026} /> El tamaño exacto de
          la caída en un factor de momentum estándar no se pudo confirmar.
        </p>
        <p>
          La estrategia de valor, que compra lo barato frente a sus fundamentos,
          tendió a moverse en sentido contrario al momentum. Asness, Moskowitz y
          Pedersen midieron una correlación promedio de −0,60 entre los dos
          dentro de los mercados de acciones y de −0,54 en las otras clases de
          activos. Una mezcla mitad valor y mitad momentum en todas las clases
          de activos tuvo una razón de Sharpe de 1,42 en la versión de trabajo
          de junio de 2012.
          <Cite source={SOURCES.ASNESS_2013} />
        </p>
        <p>
          Un fondo de momentum que usted puede comprar en bolsa se parece poco a
          la cartera de los estudios. MTUM, un <Term term={TERMS.ETF}>ETF</Term>{' '}
          de momentum, tiene unas 125 acciones de Estados Unidos y no vende
          ninguna en corto.
          <Cite source={SOURCES.ISHARES_MTUM} /> Como solo compra, sube y baja
          con el mercado, además de inclinarse hacia las acciones que más
          subieron. Bajó {facts.year2022} en 2022, subió {facts.year2024} en
          2024 y {facts.year2025} en 2025, y al {facts.date2026} llevaba una
          ganancia de {facts.year2026} en el año.
          <Cite source={SOURCES.ISHARES_MTUM_FACT_SHEET} />
          <Cite source={SOURCES.ISHARES_MTUM} />
        </p>
      </Prose>
      <MtumFigure />
    </LessonSection>
  )
}
