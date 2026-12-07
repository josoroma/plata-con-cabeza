export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** For shapes that follow a slider: quick, with no overshoot. */
export const SPRING = { type: 'spring', stiffness: 320, damping: 32 } as const
