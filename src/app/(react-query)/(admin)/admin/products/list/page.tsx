import ProductList from '@/components/products/product-list'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách sản phẩm',
  description: 'Danh sách sản phẩm trong hệ thống',
}


const Page = async () => {
  return (
    <div>
      <ProductList />
    </div>
  )
}

export default Page
