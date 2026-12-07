import { ChartCandlestickIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

export const Brand = () => (
  <Link href='/' className='flex items-center gap-2.5'>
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
