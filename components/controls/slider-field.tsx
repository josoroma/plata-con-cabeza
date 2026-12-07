import { Slider } from '@/components/ui/slider'
import type { SliderFieldProps } from '@/lib/controls/types'

/** A labelled slider with its current value shown on the right. */
export const SliderField = ({
  label,
  display,
  value,
  min,
  max,
  step,
  onChange,
}: SliderFieldProps) => (
  <label className='flex flex-col gap-2'>
    <span className='flex items-baseline justify-between gap-3 text-sm'>
      <span className='text-muted-foreground'>{label}</span>
      <span className='font-mono text-foreground tabular-nums'>{display}</span>
    </span>
    <Slider
      aria-label={label}
      min={min}
      max={max}
      step={step}
      value={[value]}
      onValueChange={onChange}
    />
  </label>
)
