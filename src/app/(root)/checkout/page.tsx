'use client'

import { useCartStore } from '@/stores/cart-store'
import React, { useState } from 'react'
import { Trash2, ArrowLeft, ShoppingBag, Truck, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { formatMoney } from '@/lib/utils'
import { toast } from 'react-hot-toast'
import Image from 'next/image'
import CheckoutForm from '@/components/checkout/checkout-form'

const CartProducts = () => {
  const { cartProducts, updateQuantity, clearCart } = useCartStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleQuantityChange = (_id: string, quantity: number) => {
    if (quantity < 0) return;
    updateQuantity(_id, quantity);
    if (quantity === 0) {
      toast.success(`Đã xóa sản phẩm khỏi giỏ hàng`);
    }
  };

  const handleClearCart = () => {
    if (confirm('Bạn có chắc muốn xóa tất cả sản phẩm khỏi giỏ hàng?')) {
      clearCart();
      toast.success('Đã xóa tất cả sản phẩm khỏi giỏ hàng');
    }
  };

  const handleCheckout = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success('Đặt hàng thành công');
    }, 1500);
  };

  const totalPrice = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cartProducts.length === 0) {
    return (
      <div className="py-9 flex flex-col items-center justify-center">
        <div className="bg-white text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag size={40} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold mb-4">Giỏ Hàng Trống</h1>
          <p className="text-gray-500 mb-8">Bạn chưa có sản phẩm nào trong giỏ hàng.</p>
          <Link href="/" className="px-6 py-3 rounded-lg transition-all duration-200 font-medium bg-blue-600 text-white hover:bg-blue-700 inline-flex items-center shadow-md hover:shadow-lg">
            <ArrowLeft className="mr-2" size={18} />
            Tiếp Tục Mua Sắm
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-8">
          <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
            <ArrowLeft className="mr-2" size={18} />
            <span>Tiếp Tục Mua Sắm</span>
          </Link>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <ShoppingBag className="mr-2" size={20} />
              Giỏ Hàng Của Bạn ({cartProducts.length} sản phẩm)
            </h2>

            <div className="space-y-6">
              {cartProducts.map((item) => (
                <div key={item._id} className="flex flex-col sm:flex-row gap-4 pb-6 border-b border-gray-100">
                  <div className="relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={120}
                      height={120}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex-grow space-y-1">
                    <Link href={`/product/${item.slug}`} className="font-medium text-lg hover:text-blue-600 line-clamp-2">
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-500">{formatMoney(item.price)} / sản phẩm</p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center">
                        <button
                          onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md bg-gray-50 hover:bg-gray-100"
                        >
                          <span className="text-lg font-medium">-</span>
                        </button>

                        <input
                          type="text"
                          value={item.quantity}
                          readOnly
                          className="w-10 h-8 text-center border-t border-b border-gray-300 bg-white"
                        />

                        <button
                          onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md bg-gray-50 hover:bg-gray-100"
                        >
                          <span className="text-lg font-medium">+</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="font-bold text-lg">
                          {formatMoney(item.price * item.quantity)}
                        </p>
                        <button
                          onClick={() => handleQuantityChange(item._id, 0)}
                          className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                          aria-label="Xóa sản phẩm"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-gray-600 mt-10">

              <span className='font-bold'>Tạm tính ({cartProducts.length} sản phẩm)</span>
              <span className="font-medium text-xl text-blue-500">{formatMoney(totalPrice)}</span>
            </div>
          </div>
          <CheckoutForm
            cartProducts={cartProducts}
            totalPrice={totalPrice}
            onOrderComplete={handleCheckout}
          />
        </div>

      </div>
    </div>
  );
};

export default CartProducts;