'use client'

import { motion } from 'motion/react'

import { GLYPH_HEIGHT, GLYPH_WIDTH } from '@/app/(es)/velas/constants'
import type { CandleGlyphProps } from '@/app/(es)/velas/types'
import { SPRING } from '@/lib/motion/constants'
import { cn } from '@/lib/utils'

/** One large candle that follows the builder's sliders. */
export const CandleGlyph = ({ geometry, label }: CandleGlyphProps) => (
  <svg
    role='img'
    aria-label={label}
    viewBox={`0 0 ${GLYPH_WIDTH} ${GLYPH_HEIGHT}`}
    className='mx-auto h-auto w-full max-w-72'
  >
    <motion.line
      x1={geometry.centerX}
      x2={geometry.centerX}
      initial={false}
      animate={{ y1: geometry.highY, y2: geometry.lowY }}
      transition={SPRING}
      strokeWidth={3}
      strokeLinecap='round'
      className={cn(geometry.isUp ? 'stroke-bull' : 'stroke-bear')}
    />
    <motion.rect
      x={geometry.bodyX}
      width={geometry.bodyWidth}
      rx={4}
      initial={false}
      animate={{ y: geometry.bodyY, height: geometry.bodyHeight }}
      transition={SPRING}
      className={cn(geometry.isUp ? 'fill-bull' : 'fill-bear')}
    />
    {geometry.labels.map((item) => (
      <motion.text
        key={item.id}
        x={item.x}
        textAnchor={item.anchor}
        initial={false}
        animate={{ y: item.y }}
        transition={SPRING}
        className='fill-muted-foreground font-mono text-[10.5px]'
      >
        {item.text}
      </motion.text>
    ))}
  </svg>
)
