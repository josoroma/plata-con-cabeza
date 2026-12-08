import Link from 'next/link'

import { BootstrapLab } from '@/app/(es)/backtesting/components/bootstrap-lab'
import { WalkForwardDiagram } from '@/app/(es)/backtesting/components/walk-forward-diagram'
import {
  PROTOCOL_STEPS,
  SOURCES,
  TERMS,
} from '@/app/(es)/backtesting/constants'
import { validationFacts } from '@/app/(es)/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ValidationSection = () => {
  const facts = validationFacts()

  return (
    <LessonSection
      id='validacion'
      title='Los datos de prueba se apartan antes de mirar'
    >
      <Prose>
        <p>
          La defensa contra el sobreajuste es probar la regla con datos que no
          se usaron para afinarla. Partir la historia una sola vez, en un tramo
          para afinar y otro para probar, deja un único resultado de prueba, con
          mucho ruido, y ese tramo de prueba muchas veces se vuelve a usar hasta
          que alguna variante pasa. Bailey y sus coautores sostienen que esas
          pruebas simples de reserva suelen ser poco confiables en backtests de
          inversión.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <p>
          Con datos de mercado, el orden de las fechas importa. La validación
          cruzada común (cross-validation) parte los datos en tramos y usa cada
          uno, por turnos, para probar, mientras afina con todos los demás. Con
          precios, eso significa afinar con el futuro para probar sobre el
          pasado. Por esa razón, la documentación de scikit-learn, una
          biblioteca de Python para aprendizaje automático, la considera
          inadecuada para series de tiempo. Su TimeSeriesSplit pone cada tramo
          de prueba después de su tramo de entrenamiento, el que se usa para
          afinar, y permite dejar un hueco entre los dos con el parámetro gap.
          <Cite source={SOURCES.SKLEARN_SPLIT} />
        </p>
        <p>
          El <Term term={TERMS.WALK_FORWARD}>análisis walk-forward</Term> lleva
          esa idea a la práctica: afina la regla en una ventana, la prueba en el
          tramo siguiente, que no vio, y corre la ventana hacia adelante. En el
          ejemplo de QuantConnect, la estrategia se vuelve a optimizar cada mes
          con los 365 días anteriores y opera con los parámetros ganadores hasta
          la optimización siguiente. Su documentación advierte que los valores
          óptimos cambian según dónde empieza y dónde termina la ventana.
          <Cite source={SOURCES.QC_WALK_FORWARD} /> El probador de MetaTrader 5
          trae una versión sencilla: optimiza en la primera parte del periodo y
          muestra aparte el resultado de la última, que puede ser la mitad, un
          tercio o un cuarto del periodo, o empezar en una fecha elegida.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          Queda una filtración más sutil. Si la regla se entrena para predecir
          algo que se sabe varios días después, como «¿subió 2% en los 5 días
          siguientes?», la respuesta de los últimos días de entrenamiento
          depende de precios que caen dentro del tramo de prueba. La{' '}
          <Term term={TERMS.PURGA_Y_EMBARGO}>purga y el embargo</Term> descartan
          esos datos traslapados y un margen después de cada tramo de prueba. El
          parámetro gap de scikit-learn hace algo parecido a la purga con un
          hueco de tamaño fijo.
        </p>
      </Prose>
      <WalkForwardDiagram />
      <Prose>
        <p>
          Bailey, Borwein, López de Prado y Zhu propusieron medir la
          probabilidad de sobreajuste: la probabilidad de que la variante que
          ganó dentro de la muestra quede por debajo de la mediana de todas las
          variantes fuera de ella. Para estimarla parten la historia en bloques
          y prueban todas las maneras de usar la mitad de los bloques para
          elegir y la otra mitad para evaluar. Con {facts.blocks} bloques son{' '}
          {facts.combinations} combinaciones. La regla habitual rechaza un
          modelo cuando esa probabilidad pasa de {facts.threshold}. En un
          ejemplo con datos sintéticos, {facts.inSample} de los Sharpe dentro de
          la muestra fueron positivos, cerca de {facts.outOfSample} de los de
          fuera fueron negativos y la probabilidad de sobreajuste dio{' '}
          {facts.probability}.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <p>
          Los autores reconocen sus límites. El método necesita el registro
          completo de intentos, así que esconder intentos esconde sobreajuste.
          No detecta una prueba con costos mal puestos o con datos del futuro, y
          no ve cambios del mercado que quedan fuera de la muestra.
          <Cite source={SOURCES.BAILEY_PBO_2017} />
        </p>
        <h3>La caída de la prueba es solo una de muchas posibles</h3>
        <p>
          Con la regla ya fija, el{' '}
          <Term term={TERMS.REMUESTREO}>remuestreo</Term> (bootstrap) arma
          historias alternativas con las mismas operaciones, en otro orden o
          sacadas al azar con reposición. Sullivan, Timmermann y White
          calcularon con remuestreo sus valores p corregidos por la búsqueda.
          <Cite source={SOURCES.STW_1999} />
        </p>
        <p>
          El laboratorio usa una historia de ejemplo de 100 operaciones medidas
          en <Term term={TERMS.MULTIPLO_R}>múltiplos de R</Term>, lo que se
          arriesgó en cada una. La barra resaltada contiene la caída de la
          historia original, que no tiene por qué ser la peor. La lección de{' '}
          <Link href='/gestion-de-riesgo#rachas'>gestión de riesgo</Link> trata
          las rachas perdedoras con más detalle.
        </p>
      </Prose>
      <BootstrapLab />
      <Prose>
        <p>
          Todo esto se pierde si, después de ver el resultado fuera de la
          muestra, se vuelve a ajustar la regla. Cada ajuste de ese tipo suma
          intentos, y la reserva deja de ser reserva. Un orden de trabajo que
          junta esas precauciones:
        </p>
        <ol>
          {PROTOCOL_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Prose>
    </LessonSection>
  )
}
