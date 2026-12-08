import { ChartCandlestickIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import type { LocaleOnlyProps } from '@/lib/course/types'
import { localizePath } from '@/lib/i18n/utils'

export const Brand = ({ locale }: LocaleOnlyProps) => (
  <Link href={localizePath('/', locale)} className='flex items-center gap-2.5'>
    <span className='flex size-8 shrink-0 items-center justify-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground'>
      <HugeiconsIcon
        icon={ChartCandlestickIcon}
        strokeWidth={2}
        className='size-4.5'
      />
    </span>
    <span className='font-heading text-sm leading-tight font-semibold tracking-tight'>
      Plata
      <br />
      con cabeza
    </span>
  </Link>
)
