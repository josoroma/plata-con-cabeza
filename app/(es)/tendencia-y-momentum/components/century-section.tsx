import Link from 'next/link'

import { CenturyTable } from '@/app/(es)/tendencia-y-momentum/components/century-table'
import { LiveRecordFigure } from '@/app/(es)/tendencia-y-momentum/components/live-record-figure'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import { liveFacts } from '@/app/(es)/tendencia-y-momentum/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CenturySection = () => {
  const facts = liveFacts()

  return (
    <LessonSection
      id='un-siglo'
      title='Un siglo a favor en simulación y años disparejos en vivo'
    >
      <Prose>
        <p>
          En la lección de{' '}
          <Link href='/analisis-tecnico#evidencia'>análisis técnico</Link> usted
          vio un resumen de dos estudios sobre seguimiento de tendencia. Sus
          cifras completas muestran el atractivo de la estrategia y también sus
          años malos.
        </p>
        <p>
          Moskowitz, Ooi y Pedersen probaron la regla de doce meses en 58{' '}
          <Term term={TERMS.CONTRATO_DE_FUTUROS}>contratos de futuros</Term> y a
          plazo sobre índices de acciones, divisas, materias primas y bonos de
          gobierno, con datos de 1965 a 2009. En los 58, el rendimiento de los
          doce meses anteriores ayudó a anticipar el del mes siguiente; el
          efecto duró cerca de un año y después se revirtió en parte. De 1985 a
          2009, la cartera que combinaba todos los mercados tuvo una{' '}
          <Term term={TERMS.RAZON_DE_SHARPE}>razón de Sharpe</Term> (Sharpe
          ratio) mayor que 1, unas 2,5 veces la del mercado de acciones.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> A pedido de un revisor de
          la revista, los autores la probaron también con datos de 1966 a 1985,
          y la razón de Sharpe fue 1,1.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} />
        </p>
        <p>
          Hurst, Ooi y Pedersen, de la gestora AQR, llevaron la idea a 67
          mercados (29 de materias primas, 11 índices de acciones, 15 de bonos y
          12 pares de divisas) con datos de 1880 a 2016, combinando señales de
          1, 3 y 12 meses. El rendimiento promedio fue positivo en cada década y
          en cada mercado, y las cerca de diez décadas anteriores a 1985 sirven
          como prueba{' '}
          <Term term={TERMS.FUERA_DE_MUESTRA}>fuera de muestra</Term> del
          estudio de 2012. La estrategia ganó en 8 de las 10 peores caídas de
          una cartera 60/40 (60% en acciones y 40% en bonos), aunque los autores
          advierten que puede fallar en desplomes muy rápidos, como el de 1987,
          porque no alcanza a tomar posiciones a tiempo.
          <Cite source={SOURCES.HURST_2017_PDF} />
        </p>
        <p>
          La versión de 2014 del mismo trabajo, con datos de 1880 a 2013,
          desglosa el resultado. Después de costos de transacción estimados, la
          estrategia simulada rindió 14,9% anual antes de comisiones y 11,2%
          después de cobrar 2% anual más 20% de las ganancias, con una
          volatilidad de 9,7%. Su{' '}
          <Term term={TERMS.CORRELACION}>correlación</Term> con el S&amp;P 500
          fue 0,00, y con los bonos del Tesoro a 10 años, −0,04.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> Los costos son una
          estimación: el documento los supone seis veces mayores antes de 1993
          que entre 2003 y 2013, deja por fuera el costo de renovar los
          contratos al vencer y advierte que las cifras son muy inciertas.
          <Cite source={SOURCES.AQR_CENTURY_2014} />
        </p>
        <p>
          El promedio esconde décadas muy distintas. Después de comisiones, la
          más floja fue la de 1910 a 1919, con 5,7% anual, y la mejor, la de
          1970 a 1979, con 21,3%. De 2000 a 2013 rindió 7,9% anual.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> Las diez mayores caídas de
          la simulación fueron de entre 13,5% y 26,3%. La{' '}
          <Term term={TERMS.CAIDA_MAXIMA}>caída máxima</Term>, de 26,3%, empezó
          en agosto de 1947, tocó fondo en diciembre de 1948 y se recuperó en
          mayo de 1951: 45 meses desde el máximo hasta volver a él. La segunda,
          de 25,3%, tardó 75 meses.
          <Cite source={SOURCES.AQR_CENTURY_2014} />
        </p>
        <p>
          El mismo documento simuló una cartera 60/40 de Estados Unidos que
          pasara la quinta parte a la estrategia de tendencia.
        </p>
      </Prose>
      <CenturyTable />
      <Prose>
        <p>
          La mezcla rindió un poco más, con menos volatilidad y una caída máxima
          menor. Los autores repitieron la cuenta suponiendo que la razón de
          Sharpe de la estrategia bajara a la mitad, a 0,4: aun así, el
          rendimiento se mantenía, la volatilidad bajaba de 11% a 9% y la caída
          máxima, de 62% a 51%.
          <Cite source={SOURCES.AQR_CENTURY_2014} /> Todo esto es simulación:
          reglas de hoy aplicadas a precios del pasado, con costos estimados,
          hecha por una gestora que vende la estrategia.
        </p>
        <p>
          Con plata real, los años fueron muy disparejos. En 2008, el Barclay
          CTA Index, un índice de fondos de{' '}
          <Term term={TERMS.FUTUROS_ADMINISTRADOS}>futuros administrados</Term>,
          ganó {facts.year2008}, según una nota de prensa.
          <Cite source={SOURCES.BARCLAY_CTA_2008} /> La estrategia simulada de
          Moskowitz, Ooi y Pedersen muestra el camino de esos meses: sus
          posiciones de tendencia perdieron en el tercer trimestre de 2008,
          ganaron mucho de octubre a diciembre y perdieron fuerte de marzo a
          mayo de 2009, cuando la crisis terminó y los precios dieron la vuelta.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} />
        </p>
        <p>
          El SG Trend Index sigue a diez de los fondos de seguimiento de
          tendencia más grandes por activos administrados.
          <Cite source={SOURCES.SG_TREND_DESCRIPTION} /> Ganó {facts.year2022}{' '}
          en 2022, su mejor año desde que se creó, según prensa especializada.
          <Cite source={SOURCES.FULLFX_2022} /> El resultado de 2023 no se pudo
          confirmar. En 2024 ganó {facts.year2024}.
          <Cite source={SOURCES.SG_TREND_2025_H1} /> Al{' '}
          {facts.firstHalf2025Date} perdía {facts.firstHalf2025} en el año y
          cerró 2025 ganando {facts.year2025}.
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} /> En 2026, al {facts.date2026},
          llevaba una ganancia de {facts.year2026}, después de perder{' '}
          {facts.november2026} en lo que iba de noviembre. Es una estimación
          provisional de Société Générale.
          <Cite source={SOURCES.SG_TREND_2026} />
        </p>
      </Prose>
      <LiveRecordFigure />
      <Callout title='Una simulación y un récord en vivo responden preguntas distintas'>
        <p>
          Una simulación aplica las reglas de hoy a precios viejos, con costos
          que alguien estimó, y muestra si la idea tuvo sentido en muchos
          mercados y décadas. Un índice como el SG Trend Index sigue a fondos
          que operaron con plata de clientes y muestra lo que vivieron sus
          inversionistas: un 2022 muy bueno y, después, años con ganancias
          chicas, como 2024 y 2025, con una caída de más de 10% en la primera
          mitad de 2025. Ante una cifra de largo plazo, pregúntese primero de
          cuál de los dos tipos es y quién la calculó.
        </p>
      </Callout>
    </LessonSection>
  )
}
