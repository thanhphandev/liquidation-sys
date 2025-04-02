import { getAllParentCategories } from '@/actions/categories.action'
import { getAllProducts } from '@/actions/products.action'
import ProductList from '@/components/products/product-list'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách sản phẩm',
  description: 'Danh sách sản phẩm trong hệ thống',
}

export const dynamic = "force-dynamic"

const Page = async () => {
  const data = await Promise.all([getAllProducts(), getAllParentCategories()])
  return (
    <div>
      <ProductList products={data[0]} categories={data[1]} />
    </div>
  )
}

export default Page
