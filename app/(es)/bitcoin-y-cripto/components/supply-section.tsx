import { SupplyExplorer } from '@/app/(es)/bitcoin-y-cripto/components/supply-explorer'
import { SOURCES, TERMS } from '@/app/(es)/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const SupplySection = () => (
  <LessonSection id='oferta' title='Una oferta escrita en el código'>
    <Prose>
      <p>
        La emisión de bitcoin sigue un calendario fijo. Cada{' '}
        <Term term={TERMS.BLOQUE}>bloque</Term> nuevo crea monedas: 50 al
        principio, y la mitad cada 210 000 bloques, que son unos cuatro años. A
        ese recorte se le llama <Term term={TERMS.HALVING}>halving</Term>. Ha
        habido cuatro, en noviembre de 2012, julio de 2016, mayo de 2020 y abril
        de 2024. Hoy cada bloque crea 3,125 BTC.
        <Cite source={SOURCES.CONTROLLED_SUPPLY} />
      </p>
      <p>
        Sumados todos los recortes, el total nunca pasa de 21 millones. Al 7 de
        diciembre de 2026 existían 20 122 228, el 95,8%.
        <Cite source={SOURCES.NETWORK_STATS} /> Lo que falta saldrá cada vez más
        despacio, hasta cerca del año 2140.
      </p>
      <p>
        Una oferta fija no fija el precio. El precio depende de cuánta gente
        quiere comprar y vender, y esa demanda ha cambiado con violencia. El
        calendario garantiza una sola cosa: nadie puede emitir monedas
        adicionales y diluir a quienes ya las tienen.
      </p>
    </Prose>
    <SupplyExplorer />
    <Callout tone='cuidado' title='El halving no es una señal de compra'>
      <p>
        El precio subió en el año calendario siguiente a los halvings de 2012,
        2016 y 2020. De esas tres observaciones salió la idea de un ciclo de
        cuatro años. En 2025, el año siguiente al halving de 2024, bitcoin bajó
        6,3%, y en 2026 acumulaba una caída de 47% al 6 de diciembre.
        <Cite source={SOURCES.COINBASE_CANDLES} />
        <Cite source={SOURCES.BLOCKCHAIN_PRICE} />
      </p>
    </Callout>
  </LessonSection>
)
