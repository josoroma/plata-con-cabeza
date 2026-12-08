import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import Link from 'next/link'

import { HomeResume } from '@/app/(es)/components/home-resume'
import { Reveal } from '@/components/lesson/reveal'
import { buttonVariants } from '@/components/ui/button'
import { COURSE_TITLE } from '@/lib/course/constants'

export const HomeHero = () => (
  <header className='pt-14 pb-10 sm:pt-20'>
    <Reveal trigger='load'>
      <p className='font-mono text-xs tracking-widest text-signal uppercase'>
        Curso interactivo · Costa Rica
      </p>
      <h1 className='mt-4 font-heading text-5xl font-semibold tracking-tight text-balance sm:text-7xl'>
        {COURSE_TITLE}
      </h1>
      <p className='mt-6 max-w-[58ch] text-lg leading-8 text-pretty text-muted-foreground sm:text-xl sm:leading-9'>
        Diecisiete lecciones para entender en qué se puede invertir desde Costa
        Rica, cuánto cuesta cada opción y qué puede salir mal, hasta cómo se
        prueba y se automatiza una estrategia con bots e inteligencia
        artificial. Cada lección trae simuladores para probar las ideas antes de
        arriesgar un colón.
      </p>
      <div className='mt-8 flex flex-wrap items-center gap-3'>
        <Link href='/fundamentos' className={buttonVariants({ size: 'lg' })}>
          Empezar por la lección 1
          <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} />
        </Link>
        <Link
          href='#lecciones'
          className={buttonVariants({ variant: 'outline', size: 'lg' })}
        >
          Ver las lecciones
        </Link>
      </div>
      <HomeResume />
    </Reveal>
  </header>
)
