'use client'

import { Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'

import { useUiText } from '@/hooks/use-ui-text'
import type { KeyPointsProps } from '@/lib/course/types'

/** The short list a reader should be able to repeat after the section. */
export const KeyPoints = ({ title, items }: KeyPointsProps) => {
  const text = useUiText()

  return (
    <aside className='max-w-[68ch] rounded-3xl bg-card px-5 py-4 ring-1 ring-foreground/5 dark:ring-foreground/10'>
      <p className='mb-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase'>
        {title ?? text.keyPoints}
      </p>
      <ul className='flex flex-col gap-2.5 text-[0.95rem] leading-6'>
        {items.map((item) => (
          <li key={item} className='flex gap-2.5'>
            <HugeiconsIcon
              icon={Tick02Icon}
              strokeWidth={2.5}
              className='mt-1 size-3.5 shrink-0 text-bull'
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}
