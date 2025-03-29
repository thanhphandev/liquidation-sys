'use client'

import { ShoppingCart, Tag, Share2 } from 'lucide-react'
import { formatMoney } from '@/lib/utils'
import Link from 'next/link'
import { IProductDetails } from '@/types'
import Image from 'next/image'
import { useCartStore } from '@/stores/cart-store'
import { toast } from 'react-hot-toast'
import { useSessionStore } from '@/stores/session-store'
import { generateShareUrl } from '@/lib/utils'

interface ProductCardProps {
  product: IProductDetails;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();
  // Get user data from our central store - no API calls needed per component!
  const { user } = useSessionStore();

  const isCollaborator = user?.role === 'collaborator';
  const referralCode = user?.referralCode || "THANHPHANVAN";
  
  const handleAddToCart = () => {
    const cartProduct = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      quantity: 1,
      price: product.price,
      image: product.media[0] ?? "",
    }

    addToCart(cartProduct);
    toast.success('Đã thêm vào giỏ hàng');
  }

  const handleShareProduct = () => {
    const shareLink = generateShareUrl(referralCode, `/product/${product.slug}`);

    navigator.clipboard.writeText(shareLink).then(() => {
      toast.success('Liên kết chia sẻ đã được sao chép')
    });
  }

  const calculateDiscount = () => {
    if (!product.original_price || product.original_price <= product.price) return 0
    const diff = product.original_price - product.price
    return Math.round((diff / product.original_price) * 100)
  }

  const discount = calculateDiscount()

  return (
    <div
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
    >
      {/* Badge Hàng Mới */}
      {product.priority && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-medium rounded-full flex items-center gap-1 shadow-sm">
          <Tag size={12} />
          Hàng mới nhập
        </div>
      )}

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
      </Link>

      {/* Nội dung sản phẩm */}
      <div className="p-4 relative">
        <Link href={`/product/${product.slug}`} className="block h-[2em]">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-gray-900 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 my-2 h-[30px] w-[100%] overflow-hidden">
          {product.category &&
            product.category.map(e => (
              <Link key={e._id} href={`/category/${e.slug}`}>
                <span className="text-[0.6rem] text-ellipsis font-medium text-black bg-gray-100 px-2 py-1 rounded-full overflow-hidden truncate w-[50px]">
                  {e.name}
                </span>
              </Link>
            ))
          }
        </div>

        {/* Giá & Nút Thêm giỏ hàng */}
        <div className="mt-3 flex items-center justify-between">
          <div className='flex flex-col'>
            <p className={`text-lg font-bold ${discount != 0 ? "text-red-600" : "text-gray-900"}`}>
              {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
            </p>
            {
              discount !== 0 &&
              <div className='flex items-center justify-center gap-2'>
                <p className="text-sm text-gray-900 line-through">
                  {product.original_price === 0 ? 'Miễn Phí' : formatMoney(product.original_price ?? 0)}
                </p>
                <span className='bg-red-500 text-white text-sm rounded-xl px-2 py-0.5'>
                  {'-'}{discount}{'%'}
                </span>
              </div>
            }
          </div>

          {/* Nút Thêm giỏ hàng với hiệu ứng */}
          <div className="relative">
            <button
              onClick={handleAddToCart}
              className={`
                group relative flex items-center justify-center 
                w-10 h-10 rounded-full bg-green-500 text-white
                hover:bg-green-500 hover:text-white 
                transition-all duration-300 ease-in-out
                focus:outline-none
              `}
            >
              <ShoppingCart
                size={20}
              />

            </button>
          </div>

          {/* Nút chia sẻ cho Collaborator */}
          {isCollaborator && (
            <button
              onClick={handleShareProduct}
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200 flex items-center gap-1"
              title="Chia sẻ sản phẩm với mã giới thiệu của bạn"
            >
              <Share2 size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}