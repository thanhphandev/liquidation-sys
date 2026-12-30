'use client'

import type { IFilterOptions, IProductDetails } from '@/types'
import React, { useState, useEffect } from 'react'
import CategoryFilter from '../categories/category-filter'
import ProductCard from './product-card'
import { PackageSearch } from 'lucide-react'

interface SearchProductFilterProps {
  initialProducts: IProductDetails[]
  query: string
}

const SearchProductFilter = ({ initialProducts, query = '' }: SearchProductFilterProps) => {
  const [filteredProducts, setFilteredProducts] = useState<IProductDetails[]>(initialProducts)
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

  useEffect(() => {
    const filtered = applyFilters(initialProducts, filters)
    setFilteredProducts(filtered)
  }, [query, initialProducts, filters])

  const handleFilterChange = (newFilters: IFilterOptions) => {
    setFilters(newFilters)
    setFilteredProducts(applyFilters(initialProducts, newFilters))
  }

  return (
    <div>
      <CategoryFilter onFilterChange={handleFilterChange} />

      <div className="mb-4 text-sm text-slate-500">
        Tìm thấy <span className="font-semibold text-slate-800">{filteredProducts.length}</span> sản phẩm
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)
        ) : (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center bg-white rounded-2xl border border-slate-200/80">
            <PackageSearch className="size-12 text-slate-300 mb-3" />
            <p className="text-slate-600 font-medium">Không tìm thấy sản phẩm phù hợp.</p>
            <p className="text-slate-400 text-sm mt-1">Thử tìm với từ khóa khác hoặc điều chỉnh bộ lọc.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchProductFilter
