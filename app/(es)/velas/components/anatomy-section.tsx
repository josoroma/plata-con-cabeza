import { CandleBuilder } from '@/app/(es)/velas/components/candle-builder'
import { TERMS } from '@/app/(es)/velas/constants'
import { Callout } from '@/components/lesson/callout'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AnatomySection = () => (
  <LessonSection id='anatomia' title='Cuatro precios en un dibujo'>
    <Prose>
      <p>
        Una <Term term={TERMS.VELA}>vela</Term> resume lo que hizo el precio
        durante un periodo: un minuto, un día, una semana. Guarda cuatro datos.
        La apertura es el primer precio negociado del periodo y el cierre es el
        último. El máximo y el mínimo son los extremos que tocó en el camino.
      </p>
      <p>
        El <Term term={TERMS.CUERPO}>cuerpo</Term>, la parte gruesa, va de la
        apertura al cierre. Si el cierre quedó por encima de la apertura, la
        vela se pinta de verde. Si quedó por debajo, de rojo. Las líneas
        delgadas que salen del cuerpo se llaman{' '}
        <Term term={TERMS.MECHA}>mechas</Term> o sombras, y llegan hasta el
        máximo y el mínimo.
      </p>
      <p>
        Con eso alcanza para leer quién tuvo el control. Un cuerpo largo dice
        que el precio avanzó en una dirección y se quedó ahí. Una mecha larga
        dice que el precio llegó hasta ese extremo y lo devolvieron antes del
        cierre.
      </p>
      <p>Mueva los controles y vea cómo cambia la lectura.</p>
    </Prose>
    <CandleBuilder />
    <Callout tone='tico' title='Revise la leyenda'>
      <p>
        Verde para subida y rojo para caída es la convención de casi todas las
        plataformas que se usan desde Costa Rica, pero no es universal. Varios
        mercados asiáticos pintan las subidas de rojo, y muchas aplicaciones
        dejan cambiar los colores. Antes de leer un gráfico ajeno, confirme cuál
        color es cuál.
      </p>
    </Callout>
  </LessonSection>
)
