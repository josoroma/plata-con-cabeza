import { Reveal } from '@/components/lesson/reveal'
import type { PageHeroProps } from '@/lib/course/types'

/** The header of a reference page such as /fuentes or /glosario. */
export const PageHero = ({ eyebrow, title, summary }: PageHeroProps) => (
  <header className='pt-12 pb-10 sm:pt-16'>
    <Reveal trigger='load'>
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        {eyebrow}
      </p>
      <h1 className='mt-3 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {title}
      </h1>
      <p className='mt-4 max-w-[62ch] text-lg leading-8 text-pretty text-muted-foreground'>
        {summary}
      </p>
    </Reveal>
  </header>
)
