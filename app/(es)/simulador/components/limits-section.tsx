import { LIMIT_COLUMNS, LIMIT_ROWS } from '@/app/(es)/simulador/constants'
import { Callout } from '@/components/lesson/callout'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const LimitsSection = () => (
  <LessonSection id='limites' title='Lo que la plata de mentira no enseña'>
    <Prose>
      <p>
        El simulador cobra comisión, aplica deslizamiento y llena los stops al
        otro lado de un hueco. Hay partes de un mercado real que no puede
        imitar, y varias no tienen que ver con precios.
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Lo que el simulador imita y lo que no'
    >
      <CompareTable
        caption='Diferencias entre el simulador y un mercado real'
        rowHeader='Aspecto'
        columns={LIMIT_COLUMNS}
        rows={LIMIT_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        El miedo es la diferencia que este simulador no tiene cómo imitar. Con
        plata propia, una racha de pérdidas pesa sobre decisiones que aquí salen
        solas: cerrar una ganancia antes de tiempo, saltarse la entrada
        siguiente, correr el stop. Sin nada en juego, seguir la regla cuesta
        menos.
      </p>
      <p>
        La espera tampoco se practica. En un gráfico diario, las 120 velas de
        una sesión son unas 24 semanas de mercado, y aguantar sin operar
        mientras la regla no se cumple también es parte del método.
      </p>
      <p>
        Por eso un saldo de US$12 000 ficticios después de cincuenta operaciones
        dice una sola cosa: que usted siguió un procedimiento con estos datos.
        No dice cuánto ganaría o perdería con plata, ni si la regla sirve fuera
        de estos cinco mercados dibujados.
      </p>
    </Prose>
    <Callout tone='tico' title='Una cuenta en dólares, una vida en colones'>
      <p>
        El simulador lleva todo en dólares y nunca cambia de moneda. Quien gana
        en colones y compra o vende en dólares carga con dos cosas que aquí no
        aparecen: la diferencia entre el tipo de cambio de compra y el de venta
        cada vez que pasa de una moneda a otra, y el movimiento del tipo de
        cambio, que sube o baja el resultado medido en colones aunque el saldo
        en dólares no se mueva.
      </p>
    </Callout>
  </LessonSection>
)
