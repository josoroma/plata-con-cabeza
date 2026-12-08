import { KellyLab } from '@/app/(es)/gestion-de-riesgo/components/kelly-lab'
import { SOURCES, TERMS } from '@/app/(es)/gestion-de-riesgo/constants'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const KellySection = () => (
  <LessonSection
    id='kelly'
    title='Kelly marca el techo de lo que se puede arriesgar'
  >
    <Prose>
      <p>
        Entre arriesgar muy poco y arriesgar demasiado hay un tamaño que hace
        crecer la cuenta lo más rápido posible a largo plazo. El{' '}
        <Term term={TERMS.KELLY}>criterio de Kelly</Term> lo calcula para un
        método con ventaja: f = p − (1 − p) ÷ b, donde p es la tasa de aciertos
        y b la relación entre la ganancia promedio y la pérdida promedio. Con
        55% de aciertos y ganancias del mismo tamaño que las pérdidas, Kelly da
        10% de la cuenta por operación.
      </p>
      <p>
        Arriesgar más que Kelly sube el riesgo y además reduce el crecimiento, y
        cerca del doble de Kelly el crecimiento a largo plazo baja a cero.
        Arriesgar menos cambia algo de crecimiento por seguridad. En un ejemplo
        de blackjack con 2% de ventaja, Kelly completo tenía 67% de probabilidad
        de duplicar la cuenta antes de perder la mitad; medio Kelly tenía 89% y
        conservaba 75% del crecimiento.
        <Cite source={SOURCES.MACLEAN_2010} />
      </p>
    </Prose>
    <KellyLab />
    <Prose>
      <p>
        La fórmula supone que p y b se conocen con exactitud. En trading se
        estiman con una muestra de operaciones pasadas, y una diferencia pequeña
        cambia mucho la respuesta: si el método de 55% acertara en realidad 50%,
        Kelly daría cero, y arriesgar 10% por operación haría decrecer la
        cuenta. MacLean, Thorp y Ziemba muestran que un error al estimar el
        rendimiento promedio pesa mucho más que un error al estimar la
        variabilidad, y por esa razón recomiendan arriesgar menos que Kelly.
        <Cite source={SOURCES.MACLEAN_2010} />
      </p>
      <p>
        Las caídas también cuentan. Con una aproximación que Geboers y Depaire
        atribuyen a Thorp, quien arriesga Kelly completo tiene cerca de 50% de
        probabilidad de ver la cuenta caer a la mitad en algún momento, y quien
        arriesga medio Kelly, 12,5%. En sus simulaciones, arriesgar el 10% que
        daba Kelly produjo caídas de más de 50% en 989 de 1 000 trayectorias;
        arriesgar 2%, en 2 de 1 000.
        <Cite source={SOURCES.GEBOERS_DEPAIRE_2023} />
      </p>
      <p>
        Por eso Kelly funciona como techo. En el ejemplo de 55% de aciertos, la
        convención del 1% por operación es la décima parte de Kelly y la quinta
        parte de medio Kelly, y deja margen para que la ventaja real resulte
        menor que la estimada.
      </p>
    </Prose>
  </LessonSection>
)
