import Link from 'next/link'

import { TERMS } from '@/app/(es)/velas/constants'
import { contextScene } from '@/app/(es)/velas/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const ContextSection = () => (
  <LessonSection id='contexto' title='El lugar pesa más que la forma'>
    <Prose>
      <p>Dos martillos idénticos pueden terminar muy distinto.</p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='Martillo sobre un soporte, con confirmación'
        scenario={contextScene('confirmado')}
        label='Gráfico de velas: tras una caída aparece un martillo sobre un soporte previo, con volumen alto, y la vela siguiente cierra por encima de su máximo. El precio sube después.'
        height={260}
        caption='El martillo toca un precio donde la caída ya se había frenado antes, sale con más volumen que los días previos y la vela siguiente cierra por encima de su máximo.'
      />
      <CandleFigure
        title='El mismo martillo, en cualquier parte'
        scenario={contextScene('fallido')}
        label='Gráfico de velas: un martillo aparece a media caída, sin soporte cercano y con poco volumen. Dos velas después el precio cierra por debajo de su mínimo y sigue cayendo.'
        height={260}
        caption='El mismo dibujo a media caída, sin un nivel cercano y con poco volumen. Dos velas después el precio cierra por debajo del mínimo del martillo y la idea queda descartada.'
      />
    </div>
    <Prose>
      <p>
        Tres preguntas ayudan a filtrar. ¿Había una tendencia que revertir? ¿El
        patrón coincide con un <Term term={TERMS.SOPORTE}>soporte</Term>, una{' '}
        <Term term={TERMS.RESISTENCIA}>resistencia</Term> o una media móvil? ¿La
        vela siguiente lo confirma? Esperar la{' '}
        <Term term={TERMS.CONFIRMACION}>confirmación</Term> cuesta una parte del
        movimiento y evita muchas entradas falsas.
      </p>
      <p>
        El patrón también dice dónde estaría equivocada la idea. Si el precio
        cierra por debajo del mínimo del martillo, ya no hay razón para seguir
        comprado. Ese nivel es el lugar natural del stop, que se estudia en la
        lección de <Link href='/gestion-de-riesgo'>gestión de riesgo</Link>.
      </p>
    </Prose>
  </LessonSection>
)
