import { useState } from 'react'

import type { ProductId } from '@/app/(es)/costa-rica/types'
import {
  buildProductChips,
  findProduct,
  productFacts,
} from '@/app/(es)/costa-rica/utils'

/** Pick a product, see who supervises it, what protects it and where to check. */
export const useRegulatorExplorer = () => {
  const [activeId, setActiveId] = useState<ProductId>('cdp')
  const product = findProduct(activeId)

  return {
    chips: buildProductChips(activeId, setActiveId),
    product,
    facts: productFacts(product),
  }
}
