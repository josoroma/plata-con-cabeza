import {
  INCOME_COLUMNS,
  INCOME_ROWS,
  SOURCES,
  TERMS,
} from '@/app/(es)/etfs/constants'
import { factsDate, incomeFacts } from '@/app/(es)/etfs/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const IncomeSection = () => {
  const facts = incomeFacts()
  const asOf = factsDate()

  return (
    <LessonSection id='reparto' title='Qué hace el fondo con los dividendos'>
      <Prose>
        <p>
          Muchas empresas pagan dividendos y los bonos pagan intereses. El fondo
          los recibe y tiene dos caminos. Una{' '}
          <Term term={TERMS.ACUMULACION}>clase de acumulación</Term> (Acc) los
          reinvierte dentro del fondo, y el valor de cada participación crece
          con ellos. Una{' '}
          <Term term={TERMS.DISTRIBUCION}>clase de distribución</Term> (Dist)
          los paga en efectivo, por lo general cada trimestre, y el valor de la
          participación baja en lo que se pagó.
        </p>
        <p>
          Las dos clases pueden ser del mismo fondo, con la misma cartera y la
          misma comisión. El fondo irlandés de Vanguard sobre el S&amp;P 500
          tiene VUAA, que acumula, y VUSA, que reparte cada trimestre. Al {asOf}
          , las dos cobraban {facts.vanguardFee} al año.
          <Cite source={SOURCES.JUSTETF_VUAA} />
          <Cite source={SOURCES.JUSTETF_VUSA} />
        </p>
        <p>
          Los ETF domiciliados en Estados Unidos, por lo general, no tienen
          clase de acumulación. Según State Street, las reglas de ese país
          obligan a un fondo a repartir al menos {facts.payoutFloor} de sus
          ingresos gravables.
          <Cite source={SOURCES.SSGA_UCITS} />
        </p>
        <p>
          Acumular no evita los impuestos del país de las empresas. La retención
          sobre los dividendos ocurre antes de que lleguen al fondo y es la
          misma en las dos clases.
          <Cite source={SOURCES.SSGA_UCITS} /> Lo que cambia es quién reinvierte
          y cuánto cuesta hacerlo: en la clase de acumulación lo hace el fondo,
          sin comisiones de bróker; en la de distribución le toca a usted, si
          quiere reinvertir.
        </p>
      </Prose>
      <FigureFrame
        kind='Comparación'
        title='Dos clases del mismo fondo'
        caption={
          <>
            Diferencias generales entre las clases de un mismo fondo UCITS. Los
            ETF de Estados Unidos, por lo general, solo reparten.
            <Cite source={SOURCES.SSGA_UCITS} />
          </>
        }
      >
        <CompareTable
          caption='Comparación entre una clase de acumulación y una de distribución del mismo fondo'
          rowHeader='Rasgo'
          columns={INCOME_COLUMNS}
          rows={INCOME_ROWS}
        />
      </FigureFrame>
      <Callout
        tone='idea'
        title='Una clase da ingreso; la otra ahorra trámites'
      >
        <p>
          La clase de distribución deposita efectivo sin que usted venda nada,
          lo que sirve si va a gastar esa plata. La de acumulación reinvierte
          sin comisiones ni órdenes de su parte, y para sacar plata hay que
          vender participaciones. Las dos tienen la misma cartera; lo que puede
          cambiar es el impuesto, según el domicilio del fondo y la ley del país
          donde usted vive.
        </p>
      </Callout>
    </LessonSection>
  )
}
