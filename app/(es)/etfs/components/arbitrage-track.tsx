'use client'

import { motion } from 'motion/react'

import {
  TRACK_BAND_HEIGHT,
  TRACK_HEIGHT,
  TRACK_WIDTH,
} from '@/app/(es)/etfs/constants'
import type { ArbitrageTrackProps } from '@/app/(es)/etfs/types'
import { SPRING } from '@/lib/motion/constants'

/**
 * The ETF price as a dot on a line centred on the basket value. The shaded
 * band is the cost of arbitrage: inside it, closing the gap earns nothing.
 */
export const ArbitrageTrack = ({ geometry, label }: ArbitrageTrackProps) => (
  <svg
    role='img'
    aria-label={label}
    viewBox={`0 0 ${TRACK_WIDTH} ${TRACK_HEIGHT}`}
    className='mx-auto h-auto w-full max-w-xl'
  >
    <motion.rect
      y={geometry.axisY - TRACK_BAND_HEIGHT / 2}
      height={TRACK_BAND_HEIGHT}
      rx={6}
      initial={false}
      animate={{ x: geometry.bandX, width: geometry.bandWidth }}
      transition={SPRING}
      className='fill-muted-foreground/15'
    />
    <line
      x1={geometry.axisStart}
      x2={geometry.axisEnd}
      y1={geometry.axisY}
      y2={geometry.axisY}
      strokeWidth={1.5}
      className='stroke-muted-foreground/60'
    />
    <line
      x1={geometry.navX}
      x2={geometry.navX}
      y1={geometry.axisY - 22}
      y2={geometry.axisY + 22}
      strokeWidth={2}
      strokeLinecap='round'
      className='stroke-foreground'
    />
    {geometry.trail.map((dot) => (
      <circle
        key={dot.id}
        cx={dot.x}
        cy={geometry.axisY}
        r={3.5}
        className='fill-signal/35'
      />
    ))}
    <motion.circle
      cy={geometry.axisY}
      r={8}
      initial={false}
      animate={{ cx: geometry.priceX }}
      transition={SPRING}
      className='fill-signal'
    />
    <motion.text
      y={geometry.axisY - 18}
      textAnchor='middle'
      initial={false}
      animate={{ x: geometry.priceX }}
      transition={SPRING}
      className='fill-foreground font-mono text-[11px]'
    >
      {geometry.priceText}
    </motion.text>
    {geometry.marks.map((mark) => (
      <text
        key={mark.id}
        x={mark.x}
        y={mark.y}
        textAnchor={mark.anchor}
        className='fill-muted-foreground font-mono text-[10.5px]'
      >
        {mark.text}
      </text>
    ))}
  </svg>
)
