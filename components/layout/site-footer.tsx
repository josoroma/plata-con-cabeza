import { JosoromaLogo } from '@/components/layout/josoroma-logo'
import { COURSE_REVIEWED, COURSE_TITLE } from '@/lib/course/constants'
import { formatDate } from '@/lib/format/utils'

export const SiteFooter = () => (
  <footer className='mt-24 border-t px-5 py-10 text-sm text-muted-foreground sm:px-8 lg:px-12 xl:px-16'>
    <div className='flex max-w-[68ch] flex-col gap-3'>
      <p>
        {COURSE_TITLE} es material educativo. No es asesoría financiera, legal
        ni tributaria, y no recomienda comprar ni vender ningún instrumento.
        Toda inversión puede perder valor.
      </p>
      <p>
        Cifras revisadas el {formatDate(COURSE_REVIEWED)}. Las tasas, los
        precios y las reglas cambian: confirme en la fuente antes de decidir.
      </p>
      <p>
        Los gráficos de precios usan{' '}
        <a
          href='https://www.tradingview.com/lightweight-charts/'
          target='_blank'
          rel='noreferrer'
          className='underline underline-offset-4'
        >
          Lightweight Charts de TradingView
        </a>
        .
      </p>
      <div className='flex items-center gap-2 pt-2 text-xs lg:hidden'>
        <span>Hecho por</span>
        <JosoromaLogo className='w-24' />
      </div>
    </div>
  </footer>
)
