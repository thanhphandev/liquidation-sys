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

const RelatedProducts = ({ currentProductId, categorySlugs, limit = 5 }: RelatedProductsProps) => {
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
    <section className="mt-10">
      <div className="flex justify-between items-center mb-5 sm:mb-6">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 rounded-full bg-rose-600 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Sản Phẩm Liên Quan</h2>
        </div>
        {isError && (
          <Button variant="outline" onClick={() => refetch()} className="flex items-center gap-2 rounded-xl">
            <RefreshCw size={16} /> Thử lại
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {Array.from({ length: limit }).map((_, i) => (
            <Skeleton key={i} className="h-72 sm:h-80 w-full rounded-2xl" />
          ))}
        </div>
      ) : isError ? (
        <p className="text-rose-600 text-sm">Không thể tải sản phẩm liên quan.</p>
      ) : relatedProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {relatedProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-slate-500 text-sm">Không có sản phẩm liên quan.</p>
      )}
    </section>
  )
}

export default RelatedProducts
