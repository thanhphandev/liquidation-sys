'use client'

import type { IFilterOptions, IProductDetails } from '@/types'
import React, { useState, useEffect } from 'react'
import CategoryFilter from '../categories/category-filter'
import ProductCard from './product-card'

interface SearchProductFilterProps {
  initialProducts: IProductDetails[]
  query: string
}

const SearchProductFilter = ({ initialProducts, query = "" }: SearchProductFilterProps) => {
  const [filteredProducts, setFilteredProducts] = useState<IProductDetails[]>(initialProducts)
  const [filters, setFilters] = useState<IFilterOptions | null>(null)

  useEffect(() => {
    const filtered = applyFilters(initialProducts, filters)
    setFilteredProducts(filtered)
  }, [query, initialProducts, filters])

  const applyFilters = (productsToFilter: IProductDetails[], filterOptions: IFilterOptions | null) => {
    if (!filterOptions) return productsToFilter

    let filtered = [...productsToFilter]

    if (filterOptions.price.min) {
      filtered = filtered.filter(product => product.price >= parseInt(filterOptions.price.min))
    }
    if (filterOptions.price.max) {
      filtered = filtered.filter(product => product.price <= parseInt(filterOptions.price.max))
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
    setFilteredProducts(applyFilters(initialProducts, newFilters))
  }

  return (
    <div className="container mx-auto px-4">
      <CategoryFilter onFilterChange={handleFilterChange} />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)
        ) : (
          <div className="col-span-full py-10 text-center text-gray-500">
            Không tìm thấy sản phẩm phù hợp.
          </div>
        )}
      </div>


    </div>
  )
}

export default SearchProductFilter