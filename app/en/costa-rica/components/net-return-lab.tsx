'use client'

import { LabSliders } from '@/app/en/costa-rica/components/lab-sliders'
import { NET_RETURN_SERIES, SOURCES } from '@/app/en/costa-rica/constants'
import { useNetReturnLab } from '@/app/en/costa-rica/hooks/use-net-return-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const NetReturnLab = () => {
  const { fields, domicile, onReset, reference, data, stats, reading } =
    useNetReturnLab()

  return (
    <FigureFrame
      kind='Simulator'
      title='A dollar CDP against a fund bought abroad'
      caption={
        <>
          A projection built on assumptions, not a forecast. The CDP is renewed
          every year at the same rate and reinvests the interest after the 15%
          withholding.
          <Cite source={SOURCES.LEY_9635} /> The starting rate, 4.7%, is the
          gross 12-month average in dollars for September 2026.
          <Cite source={SOURCES.BCCR_IMCE_2026_10} /> The fund starts with the
          amount minus one transfer from Banco Nacional (0.35% plus $7, with a
          minimum of $22 and a maximum of $85, 2024 fee schedule), and each year
          of the curve has $42 taken off for bringing the money back: a $25
          outgoing wire at Schwab and $17 to receive it at Banco Nacional.
          <Cite source={SOURCES.WISE_BNCR} />
          <Cite source={SOURCES.SCHWAB_CUENTA} /> At Interactive Brokers, the
          first two withdrawals each month are free; at Hapi, withdrawing by
          international wire costs $20.
          <Cite source={SOURCES.IBKR_OTROS_CARGOS} />
          <Cite source={SOURCES.HAPI_COMISIONES} /> The fund’s total return, the
          part it pays as dividends and its annual expenses are assumptions;
          dividends are reinvested after the US withholding: 30% in an ETF
          domiciled there and 15% inside an Irish one.
          <Cite source={SOURCES.IRS_NO_RESIDENTES} />
          <Cite source={SOURCES.SSGA_UCITS} /> The calculation leaves out the
          exchange rate, the estate tax, per-order commissions and what would
          change if bill 25.796 is passed.
        </>
      }
    >
      <div className='px-5 pb-4'>
        <ChoiceField
          label='Where the fund is domiciled'
          options={domicile.options}
          value={domicile.value}
          onChange={domicile.onChange}
        />
      </div>
      <LabSliders fields={fields} onReset={onReset} />
      <SeriesLegend series={NET_RETURN_SERIES} />
      <TrendChart
        label='Line chart: balance of a dollar CDP and of a fund bought abroad, year by year, after taxes, expenses and transfers, with the starting amount as a reference line'
        data={data}
        series={NET_RETURN_SERIES}
        xKey='ano'
        xFormat='number'
        yFormat='dollars'
        size='sm'
        reference={reference}
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
