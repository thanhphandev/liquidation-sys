import ProductForm from '@/components/products/product-form/product-form'
import React from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Thêm sản phẩm',
    description: 'Thêm sản phẩm mới vào hệ thống',
}

const Page = async () => {
    return (
        <div>
            <ProductForm />
        </div>
    )
}

export default Page