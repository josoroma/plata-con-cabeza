import { useLocale } from '@/hooks/use-locale'
import { uiText } from '@/lib/i18n/utils'

/** The shared kit's fixed words in the reader's language. */
export const useUiText = () => uiText(useLocale())
