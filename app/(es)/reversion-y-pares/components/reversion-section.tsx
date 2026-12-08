import Link from 'next/link'

import { ReversionLab } from '@/app/(es)/reversion-y-pares/components/reversion-lab'
import {
  CONTRARIAN_RETURNS,
  CONTRARIAN_SERIES,
  SOURCES,
  TERMS,
} from '@/app/(es)/reversion-y-pares/constants'
import { reversionFacts } from '@/app/(es)/reversion-y-pares/utils'
import { BarsChart } from '@/components/charts/bars-chart'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ReversionSection = () => {
  const facts = reversionFacts()

  return (
    <LessonSection
      id='reversion'
      title='El rebote de corto plazo le paga a quien da liquidez'
    >
      <Prose>
        <p>
          En el laboratorio de la lección de{' '}
          <Link href='/estrategias'>estrategias de trading</Link>, la{' '}
          <Term term={TERMS.REVERSION_A_LA_MEDIA}>reversión a la media</Term>{' '}
          compraba un precio que se había alejado hacia abajo de su promedio:
          ganó en el rango y perdió cuando el precio tomó una tendencia. En
          acciones, la forma clásica de esa apuesta es la regla contraria:
          comprar las acciones que más cayeron en el periodo anterior y vender
          las que más subieron. En la versión de Lo y MacKinlay, cada acción
          pesa según cuánto se alejó su rendimiento del promedio del mercado.
          <Cite source={SOURCES.KHANDANI_LO_2007} /> La regularidad que esa
          regla busca cobrar se llama{' '}
          <Term term={TERMS.REVERSION_DE_CORTO_PLAZO}>
            reversión de corto plazo
          </Term>{' '}
          (short-term reversal).
        </p>
        <p>
          En datos viejos, la regla funcionaba. Lehmann encontró que las
          acciones que más subieron o bajaron en una semana se devolvían con
          fuerza la semana siguiente, y que esa ganancia aparente resistía las
          correcciones por el salto entre el precio de compra y el de venta y
          por costos de transacción razonables. Para él, la causa más probable
          era una ineficiencia del mercado de liquidez alrededor de los
          movimientos grandes de precio.
          <Cite source={SOURCES.LEHMANN_1990} /> Lo y MacKinlay mostraron que
          esa ganancia no prueba por sí sola que los inversionistas reaccionen
          de más: en su muestra, más de la mitad venía de que las acciones
          grandes se mueven primero y las pequeñas las siguen con rezago.
          <Cite source={SOURCES.LO_MACKINLAY_1990} />
        </p>
        <p>
          Nagel mostró quién cobra el rebote. Quien compra cuando otro necesita
          vender rápido actúa como{' '}
          <Term term={TERMS.PROVEEDOR_DE_LIQUIDEZ}>proveedor de liquidez</Term>,
          y la ganancia de las reglas de reversión se comportó como el pago por
          ese servicio. Ese pago se pudo predecir con el VIX, el índice de la
          volatilidad que el mercado de opciones espera para la bolsa de Estados
          Unidos, y se disparó en la crisis de 2007 a 2009, cuando los
          intermediarios, cortos de capital, dejaron de dar liquidez.
          <Cite source={SOURCES.NAGEL_2012} />
        </p>
      </Prose>
      <FigureFrame
        kind='Gráfico'
        title='La regla contraria cobraba cada vez menos'
        caption={
          <>
            Rendimiento diario promedio de la regla contraria de Lo y MacKinlay
            en acciones de Estados Unidos, antes de costos. La cifra de 2007
            llega hasta el 31 de agosto. Fuente: Khandani y Lo.
            <Cite source={SOURCES.KHANDANI_LO_2007} />
          </>
        }
      >
        <BarsChart
          label='Rendimiento diario promedio de la regla contraria en 1995, 2000 y 2007, antes de costos'
          data={CONTRARIAN_RETURNS}
          series={CONTRARIAN_SERIES}
          xKey='anio'
          yFormat='percent-fine'
          size='sm'
        />
      </FigureFrame>
      <Prose>
        <p>
          En 1995, la regla rindió en promedio {facts.first} por día antes de
          costos; en 2000, {facts.middle}, y en 2007, hasta el 31 de agosto,{' '}
          {facts.last}. Khandani y Lo advirtieron que la cifra de 1995 no era
          realista, porque dejaba por fuera las comisiones, el efecto de las
          propias órdenes sobre el precio y los límites para vender en corto.
          Atribuyeron la caída a más competencia, a cambios en la estructura del
          mercado y en la tecnología, a más capital detrás de la misma
          estrategia y a una volatilidad más baja.
          <Cite source={SOURCES.KHANDANI_LO_2007} />
        </p>
        <p>
          Con costos reales, queda poco. Frazzini, Israel y Moskowitz aplicaron
          los costos de operación de un gestor institucional a varias primas
          conocidas, y la reversión de corto plazo no sobrevivió con un fondo de
          tamaño razonable, ni siquiera con una cartera armada para gastar menos
          en operar.
          <Cite source={SOURCES.FRAZZINI_ISRAEL_MOSKOWITZ_2012} /> Las firmas
          que hoy cobran el rebote compiten en velocidad y en costo por
          operación. Quien compra una acción «sobrevendida» con una orden a
          mercado suele estar del otro lado: paga la inmediatez que esas firmas
          cobran.
        </p>
        <p>
          El laboratorio aplica una regla de este tipo a una serie de ejemplo.
          Mide la distancia entre el precio y su media reciente en desviaciones
          estándar, un <Term term={TERMS.PUNTAJE_Z}>puntaje z</Term> (z-score).
          Compra cuando el precio queda por debajo de la media tantas
          desviaciones como marca el umbral de entrada, hace una{' '}
          <Term term={TERMS.VENTA_EN_CORTO}>venta en corto</Term> cuando queda
          esas mismas desviaciones por arriba y cierra cuando el precio vuelve
          cerca de la media. Suba el costo por operación hasta ver dónde se
          acaba la ganancia, y después cambie a la serie que se vuelve
          tendencia.
        </p>
      </Prose>
      <ReversionLab />
      <Prose>
        <p>
          Con la serie que vuelve a su media, cada operación captura un
          movimiento corto, así que una fracción de punto por operación alcanza
          para comerse buena parte de la ganancia. Con la serie que se vuelve
          tendencia, la regla sigue apostando contra un precio que ya no
          regresa, y la cuenta termina en pérdida.
        </p>
        <h3>
          En agosto de 2007, quienes daban liquidez también tuvieron que vender
        </h3>
        <p>
          La semana del 6 de agosto de 2007, varios fondos cuantitativos grandes
          que compraban unas acciones y vendían otras en corto tuvieron pérdidas
          sin precedentes. Khandani y Lo calcularon qué le pasó a la regla
          contraria sin apalancamiento: perdió 1,16% el 7 de agosto, 2,83% el 8
          y 2,86% el 9, en total 6,85% en tres sesiones, unas 12 desviaciones
          estándar diarias según los autores. El 10 de agosto ganó 5,92%, y la
          semana cerró en −0,43%. Los autores también calcularon la regla con un{' '}
          <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term> de 8 a 1. En
          su cuenta, ese 8 suma lo comprado y lo vendido en corto, así que cada
          resultado se multiplica por cuatro: las mismas tres sesiones se
          habrían llevado algo más de la cuarta parte del capital.
          <Cite source={SOURCES.KHANDANI_LO_2007} /> Su hipótesis fue que uno o
          más portafolios grandes de este tipo se deshicieron rápido, por
          llamadas de margen o por recortes de riesgo, y que las ventas se
          contagiaron a portafolios parecidos.
          <Cite source={SOURCES.KHANDANI_LO_2007} />
        </p>
        <p>
          Con datos de operaciones, los mismos autores encontraron después que
          el desarme empezó en julio y siguió hasta fin de año. Una estrategia
          de creación de mercado, la que gana por dar liquidez, perdió con
          fuerza esa semana y ganó antes y después. Desde el 8 de agosto, parte
          del capital que daba liquidez se retiró por un tiempo.
          <Cite source={SOURCES.KHANDANI_LO_2008} />
        </p>
        <h3>La evidencia sobre el RSI es escasa</h3>
        <p>
          El RSI de la lección de{' '}
          <Link href='/analisis-tecnico'>análisis técnico</Link> también sirve
          como regla de reversión: comprar cuando marca sobreventa y vender
          cuando marca sobrecompra. Chong, Ng y Liew probaron reglas con el MACD
          y el RSI en cinco índices de países de la OCDE, con datos diarios de
          1976 a 2002. Solo dos reglas dieron ganancias anormales significativas
          de forma consistente, y únicamente en los índices de Milán y Toronto.
          La del RSI no usaba la sobreventa: compraba cuando el indicador
          cruzaba 50 hacia arriba.
          <Cite source={SOURCES.CHONG_NG_LIEW_2014} /> Al 7 de diciembre de
          2026, la investigación para este curso no encontró un estudio revisado
          por pares que pruebe la regla clásica, el RSI de 14 sesiones con los
          niveles de 70 y 30, con datos recientes de Estados Unidos o de ETF,
          fuera de la muestra original, con costos realistas y con corrección
          por haber probado muchas reglas.
        </p>
      </Prose>
    </LessonSection>
  )
}
