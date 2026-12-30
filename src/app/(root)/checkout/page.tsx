'use client'

import { useCartStore } from '@/stores/cart-store'
import React from 'react'
import { Trash2, ArrowLeft, ShoppingBag, Minus, Plus } from 'lucide-react'
import Link from 'next/link'
import { formatMoney } from '@/lib/utils'
import { toast } from 'react-hot-toast'
import Image from 'next/image'
import CheckoutForm from '@/components/checkout/checkout-form'
import imageUrlOrDefault from '@/helpers/imageUrlOrDeafault'

const CartProducts = () => {
  const { cartProducts, updateQuantity } = useCartStore()

  const handleQuantityChange = (_id: string, quantity: number, maxQuantity?: number) => {
    if (quantity < 0) return
    if (maxQuantity !== undefined && quantity > maxQuantity) {
      toast.error(`Sản phẩm chỉ còn ${maxQuantity} món tại kho`)
      return
    }
    updateQuantity(_id, quantity)
    if (quantity === 0) {
      toast.success('Đã xóa sản phẩm khỏi đơn hàng')
    }
  }

  const totalPrice = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (cartProducts.length === 0) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-8 sm:p-10 max-w-md w-full text-center">
          <div className="size-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={36} className="text-slate-400" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Chưa Có Sản Phẩm Nào
          </h1>
          <p className="text-slate-500 text-sm mb-7">
            Bạn chưa chọn sản phẩm nào để đặt mua. Hãy khám phá các món đồ thanh lý giá tốt ngay!
          </p>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl transition-colors duration-200 font-semibold text-sm bg-rose-600 text-white hover:bg-rose-700 inline-flex items-center shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="mr-2 size-4" />
            Tiếp Tục Mua Sắm
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-primary font-semibold transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Tiếp Tục Mua Sắm</span>
          </Link>
        </div>

        {/* Main content: 5 cols order summary + 7 cols shipping form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5 pb-3 border-b border-slate-100 flex items-center gap-2">
              <ShoppingBag className="size-5 text-rose-600" />
              <span>Sản Phẩm Đặt Mua ({cartProducts.length})</span>
            </h2>

            <div className="space-y-5">
              {cartProducts.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-3.5 sm:gap-4 pb-5 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <Link href={`/product/${item.slug}`} className="relative shrink-0">
                    <Image
                      src={imageUrlOrDefault(item.image)}
                      alt={item.name}
                      width={96}
                      height={96}
                      className="size-20 sm:size-24 object-cover rounded-xl border border-slate-100 bg-slate-50"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                    <div>
                      <Link
                        href={`/product/${item.slug}`}
                        className="font-semibold text-sm sm:text-base text-slate-800 hover:text-primary line-clamp-2 leading-snug"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {formatMoney(item.price)} / sản phẩm
                      </p>
                    </div>

                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                          className="size-7 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer"
                          aria-label="Giảm số lượng"
                        >
                          <Minus className="size-3.5" />
                        </button>

                        <input
                          type="text"
                          value={item.quantity}
                          readOnly
                          aria-label={`Số lượng ${item.name}`}
                          className="w-9 h-7 text-center text-xs font-semibold text-slate-800 border-x border-slate-200 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                        />

                        <button
                          type="button"
                          onClick={() => handleQuantityChange(item._id, item.quantity + 1, item.maxQuantity)}
                          disabled={item.maxQuantity !== undefined && item.quantity >= item.maxQuantity}
                          className="size-7 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-slate-600 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          aria-label="Tăng số lượng"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm sm:text-base text-rose-600">
                          {formatMoney(item.price * item.quantity)}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(item._id, 0)}
                          className="text-slate-400 hover:text-rose-600 p-1.5 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          aria-label="Xóa sản phẩm"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-200">
              <span className="font-semibold text-sm text-slate-600">
                Tổng cộng ({cartProducts.length} sản phẩm)
              </span>
              <span className="font-extrabold text-xl text-rose-600">
                {formatMoney(totalPrice)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CheckoutForm cartProducts={cartProducts} totalPrice={totalPrice} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartProducts
