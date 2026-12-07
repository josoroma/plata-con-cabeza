'use client'

import { MotionConfig } from 'motion/react'
import { ThemeProvider } from 'next-themes'

import type { ChildrenProps } from '@/lib/course/types'

export const Providers = ({ children }: ChildrenProps) => (
  <ThemeProvider
    attribute='class'
    defaultTheme='dark'
    enableSystem={false}
    disableTransitionOnChange
  >
    <MotionConfig reducedMotion='user'>{children}</MotionConfig>
  </ThemeProvider>
)
