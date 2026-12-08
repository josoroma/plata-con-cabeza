import Link from 'next/link'

import { ClaimDrill } from '@/app/(es)/reversion-y-pares/components/claim-drill'
import { SOURCES, TERMS } from '@/app/(es)/reversion-y-pares/constants'
import { costaRicaFacts } from '@/app/(es)/reversion-y-pares/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ZooSection = () => {
  const facts = costaRicaFacts()

  return (
    <LessonSection
      id='zoologico'
      title='De cientos de anomalías publicadas, muchas no resisten otra prueba'
    >
      <Prose>
        <p>
          Los investigadores llaman{' '}
          <Term term={TERMS.ZOOLOGICO_DE_FACTORES}>zoológico de factores</Term>{' '}
          a los cientos de factores publicados para explicar los rendimientos de
          las acciones. Harvey, Liu y Zhu argumentaron que, con tantos factores
          probados, la vara tradicional de un estadístico t mayor que 2 ya no
          alcanza. El estadístico t compara un resultado con su margen de error:
          con un t de 2, un resultado así saldría por azar cerca de una vez de
          cada 20 aunque el factor no sirviera, y entre cientos de intentos esas
          casualidades se acumulan. Propusieron exigirle a un factor nuevo un t
          mayor que 3, y concluyeron que la mayoría de los hallazgos publicados
          en economía financiera probablemente son falsos.
          <Cite source={SOURCES.HARVEY_LIU_ZHU_2014} /> La lección{' '}
          <Link href='/backtesting'>Probar una estrategia sin engañarse</Link>{' '}
          explica cómo se cuela ese azar en un backtest.
        </p>
        <p>
          En la versión de trabajo de 2017, Hou, Xue y Zhang replicaron 447
          anomalías con un método que les quita peso a las acciones diminutas.
          Casi dos tercios no fueron significativas con la vara usual de 5%,
          entre ellas más de nueve de cada diez variables de liquidez, y cerca
          del 85% no pasó un t de 3. Las que sobrevivieron solían ser bastante
          más pequeñas que en el estudio original.
          <Cite source={SOURCES.HOU_XUE_ZHANG_2017} />
        </p>
        <p>
          Jensen, Kelly y Pedersen llegaron a otra conclusión con un método
          estadístico distinto: la mayoría de los factores sí se replicó, se
          agrupó en 13 temas y funcionó fuera de la muestra en datos nuevos de
          93 países. Para ellos, que haya tantos factores fortalece la evidencia
          en vez de debilitarla. Uno de los autores declara ingresos por
          consultoría de AQR, una gestora de fondos.
          <Cite source={SOURCES.JENSEN_KELLY_PEDERSEN_2021} />
        </p>
        <p>
          Entre las dos posiciones queda un criterio práctico. Una prima merece
          más confianza cuando aparece en muchos mercados y periodos, tiene una
          explicación económica, otros investigadores la replicaron y siguió
          apareciendo después de publicarse. Aun así, después de publicadas, las
          primas rindieron menos: McLean y Pontiff, citados en la lección de{' '}
          <Link href='/estrategias'>estrategias de trading</Link>, encontraron
          que las carteras de 97 predictores publicados ganaron en promedio 58%
          menos después de la publicación, antes de costos.
          <Cite source={SOURCES.MCLEAN_PONTIFF_2016} /> Con los costos de un
          gestor institucional, el tamaño, el valor y el momentum sobrevivieron;
          la reversión de corto plazo, no.
          <Cite source={SOURCES.FRAZZINI_ISRAEL_MOSKOWITZ_2012} />
        </p>
        <h3>
          Las fechas que parecían pagar pierden fuerza al contar las reglas
          probadas
        </h3>
        <p>
          Un <Term term={TERMS.EFECTO_CALENDARIO}>efecto calendario</Term> ata
          el rendimiento a una fecha. Ariel encontró que, entre 1963 y 1982, el
          último día de bolsa antes de un feriado rindió en promedio unas 9 a 14
          veces lo que rindieron los demás días, y que más de la tercera parte
          de lo que ganó el mercado en esos años se ganó en los ocho días antes
          de feriados de cada año.
          <Cite source={SOURCES.ARIEL_1990} /> Según un resumen del estudio de
          McConnell y Xu, entre 1926 y 2005 quien invirtió en acciones de
          Estados Unidos en promedio solo recibió un premio por el riesgo en el
          cambio de mes, es decir, el último día de bolsa de un mes y los tres
          primeros del siguiente, y el efecto apareció en la gran mayoría de los
          35 países estudiados.
          <Cite source={SOURCES.MCCONNELL_XU_2008} />
        </p>
        <p>
          Según un resumen del repaso de Schwert, varios efectos parecen haberse
          debilitado o desaparecido después de publicarse, entre ellos el del
          tamaño y el efecto fin de semana, que hacía rendir menos a los lunes.
          El efecto enero de las acciones pequeñas se debilitó después de
          documentarse y no parece verse en los rendimientos de las carteras de
          acciones pequeñas que manejan los gestores.
          <Cite source={SOURCES.SCHWERT_2002} />
        </p>
        <p>
          El efecto Halloween, conocido en inglés como «Sell in May and go
          away», sí aguantó una prueba fuera de la muestra original. Según un
          resumen del artículo de Bouman y Jacobsen, de enero de 1970 a agosto
          de 1998 los meses de noviembre a abril rindieron bastante más que los
          de mayo a octubre, que quedaron cerca de cero, en casi todos los 37
          mercados estudiados.
          <Cite source={SOURCES.BOUMAN_JACOBSEN_2002} /> En esos mismos
          mercados, de noviembre de 1998 a abril de 2012, la diferencia promedió
          unos 10 puntos porcentuales. La estrategia que se estudió para
          cobrarla quedaba fuera de la bolsa de mayo a octubre y entraba con
          200% de exposición, es decir, con apalancamiento, de noviembre a
          abril.
          <Cite source={SOURCES.ANDRADE_2013} />
        </p>
        <p>
          Desde Costa Rica, cada ida y vuelta entre colones y dólares cuesta. El{' '}
          {facts.counterDate}, los bancos compraban el dólar a{' '}
          {facts.counterBuy} o menos y lo vendían desde {facts.counterSell}, una
          diferencia de cerca de {facts.counterSpread}.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> Una regla que
          sale de la bolsa en mayo, pasa la plata a colones y vuelve a comprar
          dólares en noviembre pagaría esa diferencia una vez al año, además de
          comisiones e impuestos.
        </p>
        <p>
          Sullivan, Timmermann y White hicieron una prueba más exigente. Con 100
          años de datos diarios del Dow Jones, tomaron en cuenta todas las
          reglas de calendario que se pudieron haber probado, casi 9 500 en su
          documento de trabajo, y los efectos que parecían muy significativos
          uno por uno dejaron de serlo.
          <Cite source={SOURCES.SULLIVAN_TIMMERMANN_WHITE_2001} /> Clasifique
          cada afirmación de la práctica como evidencia sólida, dudosa o ruido.
        </p>
      </Prose>
      <ClaimDrill />
    </LessonSection>
  )
}
