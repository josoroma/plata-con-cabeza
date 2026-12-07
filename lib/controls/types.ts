import type { ChangeEvent, ReactNode } from 'react'

import type { ValueFormat } from '@/lib/format/types'

/** Describes one slider of a simulator. Keep these in the route's constants.ts. */
export type SliderDefinition<Id extends string = string> = {
  id: Id
  label: string
  min: number
  max: number
  step: number
  initial: number
  /** How the current value is printed next to the label. */
  format: ValueFormat
}

export type SliderValue = number | readonly number[]

export type SliderFieldProps = {
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
  onChange: (value: SliderValue) => void
}

export type StatTone = 'default' | 'good' | 'bad' | 'accent'

export type StatItem = {
  id: string
  label: string
  value: string
  hint?: string
  tone?: StatTone
}

export type StatProps = Omit<StatItem, 'id'>

export type StatRowProps = {
  stats: StatItem[]
  className?: string
}

export type ChoiceOption<Value extends string = string> = {
  value: Value
  label: string
}

export type ChoiceFieldProps = {
  /** Read by assistive tech; not shown. */
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (next: string[]) => void
}

export type ControlGridProps = {
  children: ReactNode
  className?: string
}

export type ReadingProps = {
  children: ReactNode
}

export type SearchFieldProps = {
  /** Read by assistive tech; the placeholder shows what to type. */
  label: string
  placeholder: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

export type SelectFieldProps = {
  /** Read by assistive tech; not shown. */
  label: string
  options: ChoiceOption[]
  value: string
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void
}
