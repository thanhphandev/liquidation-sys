'use client'

import { getProductsByCategories } from '@/actions/products.action'
import { IProductDetails } from '@/types'
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import ProductCard from './product-card'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

interface RelatedProductsProps {
  currentProductId: string
  categorySlug: string[]
  limit?: number
}

const RelatedProducts = ({ currentProductId, categorySlug, limit = 4 }: RelatedProductsProps) => {
  const [relatedProducts, setRelatedProducts] = useState<IProductDetails[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRelatedProducts = useCallback(async () => {
    if (!categorySlug) return

    setIsLoading(true)
    setError(null)

    try {
      const { products } = await getProductsByCategories(categorySlug, 1, 4);
      setRelatedProducts(products)
    } catch (error) {
      console.error("Failed to fetch related products", error)
      setError("Không thể tải sản phẩm liên quan. Vui lòng thử lại.")
    } finally {
      setIsLoading(false)
    }
  }, [categorySlug])

  useEffect(() => {
    fetchRelatedProducts()
  }, [fetchRelatedProducts])

  const filteredProducts = useMemo(() =>
    relatedProducts.filter(product =>
      product._id !== currentProductId
    ), [relatedProducts, currentProductId]
  )

  const handleRetry = () => {
    fetchRelatedProducts()
  }

  return (
    <div className="mt-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Sản Phẩm Liên Quan</h2>
        {error && (
          <Button variant="outline" onClick={handleRetry} className="flex items-center gap-2">
            <RefreshCw size={16} /> Thử lại
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: limit }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full rounded-lg" />
          ))}
        </div>
      ) : error ? (
        <p className="text-red-500">Không thể tải sản phẩm liên quan.</p>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map(product => (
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
