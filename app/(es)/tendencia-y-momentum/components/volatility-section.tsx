import { VolatilityLab } from '@/app/(es)/tendencia-y-momentum/components/volatility-lab'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import { volatilityFacts } from '@/app/(es)/tendencia-y-momentum/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const VolatilitySection = () => {
  const facts = volatilityFacts()

  return (
    <LessonSection
      id='volatilidad'
      title='Ajustar por volatilidad suaviza el camino más de lo que suma'
    >
      <Prose>
        <p>
          Las estrategias de tendencia de los estudios no compran la misma
          cantidad de cada mercado. Moskowitz, Ooi y Pedersen ajustaron cada
          posición para que tuviera una{' '}
          <Term term={TERMS.VOLATILIDAD}>volatilidad</Term> esperada de 40%
          anual, lo que dejaba la cartera completa en cerca de 12%.
          <Cite source={SOURCES.MOSKOWITZ_2012_PDF} /> En el estudio de un
          siglo, Hurst, Ooi y Pedersen apuntaron a una volatilidad de 10% anual
          para la cartera completa y la rebalancearon cada mes.
          <Cite source={SOURCES.HURST_2017_PDF} />
        </p>
        <p>
          La regla se llama{' '}
          <Term term={TERMS.VOLATILIDAD_OBJETIVO}>volatilidad objetivo</Term>:
          el tamaño de la posición es la meta dividida entre la volatilidad
          medida en las sesiones recientes. Con una meta de 15% anual y un
          mercado que se mueve a un ritmo de 30%, la posición es 15 ÷ 30 = 0,5,
          la mitad de la cuenta. Si el ritmo baja a 10%, la regla pediría una
          posición de 1,5 veces la cuenta, y eso solo se logra con{' '}
          <Term term={TERMS.APALANCAMIENTO}>apalancamiento</Term>. El
          laboratorio no usa plata prestada, así que se queda en 100%.
        </p>
      </Prose>
      <VolatilityLab />
      <Prose>
        <p>
          Con los valores iniciales, el tamaño por volatilidad dejó la caída
          máxima en {facts.shortDrawdown}, contra {facts.fixedDrawdown} con toda
          la cuenta invertida. Si la ventana se alarga a {facts.longWindow}{' '}
          sesiones, con la misma meta de {facts.target}, la medida tarda en
          notar la turbulencia y la caída llega a {facts.longDrawdown}. El
          ajuste siempre mira hacia atrás: un salto en un solo día agarra la
          posición completa, porque la regla todavía no lo ha medido.
        </p>
        <p>
          Moreira y Muir probaron la idea en el mercado de acciones de Estados
          Unidos, de 1926 a 2015: bajaban la exposición cuando la varianza (el
          cuadrado de la volatilidad) del mes anterior era alta. Encontraron un
          rendimiento adicional, ajustado por riesgo, de 4,86% al año frente a
          la cartera sin ajustar, y una razón de Sharpe 25% mayor. Para
          lograrlo, la versión sin límites invertía 1,6 veces la cuenta o más en
          uno de cada cuatro meses, 2,6 veces o más en uno de cada diez y 6,4
          veces o más en uno de cada cien. Con la volatilidad en lugar de la
          varianza, ese extremo bajaba a cerca de 3 veces, y con un tope de 1 o
          1,5 veces la razón de Sharpe quedaba parecida.
          <Cite source={SOURCES.MOREIRA_MUIR_2016} />
        </p>
        <p>
          Cederburg, O’Doherty, Wang y Yan revisaron 103 estrategias de
          acciones. En comparaciones directas, las versiones ajustadas por
          volatilidad no les ganaron de forma sistemática a las originales, y
          las que se podían aplicar en tiempo real tuvieron, en general, razones
          de Sharpe más bajas.
          <Cite source={SOURCES.CEDERBURG_2020} /> La parte más firme de esta
          evidencia es la baja del riesgo; la ganancia extra no se repitió en
          todas las pruebas.
        </p>
        <p>
          Con el momentum de acciones el efecto fue más marcado. Barroso y
          Santa-Clara encontraron que su riesgo cambiaba mucho y se podía
          anticipar, y que ajustar la exposición según la volatilidad reciente
          casi eliminó sus desplomes y casi duplicó su razón de Sharpe.
          <Cite source={SOURCES.BARROSO_2015} /> Daniel y Moskowitz llegaron a
          algo parecido con una versión que ajusta la exposición según el
          rendimiento y la varianza esperados: más o menos duplicó la razón de
          Sharpe del momentum sin ajustar y, aplicada en varios mercados y
          clases de activos, llegó a 1,18.
          <Cite source={SOURCES.DANIEL_MOSKOWITZ_2014} />
        </p>
      </Prose>
    </LessonSection>
  )
}
