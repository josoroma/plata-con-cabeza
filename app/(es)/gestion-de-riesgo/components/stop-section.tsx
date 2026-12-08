import Link from 'next/link'

import {
  GAP_CHART_LABEL,
  SOURCES,
  TERMS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { gapScene } from '@/app/(es)/gestion-de-riesgo/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StopSection = () => (
  <LessonSection id='stop' title='El stop va donde la idea deja de ser cierta'>
    <Prose>
      <p>
        Un stop puesto a un porcentaje fijo de la entrada, o donde la pérdida
        todavía se aguanta, no dice nada del mercado. El lugar con sentido es el
        precio que desmiente la razón de la operación, como el mínimo que
        sostenía una subida o el soporte que usted esperaba que resistiera. La
        lección de <Link href='/velas'>velas</Link> usa el mismo criterio: si el
        precio cierra por debajo del mínimo de un martillo, la señal ya no vale.
      </p>
      <p>
        En la plataforma, el stop suele ser una{' '}
        <Term term={TERMS.ORDEN_STOP}>orden stop</Term> (stop loss): espera a
        que el precio toque el nivel y entonces se convierte en orden a mercado.
        Por eso no garantiza el precio. Si el mercado pasa de un cierre a la
        apertura siguiente sin negociar en medio, lo que se llama un{' '}
        <Term term={TERMS.HUECO}>hueco</Term>, la orden se ejecuta al primer
        precio disponible, que puede quedar lejos del stop. En un mercado rápido
        la ejecución también sale peor que el nivel, y esa diferencia es el{' '}
        <Term term={TERMS.DESLIZAMIENTO}>deslizamiento</Term>.
      </p>
    </Prose>
    <CandleFigure
      title='Un hueco se salta el stop'
      scenario={gapScene()}
      label={GAP_CHART_LABEL}
      height={260}
      caption='Datos de ejemplo. Compra en $50 con el stop en $47: el riesgo planeado es de $3 por unidad. Días después el precio abre en $44, la orden stop se ejecuta cerca de ese precio y la pérdida llega a unos $6 por unidad, el doble de lo planeado.'
    />
    <Prose>
      <p>
        Los stops tampoco se reparten al azar. En las órdenes de los clientes de
        un banco grande en el mercado de divisas, los stops se amontonaban justo
        después de los números redondos, y al llegar el precio a esos niveles
        los movimientos podían acelerarse.
        <Cite source={SOURCES.OSLER_2003} /> Un stop en un nivel obvio se
        ejecuta junto con muchos otros. Un proveedor de CFD como IG ofrece un
        stop garantizado, que respeta el nivel aunque haya hueco, a cambio de
        una prima que cobra si se activa.
        <Cite source={SOURCES.IG_CHARGES} />
      </p>
      <p>
        La pérdida planeada en el stop sirve de unidad y se escribe R. Si una
        operación arriesgaba ₡25 000 y ganó ₡50 000, su{' '}
        <Term term={TERMS.MULTIPLO_R}>múltiplo R</Term> fue +2R; si salió en el
        stop, fue −1R. En el ejemplo del hueco, la pérdida fue −2R. Medir en R
        permite comparar operaciones de tamaños distintos y calcular la{' '}
        <Term term={TERMS.ESPERANZA}>esperanza matemática</Term> de un método,
        que la lección de <Link href='/estrategias'>estrategias</Link> explica
        con detalle.
      </p>
      <p>
        Un stop no asegura un mejor resultado. En un modelo donde los precios se
        mueven al azar, una regla de stop baja el rendimiento esperado, y puede
        mejorarlo cuando los precios tienden a seguir en la dirección en que
        venían. En datos mensuales de Estados Unidos de 1950 a 2004, algunas
        reglas que pasaban de acciones a bonos después de una caída agregaron
        entre 0,5 y 1 punto porcentual por mes en los periodos fuera de las
        acciones y bajaron la volatilidad.
        <Cite source={SOURCES.KAMINSKI_LO_2014} /> Ese estudio cambia de activo
        una vez al mes y no mide stops de operaciones cortas. Lo que el stop
        hace en cualquier caso es acotar la pérdida planeada de cada operación,
        y sin esa cota no hay tamaño que calcular.
      </p>
    </Prose>
  </LessonSection>
)
