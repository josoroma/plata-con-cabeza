import Link from 'next/link'

import { ExpectancyLab } from '@/app/(es)/estrategias/components/expectancy-lab'
import { SOURCES, TERMS } from '@/app/(es)/estrategias/constants'
import { expectancyFacts } from '@/app/(es)/estrategias/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ExpectancySection = () => {
  const facts = expectancyFacts()

  return (
    <LessonSection
      id='esperanza'
      title='El porcentaje de aciertos, por sí solo, no dice nada'
    >
      <Prose>
        <p>
          Una regla que acierta 70% de las veces puede perder plata, y una que
          acierta 35% puede ganarla. Lo que decide es la{' '}
          <Term term={TERMS.ESPERANZA}>esperanza matemática</Term> (expectancy),
          el resultado promedio por operación. Combina cuántas veces gana la
          regla, cuánto gana cuando gana, cuánto pierde cuando pierde y cuánto
          paga en costos.
        </p>
        <p>
          Medida en R, la cuenta es esta: proporción de aciertos por ganancia
          promedio, menos proporción de fallos por pérdida promedio, menos el
          costo de cada operación. Con {facts.winRate} de aciertos, ganancias de{' '}
          {facts.avgWin}R y pérdidas de {facts.avgLoss}R, antes de costos quedan{' '}
          {facts.winShare} × {facts.avgWin} − {facts.lossShare} ×{' '}
          {facts.avgLoss} = {facts.gross} por operación.
        </p>
        <p>
          Si se despeja la proporción de aciertos con la que el resultado da
          cero, sale el punto de equilibrio: (pérdida promedio + costo) ÷
          (ganancia promedio + pérdida promedio). Una regla que gana el doble de
          lo que pierde necesita acertar una de cada tres veces antes de costos.
          Una que gana la mitad de lo que pierde necesita acertar dos de cada
          tres. Los costos suben ese umbral, y lo suben más mientras más cerca
          estén el stop y el objetivo.
        </p>
        <p>
          Al 6 de diciembre de 2026, IG anunciaba en su sitio del Reino Unido un
          diferencial mínimo de {facts.spread} puntos en el par euro-dólar; en
          divisas, a esos puntos se les dice pips.
          <Cite source={SOURCES.IG_CHARGES} /> Con el objetivo a la misma
          distancia que el stop, el equilibrio sin costos está en{' '}
          {facts.noSpread} de aciertos. Con ese diferencial, y un objetivo y un
          stop de {facts.near.distance} puntos, sube a {facts.near.rate}. Con{' '}
          {facts.far.distance} puntos, apenas a {facts.far.rate}. El mismo costo
          es un obstáculo grande para quien busca movimientos cortos y uno
          pequeño para quien busca movimientos largos. Además es un mínimo: en
          los momentos agitados el diferencial se abre.
        </p>
        <p>
          El laboratorio calcula la esperanza con los números que usted ponga y
          simula cientos de cuentas que aplican la misma regla, cada una con su
          propio orden de aciertos y fallos.
        </p>
      </Prose>
      <ExpectancyLab />
      <Prose>
        <p>
          Con los valores iniciales la esperanza es de {facts.net} por
          operación, y aun así {facts.below} de las cuentas simuladas termina
          abajo después de {facts.trades} operaciones. La esperanza es un
          promedio de largo plazo. No dice cuánto puede durar una mala racha, ni
          asegura que la racha termine antes de que la cuenta se agote. La
          lección de <Link href='/gestion-de-riesgo'>gestión de riesgo</Link>{' '}
          trata esas rachas, el riesgo de ruina y el tamaño de posición que las
          aguanta.
        </p>
        <p>
          Queda un problema de fondo. En el laboratorio, el porcentaje de
          aciertos y las ganancias promedio son datos que usted escribe. En la
          realidad salen de una muestra de operaciones, y una muestra puede
          engañar.
        </p>
      </Prose>
    </LessonSection>
  )
}
