'use client'

import { ShoppingCart, Share2 } from 'lucide-react'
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
  const { user } = useSessionStore();

  const referralCode = user?.referralCode || '';
  const isCollaborator = user?.role === 'collaborator';

  const handleAddToCart = () => {
    const cartProduct = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      quantity: 1,
      price: product.price,
      image: product.media?.[0] || '',
    }

    addToCart(cartProduct);
    toast.success('Đã thêm vào giỏ hàng');
  }

  const handleShareProduct = () => {
    const shareLink = generateShareUrl(referralCode, `product/${product.slug}`);

    if (navigator.share) {
      navigator
        .share({
          title: product.name,
          text: `Xem sản phẩm ${product.name} ngay!`,
          url: shareLink,
        })
        .then(() => toast.success("Đã chia sẻ sản phẩm!"))
        .catch(() => toast.error("Bạn đã hủy chia sẻ"));
    } else {
      navigator.clipboard
        .writeText(shareLink)
        .then(() => toast.success("Đã sao chép link sản phẩm!"))
        .catch(() => toast.error("Lỗi khi sao chép link!"));
    }
  };


  const calcDiscount = () => {
    if (!product.original_price || product.original_price <= product.price) return 0;
    return Math.round(((product.original_price - product.price) / product.original_price) * 100);
  }

  const discount = calcDiscount();
  const productImage = product.media?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e';

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col">
      {/* Product image with hover zoom effect */}
      <Link href={`/product/${product.slug}`} className="block relative overflow-hidden">
        <div className="aspect-square bg-gray-50">
          <Image
            src={productImage}
            alt={product.name}
            width={200}
            height={200}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        {product.priority && (
          <div className="absolute top-0 left-0 bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg shadow-md transform -rotate-0 z-10">
            HÀNG MỚI NHẬP
          </div>
        )}
      </Link>

      {/* Product info */}
      <div className="p-2 flex flex-col flex-grow">
        {/* Product name */}
        <Link href={`/product/${product.slug}`} className="block mb-1">
          <h3 className="text-xs sm:text-sm text-gray-800 font-medium line-clamp-2 min-h-8 hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price section */}
        <div className="mt-auto">
          <p className={`text-sm sm:text-base font-bold ${discount > 0 ? 'text-red-600' : 'text-gray-900'}`}>
            {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
          </p>

          {discount > 0 && (
            <div className="flex items-center gap-2 mt-1">
              <p className="text-xs text-gray-500 line-through">
                {formatMoney(product.original_price || 0)}
              </p>
              <span className='bg-red-500 text-white text-sm rounded-xl px-2 py-0.5'>
                {'-'}{discount}{'%'}
              </span>
            </div>

          )}

        </div>

        {/* Action buttons */}
        <div className="flex justify-between items-center mt-2">
          <button
            onClick={handleAddToCart}
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center transition-colors"
            title="Thêm vào giỏ hàng"
          >
            <ShoppingCart size={14} />
          </button>

          {isCollaborator && (
            <button
              onClick={handleShareProduct}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-600 transition-colors"
              title="Chia sẻ sản phẩm"
            >
              <Share2 size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}