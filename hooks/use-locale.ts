import { usePathname } from 'next/navigation'

import { localeFromPath } from '@/lib/i18n/utils'

/** The edition the reader is in, read from the route (/en is English). */
export const useLocale = () => localeFromPath(usePathname())
