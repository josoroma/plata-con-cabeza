import { DetailExplorer } from '@/app/(es)/bitcoin-y-cripto/components/detail-explorer'
import { PriceHistory } from '@/app/(es)/bitcoin-y-cripto/components/price-history'
import {
  DRAWDOWN_DETAILS,
  DRAWDOWN_OPTIONS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const PriceSection = () => (
  <LessonSection
    id='precio'
    title='Un precio que cae a la mitad con frecuencia'
  >
    <Prose>
      <p>
        Bitcoin tocó su precio más alto, cerca de USD 126 300, durante el 6 de
        octubre de 2025, y ese día cerró en USD 124 720. El 6 de diciembre de
        2026 cerró en USD 46 391, un 47% por debajo del cierre de 2025.
        <Cite source={SOURCES.COINBASE_CANDLES} /> Es la quinta caída de más de
        65% desde 2013.
      </p>
      <p>
        Los números de esta sección son cálculos propios sobre cierres diarios
        públicos. Antes de julio de 2015 usan promedios diarios, que son menos
        precisos.
        <Cite source={SOURCES.BLOCKCHAIN_PRICE} /> La comparación es con el
        Nasdaq-100, el índice de acciones más volátil de los que cubre este
        curso.
        <Cite source={SOURCES.NASDAQ100_PRICE} />
        <Cite source={SOURCES.NASDAQ_HISTORY} /> La{' '}
        <Term term={TERMS.VOLATILIDAD}>volatilidad</Term> y la correlación se
        calcularon con rendimientos diarios.
      </p>
    </Prose>
    <PriceHistory />
    <Prose>
      <p>
        Un rendimiento anual esconde lo que pasó dentro del año. Las caídas se
        entienden mejor una por una: cuánto bajó el precio, en cuánto tiempo y
        cuánto tardó en volver.
      </p>
    </Prose>
    <DetailExplorer
      kind='Explorador'
      title='Siete caídas de bitcoin'
      label='Episodio'
      options={DRAWDOWN_OPTIONS}
      initial='d2022'
      details={DRAWDOWN_DETAILS}
    />
    <Callout tone='cuidado' title='La mayoría llega tarde'>
      <p>
        Un estudio del Banco de Pagos Internacionales siguió el uso de
        aplicaciones de compra de cripto en 95 países entre 2015 y 2022. Los
        usuarios nuevos llegaban después de que el precio subía, y entre 73% y
        81% probablemente perdió dinero en su compra inicial.
        <Cite source={SOURCES.BIS_1049} />
      </p>
    </Callout>
  </LessonSection>
)
