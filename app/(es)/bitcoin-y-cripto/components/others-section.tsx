import { TokenFailures } from '@/app/(es)/bitcoin-y-cripto/components/token-failures'
import {
  ASSET_COLUMNS,
  ASSET_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bitcoin-y-cripto/constants'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OthersSection = () => (
  <LessonSection id='otras' title='Ether, stablecoins y miles de tokens'>
    <Prose>
      <p>
        Alrededor de Bitcoin creció un mercado de miles de activos que comparten
        la tecnología y poco más. Tres grupos cubren casi todo lo que usted va a
        encontrar en una plataforma.
      </p>
      <p>
        Ethereum es una red que ejecuta programas. Desde el 15 de setiembre de
        2022 ya no usa minería: valida los bloques quien deposita ether como
        garantía, y recibe a cambio un rendimiento.
        <Cite source={SOURCES.ETHEREUM_MERGE} /> El 3 de diciembre de 2026 había
        44,2 millones de ETH en validación, el 35% del total, con un rendimiento
        de 2,5% anual.
        <Cite source={SOURCES.ETHEREUM_STAKING} /> Ese rendimiento se paga en
        ether, así que no compensa una caída del precio.
      </p>
      <p>
        Una <Term term={TERMS.STABLECOIN}>stablecoin</Term> busca valer un
        dólar. El emisor recibe dólares, entrega fichas y guarda reservas. El 7
        de diciembre de 2026 circulaban unos USD 279 000 millones.
        <Cite source={SOURCES.DEFILLAMA_STABLES} /> Sirven para mover dólares
        entre plataformas, y en el mercado entre personas en colones lo que se
        compra suele ser USDT. Su riesgo está en las reservas. USDC perdió la
        paridad en marzo de 2023, cuando USD 3 300 millones de sus reservas
        quedaron en un banco que quebró, y la recuperó en cuatro días.
        <Cite source={SOURCES.USDC_WIKI} /> TerraUSD, que no tenía reservas en
        dólares, se desplomó en mayo de 2022.
        <Cite source={SOURCES.TERRA} />
      </p>
    </Prose>
    <FigureFrame kind='Comparación' title='Cuatro cosas que se llaman cripto'>
      <CompareTable
        caption='Bitcoin, ether, stablecoins y tokens nuevos comparados por emisor, oferta, uso y riesgo'
        rowHeader='Criterio'
        columns={ASSET_COLUMNS}
        rows={ASSET_ROWS}
      />
    </FigureFrame>
    <Prose>
      <p>
        Crear un token toma minutos y casi no cuesta. CoinGecko contó los que
        aparecieron en su plataforma entre julio de 2021 y diciembre de 2025: el
        53,2% ya no se negocia, y el 86% de esos fracasos ocurrió en 2025.
        <Cite source={SOURCES.COINGECKO_FAILED} />
      </p>
    </Prose>
    <TokenFailures />
  </LessonSection>
)
