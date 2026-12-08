import { HorizonLab } from '@/app/(es)/fundamentos/components/horizon-lab'
import { TERMS } from '@/app/(es)/fundamentos/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const HorizonSection = () => (
  <LessonSection id='plazo' title='El plazo decide cuánto riesgo cabe'>
    <Prose>
      <p>
        El <Term term={TERMS.HORIZONTE}>horizonte</Term> es el tiempo que falta
        para usar la plata. Con plata que se va a necesitar el próximo año, una
        caída como la de 2008 no da tiempo de recuperarse. Con plata para dentro
        de veinte años las caídas siguen llegando, pero hay años para que pasen.
      </p>
      <p>
        Elija un activo y compare el peor y el mejor resultado de todos los
        periodos de 1, 5, 10 y 20 años seguidos que caben en los datos.
      </p>
    </Prose>
    <HorizonLab />
    <Prose>
      <p>
        En los cuatro activos, al alargar el plazo el peor resultado mejoró y la
        distancia con el mejor se acortó. Eso no vuelve segura una inversión de
        largo plazo: son pocos periodos, se superponen, y el próximo puede salir
        peor. Sí explica por qué la plata de corto plazo y la de largo plazo
        suelen guardarse en lugares distintos.
      </p>
    </Prose>
  </LessonSection>
)
