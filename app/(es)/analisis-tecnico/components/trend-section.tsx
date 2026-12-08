import Link from 'next/link'

import { TrendDrill } from '@/app/(es)/analisis-tecnico/components/trend-drill'
import {
  TERMS,
  TREND_ANATOMY_CAPTION,
} from '@/app/(es)/analisis-tecnico/constants'
import { trendAnatomyScene } from '@/app/(es)/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TrendSection = () => (
  <LessonSection
    id='tendencia'
    title='La tendencia está en los máximos y los mínimos'
  >
    <Prose>
      <p>
        Cada subida del precio termina en un máximo y cada caída, en un mínimo.
        La secuencia de esos giros define la{' '}
        <Term term={TERMS.TENDENCIA}>tendencia</Term>:
      </p>
      <ul>
        <li>
          Alcista: cada máximo y cada mínimo quedan más arriba que los
          anteriores.
        </li>
        <li>Bajista: cada máximo y cada mínimo quedan más abajo.</li>
        <li>
          Lateral, o <Term term={TERMS.RANGO}>rango</Term>: los máximos se
          repiten en una zona, los mínimos en otra, y ninguno avanza.
        </li>
      </ul>
      <p>
        Una <Term term={TERMS.LINEA_DE_TENDENCIA}>línea de tendencia</Term> une
        los mínimos de una subida, o los máximos de una caída, y deja ver la
        pendiente. Que un cierre la atraviese es un aviso. La definición, en
        cambio, se rompe con la secuencia: un máximo que no supera al anterior y
        después un mínimo por debajo del anterior.
      </p>
    </Prose>
    <CandleFigure
      title='Cómo termina una tendencia alcista'
      scenario={trendAnatomyScene()}
      label='Gráfico de velas: una subida con máximos y mínimos cada vez más altos y una línea punteada que une los mínimos. Al final, un cierre cae debajo de la línea, aparece un máximo más bajo y después un mínimo más bajo.'
      height={280}
      caption={TREND_ANATOMY_CAPTION}
    />
    <Prose>
      <p>
        Cuando el mínimo más bajo confirma el cambio, el precio ya cayó un
        tramo. Quien sale con el primer cierre debajo de la línea sale antes, y
        también sale de más subidas que después siguieron. Esperar menos da
        salidas más tempranas y más salidas en falso; esperar más da menos
        salidas en falso y más tardías.
      </p>
      <p>
        La lección de <Link href='/velas'>velas japonesas</Link> mostró que los
        mismos precios se ven distintos según la duración de cada vela. Con la
        tendencia pasa igual: una serie puede ser alcista en velas semanales y
        bajista en velas de una hora. Antes de clasificar, fije la duración de
        vela que le interesa.
      </p>
      <p>
        Practique con nueve gráficos. Al responder, cada uno marca sus máximos y
        sus mínimos.
      </p>
    </Prose>
    <TrendDrill />
  </LessonSection>
)
