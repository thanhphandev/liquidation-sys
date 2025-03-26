'use client'

import React, { useMemo } from 'react'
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

  const discount = useMemo(() => {
    if (!product.original_price) return 0;

    const diff = product.original_price - product.price;

    if (diff <= 0) return 0;

    const result = (diff / product.original_price) * 1000;

    return result.toPrecision(2)

  }, [product])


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
          Hàng mới nhập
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
            className="w-full bg-white cursor-pointer text-gray-800 font-medium py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            <ShoppingCart size={16} />
            Thêm vào giỏ
          </button>
        </div>
      </Link>

      {/* Nội dung sản phẩm */}
      <div className="p-4">
        <Link href={`/product/${product.slug}`} className="block h-[2em]">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-gray-900 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 my-2 h-[30px] w-[100%] overflow-hidden">
          {product.category?.name &&
            <Link href={`/category/${product.category.slug}`}>
              <span className="text-[0.6rem]  text-ellipsis font-medium text-black bg-gray-100 px-2 py-1 rounded-full overflow-hidden truncate w-[50px]">
                {product.category?.name}
              </span>
            </Link>
          }
        </div>
        {/* Giá & Danh mục */}
        <div className="mt-3 flex items-center justify-between">
          <div className='flex flex-col'>
            <p className={`text-lg font-bold ${discount != 0 ? "text-red-600" : "text-gray-900"}`}>
              {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
            </p>
            {
              discount != 0 &&
              <div className='flex flex-col sm:flex-row items-center justify-center gap-2'>
                <p className="text-sm text-gray-900 line-through">
                  {product.original_price === 0 ? 'Miễn Phí' : formatMoney(product.original_price ?? 0)}
                </p>
                <span className='bg-red-500 text-white text-sm rounded-xl px-2 py-0.5'>
                    {'-'}{discount}{'%'}
                </span>
              </div>
            }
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
