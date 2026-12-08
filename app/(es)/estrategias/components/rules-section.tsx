import Link from 'next/link'

import { PlanBuilder } from '@/app/(es)/estrategias/components/plan-builder'
import { ANATOMY_COLUMNS, TERMS } from '@/app/(es)/estrategias/constants'
import {
  anatomyFacts,
  anatomyRows,
  anatomyScenario,
} from '@/app/(es)/estrategias/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const RulesSection = () => {
  const facts = anatomyFacts()

  return (
    <LessonSection
      id='reglas'
      title='Una estrategia son reglas que otra persona podría seguir'
    >
      <Prose>
        <p>
          Una estrategia de trading es un conjunto de reglas escritas. Para
          saber si está completa hay una prueba sencilla: si otra persona, con
          el mismo gráfico y sus reglas en la mano, tomaría exactamente las
          mismas operaciones, está completa. Si en algún paso hace falta
          «sentir» el mercado, falta una regla.
        </p>
        <p>Las reglas tienen que responder seis preguntas:</p>
        <ol>
          <li>Qué mercado opera y en qué temporalidad decide.</li>
          <li>
            Qué condición tiene que estar presente antes de buscar una entrada:
            el <Term term={TERMS.SETUP}>setup</Term>.
          </li>
          <li>
            Qué hecho puntual abre la operación, y con qué orden: el{' '}
            <Term term={TERMS.DISPARADOR}>disparador de entrada</Term>.
          </li>
          <li>
            En qué precio queda descartada la idea: el{' '}
            <Term term={TERMS.STOP_LOSS}>stop</Term>, o stop loss.
          </li>
          <li>Dónde toma la ganancia o qué señal cierra la operación.</li>
          <li>Cuántas acciones compra, según lo que pierde si toca el stop.</li>
        </ol>
        <p>
          El ejemplo de abajo es una compra en un retroceso dentro de una
          subida, escrita con esas seis reglas y aplicada a una serie de
          ejemplo. La columna de la derecha dice lo que cada regla produjo en el
          gráfico.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Seis reglas escritas y lo que hicieron'
      >
        <CompareTable
          caption='Cada regla del ejemplo y su resultado en la serie del gráfico siguiente'
          rowHeader='Parte'
          columns={ANATOMY_COLUMNS}
          rows={anatomyRows()}
        />
      </FigureFrame>
      <CandleFigure
        title='Una operación de principio a fin'
        scenario={anatomyScenario()}
        label='Gráfico de velas diarias de ejemplo. El precio sube por encima de su media de 10 sesiones, marca un máximo, retrocede varias sesiones y una vela cierra sobre el máximo de la anterior. La compra entra en la apertura siguiente, el precio rebota sin llegar al objetivo y luego cae hasta el stop.'
        caption='Datos de ejemplo. La línea es la media de 10 sesiones. Las líneas horizontales marcan la entrada, el stop y el objetivo a dos veces la distancia del stop.'
        height={300}
      />
      <Prose>
        <p>
          Esta operación perdió. El precio rebotó, no llegó al objetivo y volvió
          a caer hasta el stop en la sesión {facts.exitSession}: el resultado
          fue {facts.result}, unos {facts.loss} en una cuenta de {facts.account}
          . Las reglas hicieron su trabajo, porque la pérdida fue la que se
          había aceptado antes de entrar. Una sola operación no dice si la
          estrategia sirve; para eso hacen falta muchas, medidas con el mismo
          criterio.
        </p>
        <p>
          Para comparar operaciones de tamaños distintos se mide en{' '}
          <Term term={TERMS.MULTIPLO_R}>R</Term>, la plata que se pierde si el
          precio toca el stop. Tocar el stop es −1R, y un objetivo a{' '}
          {facts.target} gana el doble de lo arriesgado. La lección de{' '}
          <Link href='/gestion-de-riesgo'>gestión de riesgo</Link> trata a fondo
          el tamaño de la posición y la ubicación del stop.
        </p>
        <p>
          Escriba ahora las suyas. Cada parte que deje vacía es una decisión que
          tendría que tomar con la operación abierta, que es el peor momento
          para decidir. La séptima parte del formulario, cuándo no operar,
          también es una regla: días de anuncios de tasas o de resultados,
          rachas de pérdidas, semanas sin tiempo para vigilar una posición.
        </p>
      </Prose>
      <PlanBuilder />
      <Prose>
        <p>
          El plan dice qué va a hacer. La{' '}
          <Term term={TERMS.BITACORA}>bitácora de operaciones</Term> registra lo
          que hizo: por qué abrió cada operación, dónde entró y salió, cuánto
          arriesgaba y cuánto dejó, medido en R. Con unas decenas de registros,
          la bitácora responde dos preguntas que la memoria contesta mal: si
          siguió sus reglas y si, siguiéndolas, el resultado promedio fue
          positivo. El <Link href='/simulador'>simulador de trading</Link> lleva
          una bitácora así mientras practica.
        </p>
      </Prose>
    </LessonSection>
  )
}
