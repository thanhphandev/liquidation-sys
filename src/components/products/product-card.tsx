import React from 'react'
import { ShoppingCart, Tag } from 'lucide-react'
import { formatMoney } from '@/lib/utils'
import Link from 'next/link'
import { IProductDetails } from '@/types'
import Image from 'next/image'

interface ProductCardProps {
  product: IProductDetails
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200">
      {/* Badge Hàng Mới */}
      {product.priority && (
        <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1">
          <Tag size={12} />
          Mới
        </div>
      )}

      {/* Hình ảnh sản phẩm */}
      <Link href={`/product/${product.slug}`} className="block overflow-hidden relative">
        <Image
          width={500}
          height={500}
          src={product.media?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </Link>

      {/* Nội dung sản phẩm */}
      <div className="p-3">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        {/* Giá & Danh mục */}
        <div className="mt-2 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-red-600">
              {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
            </p>
            <p className="text-xs text-gray-500">{product.category.name}</p>
          </div>

          {/* Nút Thêm vào giỏ hàng */}
          <button className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-blue-500 hover:text-white transition-all duration-300">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
