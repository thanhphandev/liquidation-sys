'use client'

import React from 'react'
import { ShoppingCart, Tag } from 'lucide-react'
import { formatMoney } from '@/lib/utils'
import Link from 'next/link'
import { IProductDetails } from '@/types'
import Image from 'next/image'
import { useCartStore } from '@/stores/cart-store'
import { toast } from 'react-hot-toast'

interface ProductCardProps {
  product: IProductDetails
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const [isHovered, setIsHovered] = React.useState(false);
  // const [isFavorite, setIsFavorite] = React.useState(false);

  const handleAddToCart = () => {
    const cartProduct = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      quantity: 1,
      price: product.price,
      image: product.media[0] ?? "",
    }

    addToCart(cartProduct)
    toast.success('Đã thêm vào giỏ hàng')
  }


  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge Hàng Mới */}
      {product.priority && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-medium rounded-full flex items-center gap-1 shadow-sm">
          <Tag size={12} />
          Mới
        </div>
      )}

      {/* Favorite Button */}
     

      {/* Hình ảnh sản phẩm */}
      <Link href={`/product/${product.slug}`} className="block overflow-hidden relative">
        <div className="w-full h-50 bg-gray-50">
          <Image
            width={500}
            height={500}
            src={product.media?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
          />
        </div>
        
        {/* Quick Add Button - Appears on hover */}
        <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 transform transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <button 
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart();
            }} 
            className="w-full bg-white text-gray-800 font-medium py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            <ShoppingCart size={16} />
            Thêm vào giỏ
          </button>
        </div>
      </Link>

      {/* Nội dung sản phẩm */}
      <div className="p-4">
        <Link href={`/product/${product.slug}`} className="block">
          <div className="flex items-center gap-1 mb-1">
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{product.category?.name}</span>
          </div>
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-gray-900 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        {/* Giá & Danh mục */}
        <div className="mt-3 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-gray-900">
              {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
            </p>
           
          </div>

          {/* Nút Thêm vào giỏ hàng - Visible on larger screens */}
          <button 
            onClick={handleAddToCart} 
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
