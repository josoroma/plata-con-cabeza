import { TimeframeLab } from '@/app/(es)/velas/components/timeframe-lab'
import { TERMS } from '@/app/(es)/velas/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const TimeframeSection = () => (
  <LessonSection id='temporalidad' title='La misma historia a otra escala'>
    <Prose>
      <p>
        Una vela no tiene duración fija. Un gráfico diario dibuja una por
        jornada. Uno de cinco minutos dibuja 78 en una sesión normal de la bolsa
        de Nueva York, que dura seis horas y media. Los precios son los mismos,
        agrupados de otra manera. A esa duración se le llama{' '}
        <Term term={TERMS.TEMPORALIDAD}>temporalidad</Term>.
      </p>
      <p>
        Bitcoin se negocia todos los días a toda hora, así que su vela diaria
        depende de la hora de corte de cada plataforma. Lo usual es la
        medianoche UTC, que en Costa Rica son las 6 de la tarde.
      </p>
    </Prose>
    <TimeframeLab />
    <Prose>
      <p>
        Las temporalidades cortas traen más ruido. En velas de un minuto un
        patrón se forma y se deshace muchas veces por sesión, y cada operación
        paga comisión y diferencial entre compra y venta. En temporalidades
        largas hay menos señales y cada una resume más negociación. Para
        practicar, las velas diarias dan tiempo de pensar antes de que llegue la
        siguiente.
      </p>
    </Prose>
  </LessonSection>
)
