import { AllocationImpact } from '@/app/(es)/bitcoin-y-cripto/components/allocation-impact'
import { DcaSimulator } from '@/app/(es)/bitcoin-y-cripto/components/dca-simulator'
import {
  BITWISE_COLUMNS,
  BITWISE_ROWS,
  SOURCES,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const BuyingSection = () => (
  <LessonSection id='comprar' title='Comprar por partes y cuánto tener'>
    <Prose>
      <p>
        Una forma frecuente de entrar es comprar un monto fijo cada mes, sin
        mirar el precio. Reduce el riesgo de poner todo en el peor día. El
        resultado sigue dependiendo de dónde esté el precio cuando usted
        necesite la plata.
      </p>
      <p>
        El simulador supone una compra el primer día de cada mes, sin
        comisiones, y valora todo al precio de la noche del 6 de diciembre de
        2026.
        <Cite source={SOURCES.COINBASE_CANDLES} /> Cambie el mes de inicio y
        compare.
      </p>
    </Prose>
    <DcaSimulator />
    <Prose>
      <p>
        La otra decisión es el tamaño. El precio no lo controla nadie, pero la
        parte del portafolio que queda expuesta a ese precio la define usted.
        Pruebe una caída como las del explorador anterior con distintos pesos.
      </p>
    </Prose>
    <AllocationImpact />
    <Prose>
      <p>
        Bitwise, una gestora que vende fondos de cripto, calculó qué habría
        pasado al agregar un poco de bitcoin a un portafolio de 60% acciones
        globales y 40% bonos entre 2014 y 2025, con rebalanceo trimestral.
        <Cite source={SOURCES.BITWISE_2026} />
      </p>
    </Prose>
    <FigureFrame
      kind='Comparación'
      title='Un portafolio 60/40 con y sin bitcoin, de 2014 a 2025'
      caption='La propia gestora advierte que los portafolios se armaron en retrospectiva y no incluyen comisiones. El periodo empieza en 2014 y termina antes de la caída de 2026.'
    >
      <CompareTable
        caption='Rendimiento anual, volatilidad y caída máxima de un portafolio 60/40 con distintas proporciones de bitcoin'
        rowHeader='Portafolio'
        columns={BITWISE_COLUMNS}
        rows={BITWISE_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        La tabla muestra un periodo favorable elegido por quien vende el
        producto. La postura contraria también existe. Dos funcionarios del
        Banco Central Europeo sostienen que bitcoin no genera flujos de dinero
        ni tiene uso productivo, y que su valor razonable es cero.
        <Cite source={SOURCES.ECB_2024} /> El regulador de valores de Estados
        Unidos, al autorizar los ETF al contado en enero de 2024, aclaró que la
        aprobación no era un respaldo y describió a bitcoin como un activo
        especulativo y volátil.
        <Cite source={SOURCES.SEC_2024} />
      </p>
      <p>
        El ETF más grande perdía 40,39% en 2026 al 3 de diciembre.
        <Cite source={SOURCES.IBIT} /> Comprarlo dentro de un fondo regulado
        cambia quién guarda las llaves. El riesgo de precio queda igual.
      </p>
    </Prose>
  </LessonSection>
)
