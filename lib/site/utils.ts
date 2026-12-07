import { BASE_PATH } from '@/lib/site/constants'

/** Prefixes a root-relative path for fetch() and plain <a> links. next/link adds it on its own. */
export const withBasePath = (path: string) => `${BASE_PATH}${path}`
