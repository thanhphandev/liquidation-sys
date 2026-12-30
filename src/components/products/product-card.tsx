'use client'

import { ShoppingBag, Share2 } from 'lucide-react'
import { formatMoney, generateShareUrl } from '@/lib/utils'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { IProductDetails } from '@/types'
import Image from 'next/image'
import { useCartStore } from '@/stores/cart-store'
import { toast } from 'react-hot-toast'
import { useSessionStore } from '@/stores/session-store'

interface ProductCardProps {
  product: IProductDetails
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, cartProducts } = useCartStore()
  const { user } = useSessionStore()
  const router = useRouter()

  const referralCode = user?.referralCode || ''
  const isCollaborator = user?.role === 'collaborator'
  const isOutOfStock = product.quantity === 0

  const handleBuyNow = () => {
    if (isOutOfStock) {
      toast.error('Sản phẩm đã hết hàng')
      return
    }

    const existingItem = cartProducts.find((item) => item._id === product._id)
    if (!existingItem || existingItem.quantity < product.quantity) {
      addToCart(
        {
          _id: product._id,
          name: product.name,
          slug: product.slug,
          quantity: 1,
          maxQuantity: product.quantity,
          price: product.price,
          image: product.media?.[0] || '',
        },
        1
      )
    }

    router.push('/checkout')
  }

  const handleShareProduct = () => {
    const shareLink = generateShareUrl(referralCode, `product/${product.slug}`)

    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Xem sản phẩm ${product.name} ngay!`,
        url: shareLink,
      })
    } else {
      navigator.clipboard
        .writeText(shareLink)
        .then(() => toast.success('Đã sao chép link sản phẩm!'))
        .catch(() => toast.error('Lỗi khi sao chép link!'))
    }
  }

  const calcDiscount = () => {
    if (!product.original_price || product.original_price <= product.price) return 0
    return Math.round(((product.original_price - product.price) / product.original_price) * 100)
  }

  const discount = calcDiscount()
  const productImage =
    product.media?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md hover:border-slate-300/90 transition-[box-shadow,border-color] duration-200 h-full flex flex-col">
      {/* Product image */}
      <Link href={`/product/${product.slug}`} className="block relative overflow-hidden bg-slate-100">
        <div className="aspect-square relative">
          <Image
            src={productImage}
            alt={product.name}
            fill
            className={`object-cover ${
              isOutOfStock ? 'opacity-65 grayscale-[30%]' : ''
            }`}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        </div>

        {product.priority && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm z-10 tracking-wide">
            MỚI NHẬP
          </div>
        )}

        {discount > 0 && (
          <div className="absolute top-2 right-2 bg-rose-600 text-white text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm z-10">
            -{discount}%
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center z-10">
            <span className="bg-slate-900/85 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Hết hàng
            </span>
          </div>
        )}
      </Link>

      {/* Product info */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <Link href={`/product/${product.slug}`} className="block mb-2">
          <h3 className="text-[13px] sm:text-sm text-slate-800 font-semibold line-clamp-2 min-h-[2.35rem] sm:min-h-[2.5rem] leading-snug group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Price section */}
        <div className="mt-auto mb-3 min-h-[2.75rem] flex flex-col justify-end">
          {discount > 0 && (
            <p className="text-[11px] sm:text-xs text-slate-400 line-through leading-tight">
              {formatMoney(product.original_price || 0)}
            </p>
          )}
          <p
            className={`text-sm sm:text-base font-bold tracking-tight ${
              product.price === 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className={`flex-1 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold py-2 sm:py-2.5 px-2.5 sm:px-3 rounded-xl transition-colors duration-200 whitespace-nowrap ${
              isOutOfStock
                ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                : 'bg-rose-600 hover:bg-rose-700 active:scale-[0.98] text-white shadow-xs hover:shadow-md cursor-pointer'
            }`}
            title={isOutOfStock ? 'Sản phẩm đã hết hàng' : 'Mua ngay'}
          >
            <ShoppingBag className="size-3.5 sm:size-4 shrink-0" />
            <span>{isOutOfStock ? 'Hết hàng' : 'Mua ngay'}</span>
          </button>

          {isCollaborator && (
            <button
              type="button"
              onClick={handleShareProduct}
              className="size-8 sm:size-10 shrink-0 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-primary transition-colors cursor-pointer"
              title="Chia sẻ sản phẩm"
              aria-label="Chia sẻ sản phẩm"
            >
              <Share2 className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
