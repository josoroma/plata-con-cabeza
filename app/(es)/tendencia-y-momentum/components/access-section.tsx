import Link from 'next/link'

import { FundTable } from '@/app/(es)/tendencia-y-momentum/components/fund-table'
import { SOURCES, TERMS } from '@/app/(es)/tendencia-y-momentum/constants'
import {
  costaRicaFacts,
  fundFacts,
  liveFacts,
} from '@/app/(es)/tendencia-y-momentum/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const AccessSection = () => {
  const funds = fundFacts()
  const live = liveFacts()
  const local = costaRicaFacts()

  return (
    <LessonSection
      id='desde-costa-rica'
      title='Desde Costa Rica se llega con un fondo o con una regla propia'
    >
      <Prose>
        <p>
          Hay tres caminos para sumar tendencia o momentum a una cartera. Uno es
          un ETF de futuros administrados, que compra y vende contratos de
          futuros según reglas, como los fondos que sigue el SG Trend Index.
          Otro es un ETF de acciones con momentum, que solo compra. El tercero
          es una regla propia, aplicada desde una{' '}
          <Link href='/costa-rica#exterior'>cuenta en el exterior</Link>.
        </p>
        <p>
          Al 7 de diciembre de 2026, los tres ETF de futuros administrados de la
          tabla cobraban{' '}
          <Term term={TERMS.GASTOS_CORRIENTES}>gastos corrientes</Term> de entre{' '}
          {funds.lowFee} y {funds.highFee} al año, y MTUM, {funds.mtumFee}. El
          resultado de cada uno se mide con su{' '}
          <Term term={TERMS.VALOR_LIQUIDATIVO}>valor liquidativo</Term>.
        </p>
      </Prose>
      <FundTable />
      <Prose>
        <p>
          Dos fondos con la misma etiqueta pueden tener resultados muy
          distintos. Al {funds.yearDate}, KMLM llevaba {funds.kmlmYear} en el
          año y CTA, {funds.ctaYear}.
          <Cite source={SOURCES.KRANESHARES_KMLM} />
          <Cite source={SOURCES.SIMPLIFY_CTA} /> El SG Trend Index llevaba una
          ganancia de {live.year2026} al {live.date2026}.
          <Cite source={SOURCES.SG_TREND_2026} /> Cada fondo elige qué mercados
          opera (KMLM y CTA no usan futuros de acciones), con qué reglas y
          cuánto cobra, y DBMF intenta imitar el resultado de los fondos más
          grandes. Escoger uno es escoger también un diseño, con sus propios
          años buenos y malos. Entre los fondos del SG Trend Index, Man Group
          calculó que la diferencia entre el mejor y el peor ha sido, por lo
          general, de unos {funds.dispersion} puntos porcentuales en un año
          calendario, y a veces cerca del doble.
          <Cite source={SOURCES.MAN_TREND_2025} />
        </p>
        <p>
          Una regla propia con ETF de acciones o de bonos es fácil de escribir y
          de automatizar, pero cubre pocos mercados. Hacerla con futuros, como
          en los estudios, exige contratos de tamaño grande, depósitos de
          garantía, renovar cada contrato antes de que venza y acceso a decenas
          de mercados, y cada operación paga comisiones y diferenciales. La
          lección de <Link href='/bots-de-trading'>bots de trading</Link> trata
          la parte de automatizar.
        </p>
      </Prose>
      <Callout
        tone='tico'
        title='El tipo de cambio y el domicilio también cobran'
      >
        <p>
          Estos fondos cotizan en dólares. El {local.rateDate}, en ventanilla,
          los bancos compraban el dólar a {local.buy} o menos y lo vendían a{' '}
          {local.sell} o más.
          <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> Aun con el{' '}
          <Term term={TERMS.DIFERENCIAL}>diferencial</Term> más estrecho de ese
          día, pasar colones a dólares y devolverlos a colones costaba cerca de{' '}
          {local.roundTrip}, antes de cualquier comisión. La lección de{' '}
          <Link href='/costa-rica#exterior'>invertir desde Costa Rica</Link>{' '}
          compara las cuentas en el exterior y lo que cuestan.
        </p>
        <p>
          Los cuatro fondos de la tabla tienen{' '}
          <Term term={TERMS.DOMICILIO}>domicilio</Term> en Estados Unidos. Al 6
          de diciembre de 2026, si una persona que no es ciudadana ni residente
          de ese país muere con bienes situados allá por más de{' '}
          {local.threshold}, su sucesión debe presentar una declaración del{' '}
          <Term term={TERMS.IMPUESTO_SUCESORIO}>impuesto sucesorio</Term>{' '}
          estadounidense.
          <Cite source={SOURCES.IRS_SUCESIONES} /> Estos fondos también pueden
          pagar distribuciones: KMLM pagó {local.distribution} por
          participación, con fecha ex-dividendo del {local.distributionDate}.
          <Cite source={SOURCES.KRANESHARES_KMLM} /> La lección de{' '}
          <Link href='/etfs#domicilio'>ETF</Link> explica qué retiene Estados
          Unidos sobre esos pagos, qué bienes cuentan para el impuesto sucesorio
          y qué cambia con un fondo domiciliado en Irlanda. Confirme su caso con
          una persona profesional en impuestos.
        </p>
      </Callout>
      <Callout
        tone='cuidado'
        title='Los tramos planos sacan a la gente antes de los años buenos'
      >
        <p>
          Una forma de perder plata con la tendencia es entrar después de un año
          muy bueno y vender en el siguiente tramo malo. El SG Trend Index
          perdió {live.firstHalf2025} del 1 de enero al {live.firstHalf2025Date}
          , cerró ese año con una ganancia de {live.year2025} y al{' '}
          {live.date2026} llevaba una ganancia de {live.year2026} en 2026.
          <Cite source={SOURCES.SG_TREND_2025_H1} />
          <Cite source={SOURCES.SG_TREND_2025} />
          <Cite source={SOURCES.SG_TREND_2026} /> Quien vendió a mediados de
          2025 se quedó con la pérdida y sin la recuperación. Morningstar
          calculó que la{' '}
          <Term term={TERMS.BRECHA_COMPORTAMIENTO}>
            brecha de comportamiento
          </Term>{' '}
          fue de unos {local.calmGap} puntos porcentuales al año en la quinta
          parte de los fondos menos volátiles y de más de {local.wildGap} puntos
          en la quinta parte más volátil, en los diez años que terminaron el 31
          de diciembre de 2025.
          <Cite source={SOURCES.MORNINGSTAR_GAP} /> La lección de{' '}
          <Link href='/portafolio#conducta'>portafolio</Link> muestra cómo un
          plan escrito frena esas decisiones.
        </p>
        <p>
          Un fondo o una cuenta que siga la tendencia con apalancamiento
          multiplica esos tramos. Con el doble de exposición, una caída como la
          de la primera mitad de 2025 se acerca a {live.doubledFirstHalf2025},
          antes de costos e intereses. La lección de{' '}
          <Link href='/gestion-de-riesgo#apalancamiento'>
            gestión de riesgo
          </Link>{' '}
          muestra cómo el apalancamiento acerca la liquidación.
        </p>
      </Callout>
    </LessonSection>
  )
}
