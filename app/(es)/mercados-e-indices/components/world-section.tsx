import { CompositionExplorer } from '@/app/(es)/mercados-e-indices/components/composition-explorer'
import { IndexDrill } from '@/app/(es)/mercados-e-indices/components/index-drill'
import { SOURCES, TERMS } from '@/app/(es)/mercados-e-indices/constants'
import { worldFacts } from '@/app/(es)/mercados-e-indices/utils'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const WorldSection = () => {
  const facts = worldFacts()

  return (
    <LessonSection
      id='mundo'
      title='Un índice del mundo tiene dos tercios en Estados Unidos'
    >
      <Prose>
        <p>
          MSCI y FTSE Russell calculan índices que abarcan las bolsas de decenas
          de países. El MSCI ACWI (All Country World Index) toma empresas
          grandes y medianas de 23 mercados desarrollados y 24 emergentes, y
          MSCI indica en su ficha que cubre cerca de {facts.acwiCoverage} de las
          acciones del mundo en las que se puede invertir. El FTSE Global All
          Cap agrega empresas pequeñas. Al {facts.asOf}, el primero tenía{' '}
          {facts.acwiStocks} acciones y el segundo, {facts.ftseGlobalStocks} en{' '}
          {facts.ftseGlobalMarkets} mercados.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.FTSE_GLOBAL_ALL_CAP} />
        </p>
        <p>
          Los dos pesan por capitalización y llegan a un reparto parecido.
          Estados Unidos ocupaba {facts.usInAcwi} del ACWI y{' '}
          {facts.usInFtseGlobal} del FTSE Global All Cap; el segundo país,
          Japón, no llegaba a 6% en ninguno. Las diez mayores líneas del ACWI
          pesaban {facts.acwiTopTen}, y nueve eran de empresas estadounidenses.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.FTSE_GLOBAL_ALL_CAP} />
        </p>
        <p>
          Cada proveedor decide con sus propias reglas qué países son{' '}
          <Term term={TERMS.DESARROLLADO}>mercados desarrollados</Term> y cuáles{' '}
          <Term term={TERMS.EMERGENTE}>emergentes</Term>, y de esa división
          salen los índices parciales. El MSCI World tiene solo los 23
          desarrollados; el EAFE es ese mismo grupo sin Estados Unidos ni
          Canadá, y el MSCI Emerging Markets (MSCI Emergentes, para abreviar)
          reúne los 24 emergentes. Por valor de mercado, el World era{' '}
          {facts.developedShare} del ACWI y los emergentes,{' '}
          {facts.emergingShare}, según un cálculo con las fichas del{' '}
          {facts.asOf}.
          <Cite source={SOURCES.MSCI_ACWI} />
          <Cite source={SOURCES.MSCI_WORLD} />
          <Cite source={SOURCES.MSCI_EM} />
        </p>
        <p>
          En el explorador están nueve índices, con los pesos de sus fichas o de
          los fondos que los copian, cada uno con su fecha. Compare el MSCI
          World con el FTSE Developed, y el MSCI Emergentes con el FTSE
          Emerging.
        </p>
      </Prose>
      <CompositionExplorer />
      <Prose>
        <p>
          MSCI y FTSE no siempre ponen a un país en el mismo grupo, y el caso de
          más peso es Corea del Sur. MSCI la cuenta como emergente: al{' '}
          {facts.asOf} pesaba {facts.koreaInMsciEmerging} de su índice de
          emergentes. FTSE, en cambio, la clasifica como desarrollada: pesaba{' '}
          {facts.koreaInFtseDeveloped} del FTSE Developed y no aparecía en el
          FTSE Emerging.
          <Cite source={SOURCES.MSCI_EM} />
          <Cite source={SOURCES.FTSE_DEVELOPED} />
          <Cite source={SOURCES.FTSE_EMERGING} /> Polonia y Grecia también
          estaban entre los desarrollados de FTSE y entre los emergentes de
          MSCI.
          <Cite source={SOURCES.FTSE_DEVELOPED} />
          <Cite source={SOURCES.MSCI_ACWI} /> FTSE pasó a Grecia al grupo de
          desarrollados el {facts.greeceFtseMove}.
          <Cite source={SOURCES.FTSE_CLASIFICACION} />
        </p>
        <p>
          La diferencia pesa cuando se combinan fondos de proveedores distintos.
          Un fondo de desarrollados que sigue a MSCI, junto con uno de
          emergentes que sigue a FTSE, deja a Corea del Sur fuera de los dos. La
          combinación contraria la trae dos veces.
        </p>
        <p>
          El grupo de emergentes, además, estaba muy concentrado. Al{' '}
          {facts.asOf}, Taiwán era el mayor mercado del MSCI Emergentes con{' '}
          {facts.taiwan}, por delante de China con {facts.china}, y los cuatro
          primeros países sumaban {facts.topFour}. Una sola empresa, el
          fabricante de chips TSMC, pesaba {facts.tsmc}. Brasil, el mayor
          mercado de América Latina en el índice, pesaba {facts.brazil}.
          <Cite source={SOURCES.MSCI_EM} />
        </p>
        <p>
          Ocho rondas sobre lo que entra y lo que queda fuera de cada índice. Al
          terminar, la serie vuelve a empezar.
        </p>
      </Prose>
      <IndexDrill />
    </LessonSection>
  )
}
