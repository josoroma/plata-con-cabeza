import Link from 'next/link'

import { TurnoverLab } from '@/app/(es)/backtesting/components/turnover-lab'
import { COST_COLUMNS, SOURCES, TERMS } from '@/app/(es)/backtesting/constants'
import { costsView } from '@/app/(es)/backtesting/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostsSection = () => {
  const { facts, rows } = costsView()

  return (
    <LessonSection
      id='costos'
      title='Cada vuelta paga peaje, y la rotación lo multiplica'
    >
      <Prose>
        <p>
          Varios probadores arrancan con los costos en cero: la biblioteca
          backtesting.py trae la comisión y el diferencial en cero por defecto,
          <Cite source={SOURCES.BACKTESTING_PY} /> el probador de TradingView no
          aplica comisión si el usuario no la configura,
          <Cite source={SOURCES.TV_STRATEGIES} /> y el modo en pips de
          MetaTrader 5 deja por fuera las comisiones y los swaps, el cobro por
          mantener una posición abierta de un día para otro.
          <Cite source={SOURCES.MT5_TESTER} />
        </p>
        <p>
          Además de la comisión, cada orden paga el{' '}
          <Term term={TERMS.DIFERENCIAL}>diferencial de compra y venta</Term>{' '}
          (spread) y el <Term term={TERMS.DESLIZAMIENTO}>deslizamiento</Term>{' '}
          (slippage), la distancia entre el precio que supuso la prueba y el que
          de verdad se obtuvo. Una orden grande también mueve el precio en su
          contra; con una cuenta pequeña y un fondo que se negocia mucho, ese
          impacto casi no se nota.
        </p>
        <p>
          Esos costos se pagan en cada vuelta, así que la{' '}
          <Term term={TERMS.ROTACION}>rotación de cartera</Term> (turnover)
          decide cuánto queda de la ventaja. Novy-Marx y Velikov estudiaron 23
          anomalías del mercado de acciones, patrones de rendimiento que la
          investigación académica había encontrado. En las estrategias típicas,
          una vuelta completa costaba en promedio más de 0,5%. Rebalancear una
          vez al año solía costar menos de 0,1% al mes. Una rotación media, de
          14% a 35% al mes en cada lado de la cartera (lo comprado y lo vendido
          en corto), costaba de 0,2% a 0,57% al mes, muchas veces más de la
          mitad de la ganancia bruta. Por encima de 90% de rotación al mes, en
          estrategias armadas sin pensar en los costos, el costo pasaba siempre
          de 1% al mes. Solo dos estrategias con una rotación mensual de más de
          50% siguieron dando ganancias significativas después de costos.
          <Cite source={SOURCES.NMV_2014} />
        </p>
        <p>
          Una rotación de 50% al mes equivale a cambiar la cartera completa unas{' '}
          {facts.halfMonthlyTrips} veces al año. Entre las soluciones simples,
          la más eficaz que encontraron los autores fue pedir una señal más
          fuerte para abrir una posición que para mantenerla, de modo que la
          cartera rote menos.
          <Cite source={SOURCES.NMV_2014} /> En reglas técnicas, Bajgrowicz y
          Scaillet encontraron que costos de transacción bajos bastaban para
          borrar el desempeño de las reglas que estudiaron sobre el Dow Jones,
          aun dentro de la muestra.
          <Cite source={SOURCES.BAJGROWICZ_2012} />
        </p>
        <p>
          El laboratorio hace la cuenta simple. Cada vuelta compra y vende toda
          la cuenta, así que paga dos comisiones y dos veces el costo por orden
          del diferencial y el deslizamiento. La ventaja bruta es un supuesto:
          pruebe con la que crea que tiene su regla, y compare con la ventaja
          que queda después de pagar.
        </p>
      </Prose>
      <TurnoverLab />
      <Prose>
        <p>
          Desde Costa Rica hay costos que un backtest en dólares no ve. El{' '}
          {facts.bankDate}, el Banco Nacional y el Banco de Costa Rica vendían
          el dólar a unos {facts.bankSell} y lo compraban a unos {facts.bankBuy}
          , según los tipos de cambio que publicó El Observador.
          <Cite source={SOURCES.OBSERVADOR_FX} /> Pasar colones a dólares y
          devolverlos costaba cerca de {facts.fxRoundTrip}. En Interactive
          Brokers, al {facts.ibkrDate}, la comisión mínima del plan de precio
          fijo era de {facts.minimum} por orden, {facts.minimumShare} de una
          orden de {facts.smallOrder}.
          <Cite source={SOURCES.IBKR_COMMISSIONS} /> En cambio, el diferencial
          mediano de IVV, un fondo grande que sigue al S&P 500, era de{' '}
          {facts.ivv} al {facts.spreadDate}.
          <Cite source={SOURCES.ISHARES_IVV} /> Con esas cifras, ir de colones a
          dólares y volver costaba unas {facts.fxTimes} veces lo que costaba
          comprar y vender IVV por su diferencial. La lección de{' '}
          <Link href='/costa-rica#moneda'>Costa Rica</Link> explica cómo entra
          el tipo de cambio en el resultado, y la de{' '}
          <Link href='/etfs#costos'>fondos cotizados</Link>, los costos de un
          fondo.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Lo que cuesta operar desde Costa Rica, en cifras de diciembre de 2026'
        caption={
          <>
            Tipo de cambio según El Observador, una nota de prensa, porque la
            tabla del Banco Central no abrió;
            <Cite source={SOURCES.OBSERVADOR_FX} /> comisiones de Interactive
            Brokers,
            <Cite source={SOURCES.IBKR_COMMISSIONS} /> diferenciales de iShares
            para IVV
            <Cite source={SOURCES.ISHARES_IVV} /> e ILF,
            <Cite source={SOURCES.ISHARES_ILF} /> y comisiones de Binance
            <Cite source={SOURCES.BINANCE_FEES} /> y Kraken.
            <Cite source={SOURCES.KRAKEN_FEES} /> Cada costo se cuenta distinto,
            así que no se suman sin más. La tabla compara costos; no recomienda
            dónde operar.
          </>
        }
      >
        <CompareTable
          caption='Costos de operar desde Costa Rica en diciembre de 2026'
          rowHeader='Costo'
          columns={COST_COLUMNS}
          rows={rows}
        />
      </FigureFrame>
    </LessonSection>
  )
}
