'use client'

import { useQuery } from '@tanstack/react-query'
import { getRelatedProducts } from '@/actions/products.action'
import { IProductDetails } from '@/types'
import ProductCard from './product-card'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

interface RelatedProductsProps {
  currentProductId: string
  categorySlugs: string[]
  limit?: number
}

const RelatedProducts = ({ currentProductId, categorySlugs, limit = 4 }: RelatedProductsProps) => {
  const {
    data: relatedProducts = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<IProductDetails[]>({
    queryKey: ['related-products', currentProductId, categorySlugs, limit],
    queryFn: async () => {
      if (!categorySlugs || categorySlugs.length === 0) return []
      return await getRelatedProducts({
        categorySlugs,
        excludeProductId: currentProductId,
        limit,
      })
    },
    enabled: categorySlugs.length > 0,
  })

  return (
    <div className="mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Sản Phẩm Liên Quan</h2>
        {isError && (
          <Button variant="outline" onClick={() => refetch()} className="flex items-center gap-2">
            <RefreshCw size={16} /> Thử lại
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: limit }).map((_, i) => (
            <Skeleton key={i} className="h-80 w-full rounded-lg" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-red-500">Không thể tải sản phẩm liên quan.</p>
      ) : relatedProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {relatedProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Không có sản phẩm liên quan.</p>
      )}
    </div>
  )
}

export default RelatedProducts
