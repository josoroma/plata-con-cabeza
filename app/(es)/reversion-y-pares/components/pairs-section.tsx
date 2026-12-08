import Link from 'next/link'

import { PairsSimulator } from '@/app/(es)/reversion-y-pares/components/pairs-simulator'
import {
  PAIRS_METHOD_SERIES,
  PAIRS_METHODS,
  SOURCES,
  TERMS,
} from '@/app/(es)/reversion-y-pares/constants'
import { BarsChart } from '@/components/charts/bars-chart'
import { SeriesLegend } from '@/components/charts/series-legend'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PairsSection = () => (
  <LessonSection id='pares' title='Un par rinde mientras la relación aguante'>
    <Prose>
      <p>
        El <Term term={TERMS.ARBITRAJE_ESTADISTICO}>arbitraje estadístico</Term>{' '}
        (statistical arbitrage) lleva la misma apuesta a activos parecidos entre
        sí: compra el que quedó barato frente a los demás y vende en corto el
        que quedó caro. Su forma más simple es el{' '}
        <Term term={TERMS.TRADING_DE_PARES}>trading de pares</Term> (pairs
        trading). En el método de la distancia, la regla busca las dos acciones
        cuyos precios, puestos en la misma escala, se movieron más parecido
        durante un periodo de formación. Cuando después se separan, compra la
        que quedó abajo, vende en corto la que quedó arriba y cierra cuando
        vuelven a juntarse.
        <Cite source={SOURCES.GATEV_2006} />
      </p>
      <p>
        Gatev, Goetzmann y Rouwenhorst probaron esa regla con datos diarios de
        acciones de Estados Unidos de 1962 a 2002. Las carteras de pares, que se
        financian solas porque lo que entra por la venta en corto paga la
        compra, rindieron en exceso, en promedio, hasta cerca de 11% al año
        antes de costos, y esas ganancias solían superar estimaciones
        conservadoras de los costos.
        <Cite source={SOURCES.GATEV_2006} />
      </p>
      <p>
        Que dos acciones se hayan movido juntas no asegura que lo sigan
        haciendo. La correlación, que la lección de{' '}
        <Link href='/portafolio'>armar un portafolio</Link> usó para repartir el
        riesgo, mide si dos rendimientos se movieron parecido en el pasado. La{' '}
        <Term term={TERMS.COINTEGRACION}>cointegración</Term> pide algo más: que
        una combinación fija de los dos precios vuelva una y otra vez a un mismo
        promedio, aunque cada precio por separado pueda irse lejos. Una fusión,
        un escándalo o un cambio de negocio pueden romper esa relación sin
        aviso.
      </p>
      <p>
        El simulador arma dos acciones de ejemplo que comparten el movimiento
        del mercado y se separan un poco cada día. Las primeras sesiones sirven
        para medir el tamaño normal de la distancia entre ellas. Después, cuando
        la distancia pasa el umbral de entrada, compra la de abajo y vende en
        corto la de arriba por el mismo monto. Mueva los umbrales y luego rompa
        la relación.
      </p>
    </Prose>
    <PairsSimulator />
    <Prose>
      <p>
        Con datos reales, la regla perdió fuerza. Do y Faff extendieron la
        muestra hasta junio de 2009 y encontraron que las ganancias venían
        bajando, y que los pares que nunca volvieron a juntarse explicaban hasta
        cerca del 70% de esa caída. La regla tuvo buenos años en el mercado
        bajista de 2000 a 2002 y en la crisis de 2007 a 2009.
        <Cite source={SOURCES.DO_FAFF_2010} /> En otro estudio, con acciones de
        Estados Unidos de 1963 a 2009, los mismos autores restaron las
        comisiones, el efecto de las órdenes sobre el precio y el costo de pedir
        prestadas las acciones. A los pares mejor escogidos les quedó cerca de
        0,3 puntos porcentuales al mes, ajustado por riesgo, y con esos costos
        tanto los pares como la reversión de corto plazo dejaron de ser
        rentables en general después de 2002.
        <Cite source={SOURCES.DO_FAFF_2012} />
      </p>
    </Prose>
    <FigureFrame
      kind='Gráfico'
      title='Tres formas de escoger pares, antes y después de costos'
      caption={
        <>
          Rendimiento en exceso promedio por mes de cada método, en acciones de
          Estados Unidos de 1962 a 2014, con costos que cambian con el tiempo.
          Cifras aproximadas, tomadas de un resumen del artículo de Rad, Low y
          Faff.
          <Cite source={SOURCES.RAD_LOW_FAFF_2016} />
        </>
      }
    >
      <BarsChart
        label='Rendimiento en exceso promedio por mes de los métodos de distancia, cointegración y cópula, antes y después de costos'
        data={PAIRS_METHODS}
        series={PAIRS_METHOD_SERIES}
        xKey='metodo'
        yFormat='percent-fine'
        size='sm'
      />
      <SeriesLegend series={PAIRS_METHOD_SERIES} />
    </FigureFrame>
    <Prose>
      <p>
        Rad, Low y Faff compararon tres formas de escoger los pares: la
        distancia, la cointegración y las cópulas, una herramienta estadística
        que describe cómo dependen entre sí dos rendimientos, por aparte de cómo
        se mueve cada uno. Después de costos, a los dos primeros métodos les
        quedó cerca de un tercio de punto porcentual al mes, y a las cópulas,
        casi nada. Desde 2009, las oportunidades de operar con los dos primeros
        se volvieron mucho más escasas.
        <Cite source={SOURCES.RAD_LOW_FAFF_2016} />
      </p>
      <h3>
        Con apalancamiento, una relación rota casi hunde a un fondo entero
      </h3>
      <p>
        El fondo Long-Term Capital Management (LTCM) apostaba a que las
        diferencias de precio entre valores parecidos se iban a cerrar. A
        finales de 1997 tenía cerca de $30 de deuda por cada $1 de capital,
        porque había devuelto capital a sus inversionistas sin achicar sus
        posiciones. En agosto de 1998, después de que Rusia devaluó su moneda y
        declaró una moratoria de su deuda, esas diferencias se abrieron en vez
        de cerrarse, y LTCM perdió 44% de su valor solo en ese mes. El 23 de
        setiembre de 1998, catorce bancos y casas de bolsa pusieron cerca de
        $3 600 millones a cambio del 90% del fondo, en un acuerdo que coordinó
        la Reserva Federal sin prestar plata propia.
        <Cite source={SOURCES.FED_HISTORY_LTCM} />
      </p>
      <p>
        En una cuenta pequeña, vender en corto cuesta más de lo que parece. El
        préstamo de las acciones se paga mientras la posición está abierta, los
        dividendos de la acción vendida corren por cuenta de quien la vendió, y
        el dueño de las acciones puede pedirlas de vuelta en cualquier momento.
        Como cada par busca una diferencia pequeña, el precio al que se ejecuta
        cada orden decide buena parte del resultado.
      </p>
    </Prose>
  </LessonSection>
)
