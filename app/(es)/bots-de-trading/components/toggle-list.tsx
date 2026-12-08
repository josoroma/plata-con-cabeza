import type { ToggleListProps } from '@/app/(es)/bots-de-trading/types'

/** Independent on/off switches, each with a one-line hint. */
export const ToggleList = ({ label, items }: ToggleListProps) => (
  <fieldset className='px-5 pb-4'>
    <legend className='sr-only'>{label}</legend>
    <ul className='grid gap-2 sm:grid-cols-2'>
      {items.map((item) => (
        <li key={item.id}>
          <label className='flex h-full cursor-pointer gap-3 rounded-2xl px-4 py-3 ring-1 ring-foreground/10 transition-colors hover:bg-accent has-checked:bg-signal/10 has-checked:ring-signal/50 has-focus-visible:ring-2 has-focus-visible:ring-ring'>
            <input
              type='checkbox'
              checked={item.isChecked}
              onChange={item.onToggle}
              className='mt-1 size-4 shrink-0 accent-signal'
            />
            <span className='flex min-w-0 flex-col gap-0.5'>
              <span className='text-sm leading-6 font-medium'>
                {item.label}
              </span>
              <span className='text-xs leading-5 text-muted-foreground'>
                {item.hint}
              </span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  </fieldset>
)
