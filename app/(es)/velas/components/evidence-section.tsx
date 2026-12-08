import { SOURCES } from '@/app/(es)/velas/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EvidenceSection = () => (
  <LessonSection id='evidencia' title='Cuánto vale una señal'>
    <Prose>
      <p>
        Las velas describen bien lo que ya pasó. Que sirvan para anticipar lo
        que sigue es otra pregunta, y los estudios que la han puesto a prueba
        dan respuestas modestas.
      </p>
      <p>
        Marshall, Young y Rose probaron en 2006 las estrategias clásicas con
        velas en las acciones del Dow Jones entre 1992 y 2002 y concluyeron que
        no agregaban valor.
        <Cite source={SOURCES.MARSHALL_2006} /> Duvinage, Mazza y Petitjean
        repitieron el ejercicio en 2013 con velas de cinco minutos sobre las
        mismas 30 acciones. Después de descontar costos de transacción, ninguna
        regla superó a comprar y mantener.
        <Cite source={SOURCES.DUVINAGE_2013} />
      </p>
      <p>
        También hay resultados a favor. Caginalp y Laurent encontraron en 1998
        que ocho patrones de giro de tres velas tenían poder predictivo en
        acciones del S&amp;P 500.
        <Cite source={SOURCES.CAGINALP_1998} /> Su muestra cubre solo de 1992 a
        1996, años de mercado alcista, y no descuenta comisiones.
      </p>
    </Prose>
    <Callout title='Una lectura razonable'>
      <p>
        Un patrón aislado aporta poco. Rinde más como una pieza de un plan que
        también define la tendencia, el nivel de entrada, el tamaño de la
        posición y la salida. Las lecciones 8, 9 y 10 cubren esas piezas.
      </p>
    </Callout>
  </LessonSection>
)
