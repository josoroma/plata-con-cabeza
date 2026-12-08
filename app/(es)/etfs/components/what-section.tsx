import {
  FUND_TYPE_COLUMNS,
  FUND_TYPE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/etfs/constants'
import { fundIndustryFacts } from '@/app/(es)/etfs/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const WhatSection = () => {
  const facts = fundIndustryFacts()

  return (
    <LessonSection
      id='que-es'
      title='Una canasta que se compra como una acción'
    >
      <Prose>
        <p>
          Un <Term term={TERMS.ETF}>ETF</Term> es un fondo de inversión: junta
          la plata de muchas personas y compra con ella una canasta de valores.
          Muchos ETF siguen un índice, como el S&amp;P 500 o el Nasdaq-100, y se
          limitan a copiar su canasta. Lo distinto es la manera de entrar y
          salir. Sus participaciones se compran y se venden en bolsa durante
          toda la sesión, como las acciones de una empresa, al precio que
          acuerden compradores y vendedores.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          Un <Term term={TERMS.FONDO_MUTUO}>fondo mutuo</Term> también tiene una
          canasta, pero no cotiza en bolsa. Usted compra y reembolsa
          participaciones con la administradora, por lo general una vez al día,
          al <Term term={TERMS.VALOR_LIQUIDATIVO}>valor liquidativo</Term>: lo
          que valen los títulos del fondo, menos sus deudas, dividido entre las
          participaciones.
        </p>
        <p>
          En Costa Rica, los fondos de inversión los maneja una sociedad
          administradora (SAFI) y los supervisa la SUGEVAL. Un fondo abierto
          funciona como un fondo mutuo: le devuelve la plata cuando usted pide
          el reembolso. Uno cerrado no reembolsa, y para salir hay que venderle
          la participación a otro inversionista en el mercado secundario.
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> A marzo de 2026
          había {facts.managers} SAFI con {facts.funds} fondos: {facts.open}{' '}
          abiertos y {facts.closed} cerrados.
          <Cite source={SOURCES.CHACON_2026} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Tres maneras de tener un fondo'
        caption={
          <>
            Rasgos generales; el prospecto de cada fondo da los detalles.
            <Cite source={SOURCES.WIKIPEDIA_ETF} />
            <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} />
          </>
        }
      >
        <CompareTable
          caption='Comparación entre un ETF, un fondo mutuo extranjero y un fondo de inversión local abierto'
          rowHeader='Rasgo'
          columns={FUND_TYPE_COLUMNS}
          rows={FUND_TYPE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          En la práctica, la diferencia está en el precio. En un fondo mutuo o
          en un fondo local abierto, usted entra y sale al valor que calcula la
          administradora. En un ETF entra y sale al precio de la bolsa, que
          puede quedar un poco por encima o por debajo de lo que vale la
          canasta.
        </p>
      </Prose>
    </LessonSection>
  )
}
