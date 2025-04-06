'use client'

import { ProductTable } from './product-table'
import type { IProductDetails } from '@/types'
import { CategoryType } from '@/models/category.model'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { getAllParentCategories } from '@/actions/categories.action'
import { getAllProducts } from '@/actions/products.action'
import Loading from '../widgets/loading'

export default function ProductList() {
  const [products, setProducts] = useState<IProductDetails[]>([])
  const [categories, setCategories] = useState<CategoryType[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedProducts, fetchedCategories] = await Promise.all([
          getAllProducts(),
          getAllParentCategories(),
        ])
        setProducts(fetchedProducts)
        setCategories(fetchedCategories)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <div>{error}</div>
  }

  return (
    <div className="container mx-auto py-5">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Sản Phẩm</h1>
        <Link
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive cursor-pointer bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3"
          href="/admin/products/create">
          Thêm Sản Phẩm
        </Link>
      </div>

      <ProductTable data={products} categories={categories} />
    </div>
  )
}
