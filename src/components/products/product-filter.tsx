'use client'

import type { IFilterOptions, IProductDetails } from '@/types'
import React, { useState } from 'react'
import CategoryFilter from '../categories/category-filter'
import ProductCard from './product-card'
import { getProductsByCategoryAndSubcategory } from '@/actions/products.action'
import { Loader2, PackageSearch } from 'lucide-react'

interface ProductFilterProps {
  initialProducts: IProductDetails[]
  total: number
  categorySlug: string
  subcategorySlug?: string
}

const ProductFilter = ({ initialProducts, total, categorySlug, subcategorySlug }: ProductFilterProps) => {
  const [products, setProducts] = useState<IProductDetails[]>(initialProducts)
  const [filteredProducts, setFilteredProducts] = useState<IProductDetails[]>(initialProducts)
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const itemsPerPage = 30
  const [filters, setFilters] = useState<IFilterOptions | null>(null)

  const applyFilters = (productsToFilter: IProductDetails[], filterOptions: IFilterOptions | null) => {
    if (!filterOptions) return productsToFilter

    let filtered = [...productsToFilter]

    if (filterOptions.price.min) {
      filtered = filtered.filter((product) => product.price >= parseInt(filterOptions.price.min, 10))
    }
    if (filterOptions.price.max) {
      filtered = filtered.filter((product) => product.price <= parseInt(filterOptions.price.max, 10))
    }

    switch (filterOptions.sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        break
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
    }

    return filtered
  }

  const handleFilterChange = (newFilters: IFilterOptions) => {
    setFilters(newFilters)
    setFilteredProducts(applyFilters(products, newFilters))
  }

  const loadMoreProducts = async () => {
    if (isLoading) return
    setIsLoading(true)

    try {
      const nextPage = currentPage + 1
      const { products: newProducts } = await getProductsByCategoryAndSubcategory(
        categorySlug,
        subcategorySlug,
        nextPage,
        itemsPerPage
      )

      const updatedProducts = [...products, ...newProducts]
      setProducts(updatedProducts)

      const updatedFilteredProducts = filters
        ? applyFilters(updatedProducts, filters)
        : updatedProducts

      setFilteredProducts(updatedFilteredProducts)
      setCurrentPage(nextPage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <CategoryFilter onFilterChange={handleFilterChange} />

      <div className="mb-4 text-sm text-slate-500">
        Hiển thị <span className="font-semibold text-slate-800">{filteredProducts.length}</span> /{' '}
        <span className="font-semibold text-slate-800">{total}</span> sản phẩm
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)
        ) : (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200/80">
            <PackageSearch className="size-12 text-slate-300 mb-3" />
            <p className="text-slate-600 font-medium">Không tìm thấy sản phẩm phù hợp.</p>
            <p className="text-slate-400 text-sm mt-1">Thử thay đổi bộ lọc giá hoặc xem danh mục khác.</p>
          </div>
        )}
      </div>

      {products.length < total && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={loadMoreProducts}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full border border-slate-300 bg-white text-slate-700 font-semibold text-sm hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200 shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                <span>Đang tải...</span>
              </>
            ) : (
              <span>Tải thêm sản phẩm ({total - products.length})</span>
            )}
          </button>
        </div>
      )}
    </div>
  )
}

export default ProductFilter
