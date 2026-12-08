import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { HomeResume } from '@/app/en/components/home-resume'
import { Reveal } from '@/components/lesson/reveal'
import { buttonVariants } from '@/components/ui/button'
import { COURSE_TITLE } from '@/lib/course/constants'

export const HomeHero = () => (
  <header className='pt-14 pb-10 sm:pt-20'>
    <Reveal trigger='load'>
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        Interactive course · Costa Rica
      </p>
      <h1 className='mt-4 font-heading text-5xl font-semibold tracking-tight text-balance sm:text-7xl'>
        {COURSE_TITLE}
      </h1>
      <p className='mt-6 max-w-[58ch] text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9'>
        Seventeen lessons on what you can invest in from Costa Rica, what each
        option costs and what can go wrong, all the way to how a strategy is
        tested and automated with bots and artificial intelligence. Every lesson
        has simulators to try the ideas before you risk a single colón.
      </p>
      <div className='mt-8 flex flex-wrap items-center gap-3'>
        <Link href='/en/fundamentos' className={buttonVariants({ size: 'lg' })}>
          Start with lesson 1
          <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
        </Link>
        <Link
          href='#lecciones'
          className={buttonVariants({ variant: 'outline', size: 'lg' })}
        >
          See the lessons
        </Link>
      </div>
      <HomeResume />
    </Reveal>
  </header>
)
