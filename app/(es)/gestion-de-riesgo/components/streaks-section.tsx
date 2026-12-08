import { StreakSimulator } from '@/app/(es)/gestion-de-riesgo/components/streak-simulator'
import {
  STREAK_TABLE_COLUMNS,
  TERMS,
} from '@/app/(es)/gestion-de-riesgo/constants'
import { streakLossRows } from '@/app/(es)/gestion-de-riesgo/utils'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const StreaksSection = () => (
  <LessonSection
    id='rachas'
    title='Las malas rachas llegan aunque el método sea bueno'
  >
    <Prose>
      <p>
        Un método que acierta 40% de las veces y gana el doble de lo que pierde
        tiene ventaja: deja en promedio +0,2R por operación. También falla seis
        de cada diez veces, y los fallos no llegan repartidos de forma pareja.
        Si cada resultado es independiente del anterior, en 200 operaciones la
        probabilidad de que aparezca al menos una racha de ocho pérdidas
        seguidas es de 75%.
      </p>
      <p>
        Lo que una racha le hace a la cuenta depende del riesgo por operación.
        Cada pérdida resta un porcentaje de lo que queda, y el daño crece rápido
        con el tamaño.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Lo que se llevan las rachas de pérdidas'
      caption='Cada pérdida resta el porcentaje indicado de lo que queda en la cuenta. Por eso veinte pérdidas de 5% se llevan 64,2% y no 100%.'
    >
      <CompareTable
        caption='Parte de la cuenta que se pierde con diez y con veinte pérdidas seguidas según el riesgo por operación, y ganancia necesaria para recuperarse de las veinte'
        rowHeader='Riesgo'
        columns={STREAK_TABLE_COLUMNS}
        rows={streakLossRows()}
      />
    </FigureFrame>
    <Prose>
      <p>
        El <Term term={TERMS.RIESGO_DE_RUINA}>riesgo de ruina</Term> es la
        probabilidad de perder tanto que ya no se pueda seguir operando.
        Calcularlo con una fórmula exige supuestos sobre cómo se reparten los
        resultados, así que el simulador lo estima por conteo: repite el mismo
        método 300 veces con resultados al azar y cuenta en cuántas de esas
        trayectorias la caída máxima llegó a la que usted defina como ruina.
      </p>
    </Prose>
    <StreakSimulator />
    <Prose>
      <p>
        En la vista «1% contra 5%», los mismos aciertos y fallos, en el mismo
        orden, se aplican a dos tamaños. Con los valores iniciales el método
        tiene ventaja, y la cuenta de 5% termina más arriba después de una caída
        mucho más honda. Con la tasa de aciertos en 35%, la ventaja es tan
        pequeña que la cuenta de 5% puede caer más de la mitad y terminar por
        debajo de la de 1%.
      </p>
    </Prose>
    <Callout tone='cuidado' title='Subir el tamaño para recuperar lo perdido'>
      <p>
        Después de una racha, tienta arriesgar más para recuperar rápido. Con la
        cuenta en −30% hace falta ganar 42,9% para volver, y la próxima racha es
        igual de probable con cualquier tamaño, pero pega más fuerte con uno
        grande: diez pérdidas seguidas se llevan 9,6% de la cuenta con 1% por
        operación y 18,3% con 2%. Con un porcentaje fijo pasa lo contrario: 1%
        de una cuenta más chica es menos plata, así que el monto arriesgado baja
        solo mientras dura la racha.
      </p>
    </Callout>
  </LessonSection>
)
