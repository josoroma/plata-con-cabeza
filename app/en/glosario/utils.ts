import { formatNumber } from '@/lib/format-en/utils'

export const termSummary = (shown: number, total: number) =>
  shown === total
    ? `${formatNumber(total)} terms`
    : `${formatNumber(shown)} of ${formatNumber(total)} terms`
