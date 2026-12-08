import { RsiLab } from '@/app/(es)/analisis-tecnico/components/rsi-lab'
import { TERMS } from '@/app/(es)/analisis-tecnico/constants'
import {
  divergenceCaption,
  divergenceScene,
} from '@/app/(es)/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OscillatorsSection = () => (
  <LessonSection id='osciladores' title='Los osciladores miden velocidad'>
    <Prose>
      <p>
        Un <Term term={TERMS.OSCILADOR}>oscilador</Term> se dibuja en un panel
        aparte, debajo del precio, y se mueve entre dos límites o alrededor de
        una línea central. Estos tres suelen venir en las plataformas con los
        valores que se indican:
      </p>
      <ul>
        <li>
          El <Term term={TERMS.RSI}>RSI</Term> de 14 sesiones compara el tamaño
          de las subidas y de las caídas recientes, en una escala de 0 a 100.
          Por encima de 70 se habla de{' '}
          <Term term={TERMS.SOBRECOMPRA}>sobrecompra</Term>; por debajo de 30,
          de sobreventa.
        </li>
        <li>
          El <Term term={TERMS.ESTOCASTICO}>estocástico</Term> de 14 sesiones
          indica en qué parte del recorrido entre el máximo y el mínimo
          recientes quedó el cierre. Sus marcas habituales son 80 y 20.
        </li>
        <li>
          El <Term term={TERMS.MACD}>MACD</Term> resta una media exponencial de
          26 sesiones a una de 12 y dibuja al lado una media de 9 sesiones de
          esa diferencia, que sirve de línea de señal.
        </li>
      </ul>
      <p>
        La palabra sobrecompra se presta a confusión. Un RSI de 75 dice que las
        subidas recientes fueron mucho mayores que las caídas. Sobre si el
        activo está caro no dice nada, porque el indicador no conoce sus
        ganancias, sus dividendos ni sus deudas. En una tendencia fuerte, el RSI
        puede pasar semanas arriba de 70 mientras el precio sigue subiendo. En
        un rango, esas mismas lecturas suelen coincidir con el techo.
      </p>
    </Prose>
    <RsiLab />
    <Prose>
      <p>
        Una <Term term={TERMS.DIVERGENCIA}>divergencia</Term> aparece cuando el
        precio marca un máximo más alto y el oscilador uno más bajo: la subida
        sigue, con menos fuerza. A veces el precio se da vuelta después. Otras
        veces la divergencia se repite dos o tres veces y la subida continúa.
      </p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='Divergencia seguida de una caída'
        scenario={divergenceScene('giro')}
        label='Gráfico de velas con el RSI debajo: el precio marca un segundo máximo más alto que el primero mientras el RSI marca uno más bajo. Después el precio cae.'
        height={220}
        caption={divergenceCaption('giro')}
      />
      <CandleFigure
        title='Dos divergencias, y la subida sigue'
        scenario={divergenceScene('continua')}
        label='Gráfico de velas con el RSI debajo: el precio marca tres máximos cada vez más altos mientras el RSI marca tres cada vez más bajos. Después el precio sigue subiendo.'
        height={220}
        caption={divergenceCaption('continua')}
      />
    </div>
    <Prose>
      <p>
        Un ejemplo de divergencia sobre un gráfico real casi siempre se eligió
        después de saber cómo terminó. Para saber cuánto vale la señal hay que
        contar todas las divergencias de una serie, también las que no
        anticiparon nada.
      </p>
    </Prose>
  </LessonSection>
)
