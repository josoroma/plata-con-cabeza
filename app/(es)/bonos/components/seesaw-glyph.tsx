'use client'

import { motion } from 'motion/react'

import {
  PRICE_TONE_STYLES,
  SEESAW_END_RADIUS,
  SEESAW_FULCRUM,
  SEESAW_GROUND,
  SEESAW_HEIGHT,
  SEESAW_PIVOT_TEXT_Y,
  SEESAW_PIVOT_X,
  SEESAW_WIDTH,
} from '@/app/(es)/bonos/constants'
import type { SeesawGlyphProps } from '@/app/(es)/bonos/types'
import { SPRING } from '@/lib/motion/constants'

/** Market yield on one end, price on the other, the coupon as the pivot. */
export const SeesawGlyph = ({ geometry, label }: SeesawGlyphProps) => (
  <svg
    role='img'
    aria-label={label}
    viewBox={`0 0 ${SEESAW_WIDTH} ${SEESAW_HEIGHT}`}
    className='mx-auto h-auto w-full max-w-80'
  >
    <line
      x1={SEESAW_GROUND.x1}
      x2={SEESAW_GROUND.x2}
      y1={SEESAW_GROUND.y}
      y2={SEESAW_GROUND.y}
      strokeWidth={2}
      className='stroke-border'
    />
    <polygon points={SEESAW_FULCRUM} className='fill-muted' />
    <motion.line
      initial={false}
      animate={{
        x1: geometry.rateX,
        y1: geometry.rateY,
        x2: geometry.priceX,
        y2: geometry.priceY,
      }}
      transition={SPRING}
      strokeWidth={4}
      strokeLinecap='round'
      className='stroke-foreground/70'
    />
    <motion.circle
      r={SEESAW_END_RADIUS}
      initial={false}
      animate={{ cx: geometry.rateX, cy: geometry.rateY }}
      transition={SPRING}
      className='fill-signal'
    />
    <motion.circle
      r={SEESAW_END_RADIUS}
      initial={false}
      animate={{ cx: geometry.priceX, cy: geometry.priceY }}
      transition={SPRING}
      className={PRICE_TONE_STYLES[geometry.tone]}
    />
    <motion.text
      textAnchor='middle'
      initial={false}
      animate={{ x: geometry.rateX, y: geometry.rateLabelY }}
      transition={SPRING}
      className='fill-foreground font-mono text-[11px]'
    >
      {geometry.rateText}
    </motion.text>
    <motion.text
      textAnchor='middle'
      initial={false}
      animate={{ x: geometry.priceX, y: geometry.priceLabelY }}
      transition={SPRING}
      className='fill-foreground font-mono text-[11px]'
    >
      {geometry.priceText}
    </motion.text>
    <text
      x={SEESAW_PIVOT_X}
      y={SEESAW_PIVOT_TEXT_Y}
      textAnchor='middle'
      className='fill-muted-foreground font-mono text-[10.5px]'
    >
      {geometry.pivotText}
    </text>
  </svg>
)
