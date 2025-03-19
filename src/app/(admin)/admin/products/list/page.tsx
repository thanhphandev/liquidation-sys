import { getAllParentCategories } from '@/actions/categories.action'
import { getAllProducts } from '@/actions/products.action'
import ProductList from '@/components/products/product-list'
import React from 'react'

const Page = async () => {
  const data = await Promise.all([getAllProducts(), getAllParentCategories()])
  console.log(data[0])
  return (
    <div>
      <ProductList products={data[0]} categories={data[1]} />
    </div>
  )
}

export default Page
