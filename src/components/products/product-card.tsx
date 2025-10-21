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
    <div className="group relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
      {/* Product image */}
      <Link href={`/product/${product.slug}`} className="block relative overflow-hidden">
        <div className="aspect-square bg-gray-50">
          <Image
            src={productImage}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            priority={true}
          />
        </div>
        {product.priority && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-red-600 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md z-10">
            HÀNG MỚI NHẬP
          </div>
        )}
        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md z-10">
            -{discount}%
          </div>
        )}
      </Link>

      {/* Product info */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Product name */}
        <Link href={`/product/${product.slug}`} className="block mb-2">
          <h3 className="text-sm sm:text-base text-gray-800 font-semibold line-clamp-2 min-h-[40px] hover:text-blue-600 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        {/* Price section */}
        <div className="mt-auto mb-3">
          {discount > 0 && (
            <p className="text-xs text-gray-500 line-through mb-1">
              {formatMoney(product.original_price || 0)}
            </p>
          )}
          <p className={`text-base sm:text-lg font-bold ${discount > 0 ? 'text-red-600' : 'text-gray-900'}`}>
            {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
          </p>
        </div>

        {/* Action buttons - Always visible with "Thêm vào giỏ hàng" text */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200 shadow-md"
            title="Thêm vào giỏ hàng"
          >
            <ShoppingCart size={18} />
            Thêm vào giỏ
          </button>

          {isCollaborator && (
            <button
              onClick={handleShareProduct}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-blue-100 text-gray-700 hover:text-blue-600 transition-colors duration-200 shadow-sm"
              title="Chia sẻ sản phẩm"
            >
              <Share2 size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}