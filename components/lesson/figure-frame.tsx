'use client'

import { useUiText } from '@/hooks/use-ui-text'
import type { FigureFrameProps } from '@/lib/course/types'
import { cn } from '@/lib/utils'

/** The card around every chart, table and simulator. */
export const FigureFrame = ({
  title,
  kind,
  caption,
  children,
  className,
}: FigureFrameProps) => {
  const text = useUiText()

  return (
    <figure
      className={cn(
        'overflow-hidden rounded-4xl bg-card text-card-foreground shadow-md ring-1 ring-foreground/5 dark:ring-foreground/10',
        className,
      )}
    >
      <header className='px-5 pt-4 pb-3'>
        <p className='font-mono text-[11px] tracking-widest text-signal uppercase'>
          {kind ?? text.figureKind}
        </p>
        <p className='mt-1 font-heading text-base font-semibold tracking-tight text-balance'>
          {title}
        </p>
      </header>
      {children}
      {caption && (
        <figcaption className='border-t px-5 py-3.5 text-sm leading-6 text-muted-foreground'>
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
