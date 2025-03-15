"use client"
import { ProductType } from '@/models/product.model'
import { ProductTable } from './product-table'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function ProductList({ products }: { products: ProductType[] }) {
    const router = useRouter()
    return (
        <div className="container mx-auto py-5">
            <div className="flex justify-between mb-4">
                <h1 className="text-2xl font-bold">Sản Phẩm</h1>
                <Button onClick={() => router.push("/admin/products/new")}>
                    Thêm Sản Phẩm
                </Button>
            </div>

            <ProductTable data={products} />
        </div>
    )
}
