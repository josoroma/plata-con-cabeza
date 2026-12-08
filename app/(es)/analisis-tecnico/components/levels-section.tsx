import Link from 'next/link'

import { LevelLab } from '@/app/(es)/analisis-tecnico/components/level-lab'
import { SOURCES, TERMS } from '@/app/(es)/analisis-tecnico/constants'
import {
  breakoutCaption,
  breakoutScene,
} from '@/app/(es)/analisis-tecnico/utils'
import { CandleFigure } from '@/components/charts/candle-figure'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const LevelsSection = () => (
  <LessonSection id='niveles' title='Niveles: donde el precio ya se detuvo'>
    <Prose>
      <p>
        La lección de <Link href='/velas'>velas japonesas</Link> definió el
        soporte y la resistencia: precios donde una caída o una subida ya se
        frenaron antes. En la práctica, un nivel ocupa una franja estrecha
        alrededor de un precio, porque los giros nunca caen exactamente en el
        mismo punto.
      </p>
      <p>
        Lo que separa un nivel útil de una raya cualquiera se puede contar:
        cuántas veces giró el precio en esa zona y cuántas veces la cruzó al
        cierre. Mueva la línea del laboratorio. En 104 hay un caso completo, en
        98 uno a medio formar y en 101 una línea que el precio cruza sin
        detenerse.
      </p>
    </Prose>
    <LevelLab />
    <Prose>
      <p>
        La línea en 104 muestra además un{' '}
        <Term term={TERMS.CAMBIO_DE_PAPEL}>cambio de papel</Term>: frenó tres
        subidas, el precio la superó y, cuando regresó, la línea lo sostuvo. Una
        explicación posible está en las órdenes pendientes. Quien vendió cerca
        de 104 y vio seguir la subida puede querer recomprar si el precio vuelve
        ahí, y quien se quedó afuera espera esa misma oportunidad.
      </p>
      <p>
        Hay evidencia de que las órdenes se amontonan en ciertos precios. Osler
        revisó las órdenes de clientes de un banco grande en el mercado de
        divisas: las de tomar ganancias se concentraban en números redondos y
        las de stop-loss, justo después de ellos. Eso ayudaría a entender por
        qué el precio suele frenarse en esos niveles y acelerarse cuando los
        atraviesa, aunque la autora no afirma haber probado que esa sea la
        causa.
        <Cite source={SOURCES.OSLER_2003} />
      </p>
      <p>
        En otro estudio, Osler comparó los niveles que seis firmas publicaban
        para sus clientes con cotizaciones de divisas minuto a minuto de 1996 a
        1998. Esos niveles marcaron pausas del precio más a menudo que niveles
        elegidos al azar, aunque las firmas casi no coincidían entre sí. El
        estudio midió dónde se detenía el precio. No midió si operar con esos
        niveles dejaba ganancias.
        <Cite source={SOURCES.OSLER_2000} />
      </p>
      <p>
        Una <Term term={TERMS.RUPTURA}>ruptura</Term> es un cierre al otro lado
        del nivel. El <Term term={TERMS.VOLUMEN}>volumen</Term> ayuda a
        juzgarla: una ruptura con mucha más negociación que de costumbre indica
        que hubo compradores dispuestos a pagar ese precio, y una con poca deja
        la duda abierta. Los dos gráficos parten de un rango parecido.
      </p>
    </Prose>
    <div className='grid gap-6 2xl:grid-cols-2'>
      <CandleFigure
        title='Ruptura con volumen: la resistencia pasa a ser soporte'
        scenario={breakoutScene('confirmada')}
        label='Gráfico de velas con panel de volumen: el precio rompe una resistencia con una vela larga y mucho volumen, regresa días después a la misma línea con poco volumen, rebota y sigue subiendo.'
        height={240}
        caption={breakoutCaption('confirmada')}
      />
      <CandleFigure
        title='Ruptura sin volumen: dos velas después, el precio vuelve abajo'
        scenario={breakoutScene('fallida')}
        label='Gráfico de velas con panel de volumen: el precio cierra apenas por encima de una resistencia con poco volumen y dos velas después cierra por debajo con mucho volumen. Luego sigue bajando.'
        height={240}
        caption={breakoutCaption('fallida')}
      />
    </div>
    <Prose>
      <p>
        El volumen tampoco decide solo: hay rupturas con mucho volumen que
        fallan y rupturas tranquilas que siguen. En algunos mercados, además, el
        dato está incompleto. En divisas no hay una bolsa central, así que cada
        plataforma muestra solo la negociación que pasa por ella. En cripto, el
        volumen se reparte entre muchas plataformas de intercambio.
      </p>
    </Prose>
  </LessonSection>
)
