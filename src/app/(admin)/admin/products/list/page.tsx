import { getAllProducts } from '@/actions/products.action'
import ProductList from '@/components/products/product-list'
import React from 'react'

const Page = async () => {
  const data = await getAllProducts()
  return (
    <div>
      <ProductList products={data.data}/>
    </div>
  )
}

export default Page