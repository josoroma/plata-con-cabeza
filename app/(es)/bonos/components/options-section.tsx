import { AfterTaxLab } from '@/app/(es)/bonos/components/after-tax-lab'
import {
  FOREIGN_MENU_COLUMNS,
  FOREIGN_MENU_ROWS,
  LOCAL_MENU_COLUMNS,
  LOCAL_MENU_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/bonos/constants'
import { menuFacts } from '@/app/(es)/bonos/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const OptionsSection = () => {
  const facts = menuFacts()

  return (
    <LessonSection
      id='opciones'
      title='La tasa anunciada no es lo que le queda'
    >
      <Prose>
        <p>
          En Costa Rica, la Ley 9635 grava con {facts.withholding} los intereses
          de un CDP, de Tesoro Directo o de un bono local, y quien paga los
          intereses retiene el impuesto antes de entregárselos.
          <Cite source={SOURCES.LEY_9635} /> En setiembre de 2026, un CDP en
          dólares a 12 meses pagaba en promedio {facts.cdpDollars} antes del
          impuesto,
          <Cite source={SOURCES.BCCR_IMCE} /> y después de la retención quedaba
          cerca de {facts.cdpDollarsNet}. La misma ley fija tasas menores para
          algunos ahorros. En el texto publicado en 2018, los rendimientos de
          los ahorros de los asociados en cooperativas de ahorro y crédito y en
          asociaciones solidaristas están exentos hasta la mitad de un salario
          base al año, y el exceso paga 8%.
          <Cite source={SOURCES.LEY_9635} /> Confirme con la entidad si su
          ahorro entra en esa categoría.
        </p>
        <p>
          En el país, una persona puede tener renta fija en un CDP, en Tesoro
          Directo, en un{' '}
          <Term term={TERMS.MERCADO_DE_DINERO}>fondo de mercado de dinero</Term>{' '}
          o en bonos comprados por medio de un puesto de bolsa. Además del
          impuesto, esas cuatro opciones se diferencian en quién le debe, en qué
          moneda le paga, cuánto pide como mínimo y qué tan rápido puede
          recuperar la plata sin perder valor, es decir, su{' '}
          <Term term={TERMS.LIQUIDEZ}>liquidez</Term>.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Renta fija en Costa Rica'
        caption={
          <>
            Cada cifra lleva su fecha. CDP: promedios del Banco Central,
            <Cite source={SOURCES.BCCR_IMCE} /> montos mínimos de agosto de 2026
            <Cite source={SOURCES.CDP_EL_FINANCIERO} />
            <Cite source={SOURCES.CDP_DOLARES_EL_FINANCIERO} /> y cancelación
            anticipada.
            <Cite source={SOURCES.CDP_LA_NACION} />
            <Cite source={SOURCES.BAC_CDP} /> Tesoro Directo: tasas promedio del
            Banco Central y condiciones de Hacienda y del Banco Central.
            <Cite source={SOURCES.HACIENDA_TESORO_DIRECTO} />
            <Cite source={SOURCES.BCCR_CENTRAL_DIRECTO} /> Fondo de mercado de
            dinero: un fondo de Popular SAFI como ejemplo,
            <Cite source={SOURCES.POPULAR_SAFI_DIARIO} />
            <Cite source={SOURCES.POPULAR_SAFI_TRIMESTRAL} /> el plazo de
            reembolso que fija la SUGEVAL
            <Cite source={SOURCES.SUGEVAL_FONDOS} /> y los mínimos de las
            aplicaciones.
            <Cite source={SOURCES.FINANCIERO_APPS} /> Bonos: subasta de
            Hacienda,
            <Cite source={SOURCES.DELFINO_SUBASTA_2026} /> negociación en bolsa
            según el Banco Central
            <Cite source={SOURCES.BCCR_IMCE} /> y mínimo según la Bolsa Nacional
            de Valores.
            <Cite source={SOURCES.BNV_PREGUNTAS} /> Impuestos: Ley 9635, en su
            texto de 2018.
            <Cite source={SOURCES.LEY_9635} /> Garantía de depósitos.
            <Cite source={SOURCES.BCCR_FGD} />
            <Cite source={SOURCES.FGD_EL_FINANCIERO_2024} />
            <Cite source={SOURCES.FGD_OBSERVADOR_2021} />
          </>
        }
      >
        <CompareTable
          caption='CDP, Tesoro Directo, fondos de mercado de dinero y bonos comprados por medio de un puesto de bolsa, comparados por rendimiento, impuesto, salida antes del plazo, mínimo, moneda y emisor'
          rowHeader='Criterio'
          columns={LOCAL_MENU_COLUMNS}
          rows={LOCAL_MENU_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          Afuera, con una cuenta en un corredor, usted puede comprar bonos del
          Tesoro de Estados Unidos en directo o un{' '}
          <Term term={TERMS.ETF}>ETF</Term> de bonos, que reúne muchos bonos en
          una sola participación.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Renta fija en dólares, afuera'
        caption={
          <>
            Rendimientos al 3 de diciembre de 2026.
            <Cite source={SOURCES.FRED_TREASURY} />
            <Cite source={SOURCES.ISHARES_SGOV} />
            <Cite source={SOURCES.ISHARES_AGG} /> Reglas de impuestos vigentes
            al {facts.asOf}, en Estados Unidos
            <Cite source={SOURCES.IRS_INTERES_EXENTO} />
            <Cite source={SOURCES.IRS_PUB_515} />
            <Cite source={SOURCES.IRS_NO_RESIDENTES} />
            <Cite source={SOURCES.IRS_SUCESIONES} />
            <Cite source={SOURCES.TAXES_FOR_EXPATS} /> y en Costa Rica.
            <Cite source={SOURCES.LEY_10381} />
            <Cite source={SOURCES.EXPEDIENTE_25796} /> Algunas plataformas
            locales ofrecen bonos del Tesoro.
            <Cite source={SOURCES.FINANCIERO_APPS} />
          </>
        }
      >
        <CompareTable
          caption='Bonos del Tesoro de Estados Unidos en directo, un ETF de letras del Tesoro y un ETF agregado de bonos, comparados por rendimiento, impuestos, herencia, salida antes del plazo, acceso y emisor'
          rowHeader='Criterio'
          columns={FOREIGN_MENU_COLUMNS}
          rows={FOREIGN_MENU_ROWS}
        />
      </FigureFrame>
      <Callout tone='tico' title='El impuesto depende de dónde nace el interés'>
        <p>
          Al {facts.asOf}, una persona residente en Costa Rica no paga impuesto
          aquí por los intereses de fuente extranjera: desde la Ley 10381, la
          fuente costarricense se define por el lugar donde se genera la renta.
          <Cite source={SOURCES.LEY_10381} /> El expediente 25.796 gravaría esas
          rentas con 15%; a esa fecha seguía en la Comisión de Asuntos
          Hacendarios, sin dictamen.
          <Cite source={SOURCES.EXPEDIENTE_25796} />
          <Cite source={SOURCES.KPMG_25796} />
          <Cite source={SOURCES.NACION_25796} />
        </p>
        <p>
          En Estados Unidos, los intereses de bonos del Tesoro que cobra un no
          residente quedan libres de retención si el corredor tiene su
          formulario W-8BEN.
          <Cite source={SOURCES.IRS_INTERES_EXENTO} />
          <Cite source={SOURCES.IRS_PUB_515} /> Con un ETF de bonos domiciliado
          allá es distinto: el corredor retiene 30% de lo que reparte el fondo,
          salvo la parte que este designe como dividendos de intereses
          (interest-related dividends).
          <Cite source={SOURCES.IRS_NO_RESIDENTES} />
          <Cite source={SOURCES.IRS_PUB_515} /> Costa Rica no tiene un tratado
          de impuestos con Estados Unidos que rebaje ese 30%.
          <Cite source={SOURCES.IRS_TRATADOS} /> Además, las participaciones de
          ese ETF cuentan para el impuesto sucesorio de Estados Unidos; los
          bonos del Tesoro en directo, no.
          <Cite source={SOURCES.IRS_SUCESIONES} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Confirme su caso con un
          profesional en impuestos.
        </p>
      </Callout>
      <Prose>
        <p>
          Para comparar una opción de aquí con una de afuera hay que restar
          impuestos y costos de los dos lados. Una letra del Tesoro a 3 meses
          rendía {facts.bill} al {facts.billDate},
          <Cite source={SOURCES.FRED_TREASURY} /> y un CDP en dólares al mismo
          plazo, {facts.cdpShort} en promedio en setiembre de 2026.
          <Cite source={SOURCES.BCCR_IMCE} /> Para llegar a la letra, la plata
          tiene que salir del país y volver.
        </p>
      </Prose>
      <AfterTaxLab />
    </LessonSection>
  )
}
