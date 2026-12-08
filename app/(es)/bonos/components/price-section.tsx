import { PriceLab } from '@/app/(es)/bonos/components/price-lab'
import { TERMS } from '@/app/(es)/bonos/constants'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => (
  <LessonSection id='precio' title='Cuando la tasa sube, el precio baja'>
    <Prose>
      <p>
        Suponga que usted compró a 100 un bono nuevo con cupón de 4% y que, poco
        después, los bonos parecidos empiezan a pagar 5%. Nadie le va a dar 100
        por el suyo si con esa plata puede comprar uno que paga más. Para
        venderlo, tiene que bajar el precio hasta que al comprador le dé lo
        mismo: los cupones de 4% más la ganancia de pagar menos de 100 por algo
        que al final devuelve 100.
      </p>
      <p>
        Esa tasa, la que gana quien compra hoy y conserva el bono hasta el
        final, es el{' '}
        <Term term={TERMS.RENDIMIENTO_AL_VENCIMIENTO}>
          rendimiento al vencimiento
        </Term>
        . Precio y rendimiento se mueven siempre en sentidos opuestos: si las
        tasas del mercado suben, los bonos que ya existen valen menos, y si
        bajan, valen más. Cuando el cupón y la tasa del mercado coinciden, el
        bono vale 100: está a la par.
      </p>
    </Prose>
    <PriceLab />
    <Prose>
      <p>
        Mueva también los años al vencimiento. Con el mismo salto de tasa, un
        bono al que le queda un año casi no cambia de precio, y uno al que le
        quedan 30 cambia mucho: le faltan más cupones atados a una tasa que ya
        no es la del mercado.
      </p>
    </Prose>
  </LessonSection>
)
