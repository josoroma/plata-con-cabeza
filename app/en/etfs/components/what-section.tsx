import {
  FUND_TYPE_COLUMNS,
  FUND_TYPE_ROWS,
  SOURCES,
  TERMS,
} from '@/app/en/etfs/constants'
import { fundIndustryFacts } from '@/app/en/etfs/utils'
import { Cite } from '@/components/lesson/cite'
import { CompareTable } from '@/components/lesson/compare-table'
import { FigureFrame } from '@/components/lesson/figure-frame'
import { LessonSection } from '@/components/lesson/lesson-section'
import { Prose } from '@/components/lesson/prose'
import { Term } from '@/components/lesson/term'

export const WhatSection = () => {
  const facts = fundIndustryFacts()

  return (
    <LessonSection id='que-es' title='A basket you buy like a share'>
      <Prose>
        <p>
          An <Term term={TERMS.ETF}>ETF</Term> is an investment fund: it pools
          the money of many people and uses it to buy a basket of securities.
          Many ETFs track an index, such as the S&amp;P 500 or the Nasdaq-100,
          and simply copy its basket. What sets them apart is how you get in and
          out. Their shares are bought and sold on an exchange throughout the
          session, like a company’s shares, at whatever price buyers and sellers
          agree on.
          <Cite source={SOURCES.WIKIPEDIA_ETF} />
        </p>
        <p>
          A <Term term={TERMS.FONDO_MUTUO}>mutual fund</Term> also holds a
          basket, but it is not listed on an exchange. You buy and redeem shares
          with the management company, usually once a day, at the{' '}
          <Term term={TERMS.VALOR_LIQUIDATIVO}>net asset value</Term>: what the
          fund’s securities are worth, minus its debts, divided by the number of
          shares.
        </p>
        <p>
          In Costa Rica, investment funds are run by a fund management company
          (a SAFI, sociedad administradora de fondos de inversión) and
          supervised by SUGEVAL (the securities regulator). An open-end fund
          works like a mutual fund: it gives you your money back when you ask
          for a redemption. A closed-end fund does not redeem, and to get out
          you have to sell your share to another investor on the secondary
          market.
          <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} /> As of March 2026
          there were {facts.managers} SAFIs with {facts.funds} funds:{' '}
          {facts.open} open-end and {facts.closed} closed-end.
          <Cite source={SOURCES.CHACON_2026} />
        </p>
      </Prose>
      <FigureFrame
        kind='Comparison'
        title='Three ways to hold a fund'
        caption={
          <>
            General features; each fund’s prospectus gives the details.
            <Cite source={SOURCES.WIKIPEDIA_ETF} />
            <Cite source={SOURCES.SUGEVAL_EN_QUE_INVERTIR} />
          </>
        }
      >
        <CompareTable
          caption='Comparison of an ETF, a foreign mutual fund and a local open-end investment fund'
          rowHeader='Feature'
          columns={FUND_TYPE_COLUMNS}
          rows={FUND_TYPE_ROWS}
        />
      </FigureFrame>
      <Prose>
        <p>
          In practice, the difference is in the price. In a mutual fund or a
          local open-end fund, you get in and out at the value the management
          company calculates. In an ETF you get in and out at the exchange
          price, which can sit a little above or below what the basket is worth.
        </p>
      </Prose>
    </LessonSection>
  )
}
