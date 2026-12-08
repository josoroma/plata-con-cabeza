import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { VerdictDrill } from '@/app/(es)/bitcoin-y-cripto/components/verdict-drill'
import {
  FAILURE_DETAILS,
  FAILURE_OPTIONS,
  SCAM_ROUNDS,
  SOURCES,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const RisksSection = () => (
  <LessonSection id='riesgos' title='Cómo se pierde la plata'>
    <Prose>
      <p>
        En cripto se pierde plata por tres vías: el precio cae, el intermediario
        falla o alguien lo engaña. La primera ya quedó vista. Las otras dos
        tienen suficiente historia para aprender sin pagar la lección.
      </p>
      <p>
        El explorador reúne siete casos. Los datos vienen de los expedientes y
        de los recuentos públicos de cada uno.
        <Cite source={SOURCES.MTGOX} />
        <Cite source={SOURCES.BITCONNECT} />
        <Cite source={SOURCES.QUADRIGA} />
        <Cite source={SOURCES.TERRA} />
        <Cite source={SOURCES.CELSIUS} />
        <Cite source={SOURCES.FTX} />
        <Cite source={SOURCES.FTX_APPEAL} />
        <Cite source={SOURCES.BINANCE_HACK} />
      </p>
    </Prose>
    <DetailExplorer
      kind='Explorador'
      title='Siete maneras en que falló un intermediario'
      label='Caso'
      options={FAILURE_OPTIONS}
      initial='ftx'
      details={FAILURE_DETAILS}
    />
    <Prose>
      <p>
        El engaño directo mueve todavía más casos. En 2025 el FBI recibió 181
        565 denuncias que mencionaban criptomonedas, con pérdidas por USD 11 366
        millones. El fraude de inversión explicó USD 7 228 millones, y las
        personas de 60 años o más reportaron las mayores pérdidas de cualquier
        grupo de edad.
        <Cite source={SOURCES.FBI_IC3_2025} /> Son cifras de Estados Unidos.
        Esta lección no encontró estadísticas equivalentes para Costa Rica.
      </p>
    </Prose>
    <VerdictDrill
      kind='Práctica'
      title='¿Señal de alerta o práctica normal?'
      rounds={SCAM_ROUNDS}
      yesLabel='Señal de alerta'
      noLabel='Práctica normal'
    />
    <Callout tone='cuidado' title='Cuatro frenos'>
      <ul>
        <li>Nadie puede garantizar un rendimiento.</li>
        <li>Nadie necesita su frase semilla, por ningún motivo.</li>
        <li>
          Si piden un pago para liberar un retiro, la plata ya está perdida y el
          pago será una pérdida más.
        </li>
        <li>La prisa la pone quien quiere que usted no revise.</li>
      </ul>
    </Callout>
  </LessonSection>
)
