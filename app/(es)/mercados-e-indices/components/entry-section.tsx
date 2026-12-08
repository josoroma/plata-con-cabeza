import { EntryYearLab } from '@/app/(es)/mercados-e-indices/components/entry-year-lab'
import { SOURCES } from '@/app/(es)/mercados-e-indices/constants'
import { entryFacts, recordFacts } from '@/app/(es)/mercados-e-indices/utils'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'

export const EntrySection = () => {
  const facts = entryFacts()
  const record = recordFacts()

  return (
    <LessonSection id='entrada' title='El año de entrada cambia la historia'>
      <Prose>
        <p>
          Entre {facts.firstYear} y {facts.lastYear}, el Nasdaq-100 rindió{' '}
          {facts.nasdaqRate} al año y el S&amp;P 500, {facts.sp500Rate}. La
          serie del Nasdaq-100 mide solo el precio y aun así quedó{' '}
          {facts.nasdaqLead} puntos porcentuales arriba por año.
          <Cite source={SOURCES.NASDAQ100_PRICE} />
          <Cite source={SOURCES.SP500_TR} /> Con entrada al inicio de 2000, esa
          ventaja desapareció: {facts.nasdaqFrom2000} al año contra{' '}
          {facts.sp500From2000}. La diferencia, {facts.sp500Lead2000} puntos al
          año, es menor que el {facts.qqqYield} que pagaba en dividendos el
          fondo QQQ, que copia el Nasdaq-100, en {facts.qqqYieldAsOf}. Con estas
          series no se puede saber cuál de los dos rindió más desde 2000.
          <Cite source={SOURCES.STOCKANALYSIS_QQQ} /> Con entrada en 2010, el
          Nasdaq-100 volvió a quedar arriba: {facts.nasdaqFrom2010} contra{' '}
          {facts.sp500From2010}.
        </p>
        <p>
          El S&amp;P 500 y el MSCI Emergentes sí se miden igual, los dos con
          dividendos y en dólares. Con entrada en 2010, el S&amp;P 500 rindió{' '}
          {facts.sp500From2010} al año hasta {facts.lastYear} y los emergentes,{' '}
          {facts.emFrom2010}. Con entrada en 1999, los emergentes quedaron un
          poco arriba: {facts.emFrom1999} contra {facts.sp500From1999}.
          <Cite source={SOURCES.SP500_TR} />
          <Cite source={SOURCES.NOVEL_INVESTOR} />
          <Cite source={SOURCES.MSCI_ACWI} />
        </p>
        <p>
          En el laboratorio, US$1 entra a tres índices el año que usted elija y
          se queda hasta el cierre de {facts.lastYear}. La escala logarítmica
          sirve cuando una línea aplasta a las otras: en ella, una misma
          distancia vertical es un mismo cambio porcentual.
        </p>
      </Prose>
      <EntryYearLab />
      <Prose>
        <p>
          El registro describe lo que pasó en un periodo concreto. Los{' '}
          {record.years} años de la serie incluyen, para el S&amp;P 500, una
          caída de {record.sp500YearEndFall} entre el cierre de{' '}
          {record.sp500FallFrom} y el de {record.sp500FallTo}, otra de{' '}
          {record.sp500WorstLoss} en {record.sp500WorstYear} y una década
          entera, de 2000 a 2009, que terminó con una pérdida de{' '}
          {record.sp500DecadeLoss} aun contando dividendos.
          <Cite source={SOURCES.SP500_TR} /> Nada obliga a que los próximos{' '}
          {record.years} años repitan el promedio, el orden entre los índices o
          el tiempo que tardaron en recuperarse.
        </p>
        <p>
          El rendimiento de un índice tampoco es el de una persona. El índice no
          paga comisiones ni impuestos, no cambia colones por dólares y nunca
          vende en medio de una caída. Quien invierte desde Costa Rica recibe lo
          que rinda su fondo, menos comisiones e impuestos, y si gasta en
          colones, al final convierte esos dólares al tipo de cambio del día en
          que vende.
        </p>
      </Prose>
      <Callout tone='cuidado' title='Un gráfico que empieza donde conviene'>
        <p>
          Un gráfico del S&amp;P 500 que arranca en marzo de 2009 empieza en el
          punto más bajo de la caída de 2007 a 2009 y deja fuera esa caída y la
          de 2000 a 2002.
          <Cite source={SOURCES.WIKIPEDIA_BAJISTA_2007} />
          <Cite source={SOURCES.SP500_TR} /> Antes de aceptar un rendimiento
          «histórico», revise desde qué año se mide, si cuenta dividendos, en
          qué moneda está y qué habría pasado con entrada cinco años antes.
        </p>
        <p>
          Comprar el índice que más subió en los últimos años con la idea de que
          repetirá, y venderlo en la caída siguiente, convierte un buen promedio
          en una pérdida propia.
        </p>
      </Callout>
    </LessonSection>
  )
}
