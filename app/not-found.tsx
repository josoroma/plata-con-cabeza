import type { Metadata } from 'next'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Página no encontrada',
}

const NotFoundPage = () => (
  <div className='flex max-w-xl flex-col gap-4 py-24'>
    <p className='font-mono text-xs tracking-widest text-signal uppercase'>
      Error 404
    </p>
    <h1 className='font-heading text-4xl font-semibold tracking-tight'>
      Esta página no existe
    </h1>
    <p className='text-lg leading-8 text-muted-foreground'>
      Puede que la dirección tenga un error o que la página haya cambiado de
      nombre. Todas las lecciones están en la página de inicio y en el menú.
    </p>
    <div className='mt-2 flex flex-wrap gap-3'>
      <Link href='/' className={buttonVariants({ size: 'lg' })}>
        Ir al inicio
      </Link>
      <Link
        href='/glosario'
        className={buttonVariants({ variant: 'outline', size: 'lg' })}
      >
        Abrir el glosario
      </Link>
    </div>
  </div>
)

export default NotFoundPage
