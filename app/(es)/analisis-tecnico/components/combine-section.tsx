import { TOOL_COLUMNS, TOOL_ROWS } from '@/app/(es)/analisis-tecnico/constants'
import {
  redundancyCaption,
  redundancyScene,
} from '@/app/(es)/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const CombineSection = () => (
  <LessonSection id='combinar' title='Más indicadores no dan más información'>
    <Prose>
      <p>
        Poner tres osciladores en el mismo gráfico parece sumar opiniones. Los
        tres se calculan con los mismos cierres, así que la mayor parte del
        tiempo dicen lo mismo.
      </p>
    </Prose>
    <CandleFigure
      title='Tres osciladores sobre la misma serie'
      scenario={redundancyScene()}
      label='Gráfico de velas de una serie lateral con tres paneles debajo: RSI, estocástico y MACD. Los tres suben y bajan casi al mismo tiempo.'
      height={200}
      caption={redundancyCaption()}
    />
    <Prose>
      <p>
        El MACD es otra manera de dibujar un cruce de medias. Cuando pasa por
        encima de cero, la media exponencial de 12 sesiones acaba de cruzar
        hacia arriba a la de 26. Sumarlo a un cruce de medias repite la misma
        señal con otro dibujo.
      </p>
      <p>
        Lo que sí agrega información es responder preguntas distintas. La tabla
        ordena las herramientas según la pregunta que responden y el mercado
        donde fallan.
      </p>
    </Prose>
    <FigureFrame kind='Comparación' title='Una herramienta por pregunta'>
      <CompareTable
        caption='Herramientas del análisis técnico según la pregunta que responden y cuándo fallan'
        rowHeader='Pregunta'
        columns={TOOL_COLUMNS}
        rows={TOOL_ROWS}
      />
    </FigureFrame>
    <Callout title='Una lectura completa'>
      <p>
        Una lectura que usa una herramienta por pregunta podría sonar así: «La
        serie deja máximos y mínimos más altos. El precio volvió a la vieja
        resistencia de 104 con poco volumen y el RSI bajó de 70 a 55. Si cierra
        por debajo de 103,50, la idea queda descartada». Dice hacia dónde, en
        qué lugar, con cuánta fuerza y con cuánto respaldo, y qué la
        invalidaría. No dice cuánto va a subir el precio.
      </p>
    </Callout>
  </LessonSection>
)
