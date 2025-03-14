'use client'

import { useState } from 'react'
import ProductCard from '@/components/products/product-card'
import React from 'react'
import type { ProductType } from '@/models/product.model'

interface ProductGridProps {
  products: ProductType[]
  initialItemsCount?: number
  loadMoreCount?: number
}

const ProductGrid = ({ 
  products, 
  initialItemsCount = 10, 
  loadMoreCount = 10 
}: ProductGridProps) => {
  const [visibleProducts, setVisibleProducts] = useState(initialItemsCount)
  const [isLoading, setIsLoading] = useState(false)
  
  const handleLoadMore = () => {
    setIsLoading(true)
    
    setTimeout(() => {
      setVisibleProducts(prev => Math.min(prev + loadMoreCount, products.length))
      setIsLoading(false)
    }, 600)
  }
  
  const currentProducts = products.slice(0, visibleProducts)
  const hasMoreProducts = visibleProducts < products.length
  
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {currentProducts.map(product => (
          <ProductCard key={product._id} product={product}/>
        ))}
      </div>
      
      {hasMoreProducts && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleLoadMore}
            disabled={isLoading}
            className="flex items-center justify-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors duration-300 disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang tải...
              </>
            ) : (
              <>
                Xem thêm sản phẩm
                <span className="text-sm ml-2">
                  ({products.length - visibleProducts} sản phẩm khác)
                </span>
              </>
            )}
          </button>
        </div>
      )}
      
      {!hasMoreProducts && products.length > initialItemsCount && (
        <div className="text-center text-gray-500 mt-6">
          Đã hiển thị tất cả {products.length} sản phẩm
        </div>
      )}
    </div>
  )
}

export default ProductGrid