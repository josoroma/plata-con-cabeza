import { usePathname } from 'next/navigation'

import { languageLinks, uiText } from '@/lib/i18n/utils'

/** Links to this page in each language, with the current one marked. */
export const useLanguageSwitch = () => {
  const pathname = usePathname()
  const links = languageLinks(pathname)
  const current = links.find((link) => link.isActive)

  return {
    links,
    label: uiText(current?.locale ?? 'es').language,
  }
}
