import { AverageLab } from '@/app/(es)/analisis-tecnico/components/average-lab'
import { TERMS } from '@/app/(es)/analisis-tecnico/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AveragesSection = () => (
  <LessonSection id='medias' title='Las medias móviles suavizan y llegan tarde'>
    <Prose>
      <p>
        Una <Term term={TERMS.MEDIA_MOVIL}>media móvil</Term> simple de 20
        sesiones promedia los últimos 20 cierres y repite la cuenta cada día.
        Así suaviza el ruido de una sesión a otra, y lo paga con retraso: si el
        precio da la vuelta, la media tarda en seguirlo, porque los cierres
        viejos pesan hasta que salen del promedio. Cuanto más larga, más suave y
        más lenta. Una media de 50 sesiones en velas diarias reacciona con
        semanas de atraso.
      </p>
      <p>
        La <Term term={TERMS.MEDIA_EXPONENCIAL}>media exponencial</Term> reparte
        el peso de otra forma. En una de 10 sesiones, el último cierre pesa
        cerca de 18% y cada cierre anterior pesa un poco menos que el siguiente.
        En la simple de 10, cada cierre pesa 10%. Por eso la exponencial
        reacciona antes, y también se deja engañar antes.
      </p>
      <p>
        Con dos medias se arma una regla: comprar cuando la rápida cruza hacia
        arriba a la lenta y vender cuando la cruza hacia abajo. Ese{' '}
        <Term term={TERMS.CRUCE_DE_MEDIAS}>cruce de medias</Term> entra cuando
        la subida ya empezó y sale cuando la caída ya empezó. En una tendencia
        larga, el tramo del medio puede compensar esa demora. En un rango, cada
        vaivén produce una compra cerca del techo y una venta cerca del piso:
        son <Term term={TERMS.SENAL_FALSA}>señales falsas</Term>, y cada una
        paga el costo de entrar y el de salir.
      </p>
      <p>
        La comparación justa es contra{' '}
        <Term term={TERMS.COMPRAR_Y_MANTENER}>comprar y mantener</Term> la misma
        serie, con el mismo costo.
      </p>
    </Prose>
    <AverageLab />
    <Prose>
      <p>
        Con los valores iniciales, la misma regla terminó muy por encima de
        comprar y mantener en la serie con tendencia y muy por debajo en la
        lateral. Las dos series se construyeron así a propósito. Con precios
        reales nadie sabe de antemano en cuál de las dos situaciones está: la
        regla se aplica igual, y el resultado depende del mercado que vino
        después.
      </p>
      <p>
        Desde Costa Rica, cada compra y cada venta pagan la comisión del puesto
        de bolsa o del bróker y el diferencial entre el precio de compra y el de
        venta. Si la plata sale de una cuenta en colones, la conversión a
        dólares suma su propio diferencial. Suba el costo del laboratorio a 0,5%
        y vea cuánto pierde la regla en la serie lateral, donde cruza más veces.
      </p>
    </Prose>
  </LessonSection>
)
