import { FxLab } from '@/app/en/costa-rica/components/fx-lab'
import { SOURCES, TERMS } from '@/app/en/costa-rica/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CurrencySection = () => (
  <LessonSection id='moneda' title='The exchange rate is part of the result'>
    <Prose>
      <p>
        Almost everything you buy abroad is in dollars or another foreign
        currency. If your expenses are in colones, the result depends on what
        the investment earns and on what the{' '}
        <Term term={TERMS.TIPO_DE_CAMBIO}>exchange rate</Term> does between the
        purchase and the sale.
      </p>
      <p>
        The <Term term={TERMS.MONEX}>Monex</Term> weighted average reached
        ₡696.76 on June 21, 2022, its high, and fell to ₡442.47 on December 3,
        2026, the lowest level since the series began on December 6, 2007.
        <Cite source={SOURCES.EF_TIPO_DE_CAMBIO_2022} />
        <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> From June 21,
        2022 to December 2, 2026, the dollar lost ₡253.88, or 36.4%.
        <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} /> The move has also
        gone the other way: in 2018, the colón depreciated by almost 7%.
        <Cite source={SOURCES.DELFINO_TIPO_DE_CAMBIO_2018} />
      </p>
      <p>
        La Nación attributes the dollar’s fall to the abundance of foreign
        currency brought in by free trade zone companies, exports and foreign
        direct investment. The regime is a managed float: the price comes out of
        Monex, and the Central Bank can intervene to slow sharp moves without
        committing to a level. On February 19, 2026 it went back to buying
        dollars to stabilise the market, for the first time since 2015.
        <Cite source={SOURCES.NACION_DOLAR_2026_02} /> In November 2026 it
        bought $405.9 million for that purpose, a monthly record.
        <Cite source={SOURCES.OBSERVADOR_DOLAR_2026_12} />
      </p>
      <p>
        Changing money costs too. On Saturday, December 5, 2026, the banks
        bought the dollar at ₡435.50 or less and sold it at ₡448 at BCR and
        Banco Nacional, at ₡449 at Banco Popular and between ₡448 and ₡452 at
        the private banks.
        <Cite source={SOURCES.NACION_TIPO_DE_CAMBIO_2026_12} /> At a state bank,
        someone who bought a dollar and sold it straight back lost at least
        ₡12.50.
      </p>
      <p>
        Pick the date the dollars were bought, the exchange rate when selling
        them and what the investment earned in dollars.
      </p>
    </Prose>
    <FxLab />
    <Callout tone='dato' title='The premium for saving in colones'>
      <p>
        The Central Bank calculates how much more saving in colones yields than
        saving in dollars once the expected change in the exchange rate is taken
        out. That premium was −3.23 percentage points in March 2025 and −1.78 in
        December 2025, and in September 2026 it stood at +0.02 for terms of 360
        to 539 days.
        <Cite source={SOURCES.BCCR_IMCE_2026_10} /> A premium close to zero
        means that the rate difference between colones and dollars almost
        exactly offset the change expected in the exchange rate.
      </p>
    </Callout>
  </LessonSection>
)
