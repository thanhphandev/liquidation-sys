'use client'

import React, { useState } from 'react'
import ProductCard from '@/components/products/product-card'
import { getProductsByCategory } from '@/actions/products.action'
import { IProductDetails } from '@/types'
import { Button } from '@/components/ui/button'
import { ArrowRight, Loader2 } from 'lucide-react'
import { CategoryType } from '@/models/category.model'
import Link from 'next/link'

interface CategoryProductListProps {
  category: CategoryType
  initialProducts: IProductDetails[]
  total: number
}

const CategoryProductList: React.FC<CategoryProductListProps> = ({
  category,
  initialProducts,
  total,
}) => {
  const [products, setProducts] = useState<IProductDetails[]>(initialProducts)
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const loadMore = async () => {
    if (isLoading || products.length >= total) return
    setIsLoading(true)
    try {
      const nextPage = currentPage + 1
      const { products: newProducts } = await getProductsByCategory(
        category?.slug || '',
        nextPage,
        10
      )
      setProducts((prev) => [...prev, ...newProducts])
      setCurrentPage(nextPage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-1.5 h-7 rounded-full bg-rose-600 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight truncate">
            {category.name}
          </h2>
        </div>

        <Link
          href={`/category/${category.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-rose-600 transition-colors shrink-0 group"
        >
          <span>Xem tất cả</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Grid responsive: 2 cột mobile -> 3 -> 4 -> 5 desktop */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {/* Nút "Xem thêm" */}
      {products.length < total && (
        <div className="flex justify-center pt-6 sm:pt-8">
          <Button
            onClick={loadMore}
            disabled={isLoading}
            variant="outline"
            size="lg"
            className="rounded-full px-7 border-slate-300 text-slate-700 hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200 shadow-2xs cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Đang tải...
              </>
            ) : (
              <span className="font-semibold">
                Xem thêm ({total - products.length} sản phẩm)
              </span>
            )}
          </Button>
        </div>
      )}
    </section>
  )
}

export default CategoryProductList
