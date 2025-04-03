'use client'

import type { IFilterOptions, IProductDetails } from '@/types'
import React, { useState } from 'react'
import CategoryFilter from '../categories/category-filter'
import ProductCard from './product-card'
import { getProductsByCategoryAndSubcategory } from '@/actions/products.action'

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
    setFilteredProducts(applyFilters(products, newFilters))
  }

  const loadMoreProducts = async () => {
    if (isLoading) return
    setIsLoading(true)

    const nextPage = currentPage + 1
    const { products: newProducts } = await getProductsByCategoryAndSubcategory(categorySlug, subcategorySlug, nextPage, itemsPerPage)

    const updatedProducts = [...products, ...newProducts]
    setProducts(updatedProducts)

    const updatedFilteredProducts = filters
      ? [...filteredProducts, ...applyFilters(newProducts, filters)]
      : updatedProducts

    setFilteredProducts(updatedFilteredProducts)
    setCurrentPage(nextPage)
    setIsLoading(false)
  }

  return (
    <div className="container mx-auto px-4">
      <CategoryFilter onFilterChange={handleFilterChange} />

      <div className="mb-4 text-gray-600">
        Hiển thị {filteredProducts.length} / {total} sản phẩm
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => <ProductCard key={product._id} product={product} />)
        ) : (
          <div className="col-span-full py-10 text-center text-gray-500">
            Không tìm thấy sản phẩm phù hợp.
          </div>
        )}
      </div>

      {products.length < total && (
        <div className="mt-6 text-center">
          <button
            onClick={loadMoreProducts}
            disabled={isLoading}
            className={`px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
          >
            {isLoading ? 'Đang tải...' : 'Tải thêm sản phẩm'}
          </button>
        </div>
      )}
    </div>
  )
}

export default ProductFilter
