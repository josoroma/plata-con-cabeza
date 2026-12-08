import { FxLab } from '@/app/(es)/costa-rica/components/fx-lab'
import { SOURCES, TERMS } from '@/app/(es)/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurrencySection = () => (
  <LessonSection id='moneda' title='El tipo de cambio entra en el resultado'>
    <Prose>
      <p>
        Casi todo lo que se compra afuera está en dólares o en otra moneda
        extranjera. Si sus gastos son en colones, el resultado depende de lo que
        gane la inversión y de lo que haga el{' '}
        <Term term={TERMS.TIPO_DE_CAMBIO}>tipo de cambio</Term> entre la compra
        y la venta.
      </p>
      <p>
        El promedio ponderado de <Term term={TERMS.MONEX}>Monex</Term> llegó a
        ₡696,76 el 21 de junio de 2022, su máximo, y bajó a ₡442,47 el 3 de
        diciembre de 2026, el nivel más bajo desde que empezó la serie, el 6 de
        diciembre de 2007.
        <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} />
        <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> Del 21 de junio
        de 2022 al 2 de diciembre de 2026, el dólar perdió ₡253,88, un 36,4%.
        <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} /> El movimiento también
        ha ido al revés: en 2018, el colón se depreció casi 7%.
        <Cite source={SOURCES.DELFINO_TIPO_DE_CAMBIO_2018} />
      </p>
      <p>
        La Nación atribuye la caída del dólar a la abundancia de divisas que
        traen las empresas de zona franca, las exportaciones y la inversión
        extranjera directa. El régimen es de flotación administrada: el precio
        sale de Monex, y el Banco Central puede intervenir para frenar
        movimientos bruscos sin comprometerse con un nivel. El 19 de febrero de
        2026 volvió a comprar dólares para estabilizar el mercado, por primera
        vez desde 2015.
        <Cite source={SOURCES.NACION_DOLAR_2026_02} /> En noviembre de 2026
        compró $405,9 millones con ese fin, un récord mensual.
        <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} />
      </p>
      <p>
        Cambiar también cuesta. El sábado 5 de diciembre de 2026, los bancos
        compraban el dólar a ₡435,50 o menos y lo vendían a ₡448 en el BCR y el
        Banco Nacional, a ₡449 en el Banco Popular y entre ₡448 y ₡452 en los
        privados.
        <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> En un banco
        estatal, quien compraba un dólar y lo vendía de inmediato perdía al
        menos ₡12,50.
      </p>
      <p>
        Escoja la fecha en que se compraron los dólares, el tipo de cambio al
        venderlos y lo que ganó la inversión en dólares.
      </p>
    </Prose>
    <FxLab />
    <Callout tone='dato' title='El premio por ahorrar en colones'>
      <p>
        El Banco Central calcula cuánto más rinde ahorrar en colones que en
        dólares una vez descontada la variación esperada del tipo de cambio. Ese
        premio fue de −3,23 puntos porcentuales en marzo de 2025 y de −1,78 en
        diciembre de 2025, y en setiembre de 2026 estaba en +0,02 para plazos de
        360 a 539 días.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> Un premio cercano a cero
        quiere decir que la diferencia de tasas entre colones y dólares
        compensaba casi exactamente la variación que se esperaba en el tipo de
        cambio.
      </p>
    </Callout>
  </LessonSection>
)
