'use client'

import { useState } from 'react'
import ProductCard from '@/components/products/product-card'
import React from 'react'
import type { IProductDetails } from '@/types'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ProductGridProps {
  products: IProductDetails[]
  title?: string
  viewAllLink?: string
  viewAllText?: string
  loadMoreCount?: number
  initialVisibleCount?: number
  fetchMoreFn?: (skip: number, limit: number) => Promise<IProductDetails[]>
  categoryId?: string
}

const ProductGrid = ({ 
  products: initialProducts = [],
  title,
  viewAllLink,
  viewAllText = "Xem tất cả",
  loadMoreCount = 6,
  initialVisibleCount = 10,
  fetchMoreFn,
  categoryId
}: ProductGridProps) => {
  const [products, setProducts] = useState<IProductDetails[]>(initialProducts)
  const [visibleCount, setVisibleCount] = useState(Math.min(initialVisibleCount, initialProducts.length))
  const [isLoading, setIsLoading] = useState(false)
  const [allLoaded, setAllLoaded] = useState(initialProducts.length <= initialVisibleCount)
  
  const handleLoadMore = async () => {
    setIsLoading(true)
    
    try {
      if (fetchMoreFn && categoryId) {
        // Fetch more products using the provided function
        const moreProducts = await fetchMoreFn(visibleCount, loadMoreCount)
        
        if (moreProducts && moreProducts.length > 0) {
          setProducts(prevProducts => [...prevProducts, ...moreProducts])
          setVisibleCount(prevCount => prevCount + moreProducts.length)
          
          // Check if we've loaded all available products
          if (moreProducts.length < loadMoreCount) {
            setAllLoaded(true)
          }
        } else {
          setAllLoaded(true)
        }
      } else {
        // Client-side pagination with existing products
        const newVisibleCount = Math.min(visibleCount + loadMoreCount, products.length)
        setVisibleCount(newVisibleCount)
        
        if (newVisibleCount >= products.length) {
          setAllLoaded(true)
        }
      }
    } catch (error) {
      console.error("Error loading more products:", error)
    } finally {
      setIsLoading(false)
    }
  }
  
  const currentProducts = products.slice(0, visibleCount)
  const hasMoreProducts = !allLoaded
  
  if (products.length === 0) {
    return (
      <p className="text-center py-8 text-gray-500">Không có sản phẩm.</p>
    )
  }
  
  return (
    <div className="space-y-3">
      {title && (
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
          {viewAllLink && (
            <Link href={viewAllLink} className="flex items-center text-primary hover:text-primary-dark">
              <span className="text-sm">{viewAllText}</span>
              <ArrowRight className="ml-2" size={16} />
            </Link>
          )}
        </div>
      )}
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {currentProducts.map(product => (
          <ProductCard key={product._id} product={product} />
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
                  {fetchMoreFn ? "" : `(${products.length - visibleCount} sản phẩm khác)`}
                </span>
              </>
            )}
          </button>
        </div>
      )}
      
      {!hasMoreProducts && products.length > initialVisibleCount && (
        <div className="text-center text-gray-500 mt-6">
          Đã hiển thị tất cả {products.length} sản phẩm
        </div>
      )}
    </div>
  )
}

export default ProductGrid