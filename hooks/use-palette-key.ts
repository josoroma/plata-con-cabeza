import { useSyncExternalStore } from 'react'

import {
  readPaletteKey,
  readServerPaletteKey,
  subscribePalette,
} from '@/lib/charts/palette'

/** "dark" or "light"; changes once the theme class has been applied. */
export const usePaletteKey = () =>
  useSyncExternalStore(subscribePalette, readPaletteKey, readServerPaletteKey)
