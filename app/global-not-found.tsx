import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Link from 'next/link'

import '@/app/globals.css'
import { Providers } from '@/components/layout/providers'
import { buttonVariants } from '@/components/ui/button'
import { COURSE_TITLE } from '@/lib/course/constants'
import { HTML_LANG } from '@/lib/i18n/constants'
import { cn } from '@/lib/utils'

const fontSans = Geist({ subsets: ['latin'], variable: '--font-sans' })
const fontMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })

export const metadata: Metadata = {
  title: `Página no encontrada · Page not found · ${COURSE_TITLE}`,
}

// Each edition has its own root layout, so an unmatched URL in either one
// lands here (GitHub Pages serves it as 404.html). It speaks both languages.
const GlobalNotFound = () => (
  <html
    lang={HTML_LANG.es}
    suppressHydrationWarning
    className={cn(
      'font-sans antialiased',
      fontSans.variable,
      fontMono.variable,
    )}
  >
    <body>
      <Providers>
        <main className='mx-auto grid max-w-5xl gap-14 px-5 py-24 sm:px-8 md:grid-cols-2'>
          <div className='flex flex-col gap-4'>
            <p className='font-mono text-xs tracking-widest text-signal uppercase'>
              Error 404
            </p>
            <h1 className='font-heading text-4xl font-semibold tracking-tight'>
              Esta página no existe
            </h1>
            <p className='text-lg leading-8 text-muted-foreground'>
              Puede que la dirección tenga un error o que la página haya
              cambiado de nombre. Todas las lecciones están en la página de
              inicio y en el menú.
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
          <div lang={HTML_LANG.en} className='flex flex-col gap-4'>
            <p className='font-mono text-xs tracking-widest text-signal uppercase'>
              Error 404
            </p>
            <h2 className='font-heading text-4xl font-semibold tracking-tight'>
              This page does not exist
            </h2>
            <p className='text-lg leading-8 text-muted-foreground'>
              The address may have a typo, or the page may have been renamed.
              Every lesson is on the home page and in the menu.
            </p>
            <div className='mt-2 flex flex-wrap gap-3'>
              <Link href='/en' className={buttonVariants({ size: 'lg' })}>
                Go to the home page
              </Link>
              <Link
                href='/en/glosario'
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                Open the glossary
              </Link>
            </div>
          </div>
        </main>
      </Providers>
    </body>
  </html>
)

export default GlobalNotFound
