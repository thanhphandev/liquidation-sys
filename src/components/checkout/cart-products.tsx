'use client'

import { useCartStore } from '@/stores/cart-store'
import React from 'react'
import { Trash2 } from 'lucide-react'
import Link from 'next/link'
import { formatMoney } from '@/lib/utils'
import { toast } from 'react-hot-toast'
import Image from 'next/image'

const CartProducts = () => {
    const { cartProducts, updateQuantity, clearCart } = useCartStore();

    const handleQuantityChange = (_id: string, quantity: number) => {
        if (quantity < 0) return;
        updateQuantity(_id, quantity);
        if (quantity === 0) {
            toast.success(`Đã xóa sản phẩm khỏi giỏ hàng`);
        }
    };

    const totalPrice = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div>
            <div className="bg-white rounded-lg p-6 sticky top-24">
                <h2 className="text-xl font-semibold mb-4">Đơn Hàng Của Bạn</h2>

                <div className="space-y-4 mb-4">
                    {cartProducts.length > 0 ? (
                        cartProducts.map((item) => (
                            <div key={item._id} className="flex space-x-4 pb-4 border-b border-gray-200">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={80}
                                    height={80}
                                    className="w-20 h-20 object-cover rounded"
                                />

                                <div className="flex-grow">
                                    <Link href={`/product/${item.slug}`} className="font-medium hover:text-primary">
                                        {item.name}
                                    </Link>

                                    <div className="flex justify-between items-center mt-2">
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                                className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded"
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                                className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => handleQuantityChange(item._id, 0)}
                                            className="text-red-500 hover:text-red-700 w-4 h-4"
                                            aria-label="Xóa sản phẩm"
                                        >
                                            <Trash2 />
                                        </button>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="font-semibold">
                                        {formatMoney(item.price * item.quantity)}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formatMoney(item.price)} / sản phẩm
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">Giỏ hàng trống</p>
                    )}
                </div>

                {cartProducts.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-gray-200">
                        <div className="flex justify-between">
                            <span>Tạm tính</span>
                            <span>{formatMoney(totalPrice)}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Phí vận chuyển</span>
                            <span>30,000₫</span>
                        </div>

                        <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                            <span>Tổng cộng</span>
                            <span>{(totalPrice + 30000).toLocaleString('vi-VN')}₫</span>
                        </div>

                        <button
                            onClick={clearCart}
                            className="w-full mt-4 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600"
                        >
                            Xóa giỏ hàng
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartProducts;