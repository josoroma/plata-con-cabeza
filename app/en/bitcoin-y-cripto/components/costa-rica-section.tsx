import { PurchaseCost } from '@/app/en/bitcoin-y-cripto/components/purchase-cost'
import {
  HOLD_COLUMNS,
  HOLD_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/bitcoin-y-cripto/constants'
import { Callout } from '@/components/lesson/callout'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const CostaRicaSection = () => (
  <LessonSection id='costa-rica' title='Crypto from Costa Rica'>
    <Prose>
      <p>
        In Costa Rica, cryptocurrencies are not legal tender, and they are not
        banned either. Buying, holding and selling them is legal, and nobody is
        required to accept them as payment.
        <Cite source={SOURCES.LEY_10961_DELFINO} />
      </p>
      <p>
        The Asamblea Legislativa (Costa Rica’s parliament) approved a reform of
        the anti-money-laundering law in May 2026. It was published on June 19,
        2026 as Ley 10961 and has been in force since September 19, 2026.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> It requires virtual asset
        service providers (<Term term={TERMS.PSAV}>PSAV</Term>, from their
        Spanish initials) to register with SUGEF (Costa Rica’s banking
        supervisor), identify their customers and report suspicious
        transactions. Banks cannot do business with unregistered providers.
        <Cite source={SOURCES.LEY_10961_LEXLATIN} />
      </p>
      <p>
        Registration is not a licence. The law does not review the platforms’
        solvency, does not regulate how they treat their customers and creates
        no protection for the investor.
        <Cite source={SOURCES.LEY_10961_CONSORTIUM} /> CONASSIF (the council
        that oversees Costa Rica’s financial supervisors) was to issue the
        regulations within three months of the law taking effect. As of December
        6, 2026, this lesson could not confirm that they had been published.
      </p>
    </Prose>
    <Callout tone='tico' title='Registered does not mean supervised'>
      <p>
        A bank, a puesto de bolsa (a licensed brokerage firm) or a pension fund
        manager is supervised: a superintendency reviews its capital and its
        conduct. A crypto platform registered with SUGEF only complies with
        anti-money-laundering controls. If it goes bankrupt or is robbed, there
        is no deposit guarantee and no local authority that answers for your
        balance.
      </p>
    </Callout>
    <Prose>
      <p>
        Coming in from colones has a cost that does not always show up as a fee.
        On December 6, 2026, the ads on Binance’s person-to-person market sold
        USDT at between ₡447.50 and ₡471.00,
        <Cite source={SOURCES.BINANCE_P2P} /> when the reference selling
        exchange rate was ₡445.26.
        <Cite source={SOURCES.HACIENDA_RATE} /> That gap ranges from 0.5% to
        5.8%. On top of it comes the trading fee: 0.10% on Binance
        <Cite source={SOURCES.BINANCE_FEES} /> and from 0.40% to 0.80% at the
        entry tier of Kraken Pro.
        <Cite source={SOURCES.KRAKEN_FEES} />
      </p>
    </Prose>
    <PurchaseCost />
    <FigureFrame
      kind='Comparison'
      title='Three routes for a resident of Costa Rica'
      caption='Conditions as of December 6, 2026. Lessons 2 and 4 go into the brokers, the ETFs and their taxes in detail.'
    >
      <CompareTable
        caption='Foreign platform, self-custody and spot ETF compared by access, costs, regulation, failures and currency'
        rowHeader='Criterion'
        columns={HOLD_COLUMNS}
        rows={HOLD_ROWS}
      />
    </FigureFrame>
    <Prose>
      <h3>Taxes</h3>
      <p>
        Costa Rica has no tax law specific to crypto. The only known official
        position is an oficio (a written reply to a query) from the Dirección
        General de Tributación, the tax administration, dated August 2023. It
        treats crypto-assets as intangible assets: their gains fall under the
        tax on capital income and capital gains, at 15%, or under the profit tax
        if they are part of a business, and exchange and custody fees pay IVA
        (value-added tax).
        <Cite source={SOURCES.DGT_OFICIO} />
      </p>
      <p>
        The oficio is an informational reply, not a binding rule. It does not
        settle whether an individual’s gain on a foreign platform counts as
        Costa Rican-source income, and that question remains open. In addition,
        expediente 25.796, a bill filed on September 22, 2026, proposes taxing
        passive income and gains from foreign sources. As of December 6, 2026 it
        was still in committee, with no committee report.
        <Cite source={SOURCES.EXPEDIENTE_25796} />
      </p>
      <p>
        With the rules still moving, the prudent course is to keep a record of
        every purchase and every sale (date, quantity and price in colones) and
        to review your case with a tax professional before filing.
      </p>
    </Prose>
  </LessonSection>
)
