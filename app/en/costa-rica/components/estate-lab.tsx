'use client'

import { ESTATE_SERIES, SOURCES } from '@/app/en/costa-rica/constants'
import { useEstateLab } from '@/app/en/costa-rica/hooks/use-estate-lab'
import { SeriesLegend } from '@/components/charts/series-legend'
import { TrendChart } from '@/components/charts/trend-chart'
import { ChoiceField } from '@/components/controls/choice-field'
import { Reading } from '@/components/controls/reading'
import { SliderField } from '@/components/controls/slider-field'
import { StatRow } from '@/components/controls/stat-row'
import { Cite } from '@/components/lesson/cite'
import { FigureFrame } from '@/components/lesson/figure-frame'

export const EstateLab = () => {
  const { field, domicile, data, stats, reading } = useEstateLab()

  return (
    <FigureFrame
      kind='Lab'
      title='The US estate tax on an ETF'
      caption={
        <>
          An illustration, not a calculation for a real case. It uses the rates
          in section 2001 of the US tax code, from 18% to 40%, and a credit of
          $13,000, which leaves the first $60,000 of property situated in that
          country free of tax.
          <Cite source={SOURCES.USC_2001} />
          <Cite source={SOURCES.IRS_SUCESIONES} /> It assumes the ETF is the
          person’s only asset in the United States and applies no deductions or
          treaties. Shares of US corporations count as property situated there;
          an ETF domiciled in Ireland generally does not.
          <Cite source={SOURCES.USC_2104} />
          <Cite source={SOURCES.TAXES_FOR_EXPATS} /> Confirm a real case with a
          tax professional.
        </>
      }
    >
      <div className='flex flex-col gap-5 px-5 pb-4'>
        <ChoiceField
          label='Where the ETF is domiciled'
          options={domicile.options}
          value={domicile.value}
          onChange={domicile.onChange}
        />
        <SliderField
          label={field.label}
          display={field.display}
          value={field.value}
          min={field.min}
          max={field.max}
          step={field.step}
          onChange={field.onChange}
        />
      </div>
      <SeriesLegend series={ESTATE_SERIES} />
      <TrendChart
        label='Line chart: US estate tax by balance, for an ETF domiciled in the United States and for one domiciled in Ireland'
        data={data}
        series={ESTATE_SERIES}
        xKey='saldo'
        xFormat='compact'
        yFormat='dollars'
        size='sm'
      />
      <StatRow stats={stats} className='border-t' />
      <Reading>{reading}</Reading>
    </FigureFrame>
  )
}
