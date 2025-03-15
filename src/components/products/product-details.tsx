'use client'

import type { IProductDetails } from '@/types'
import React, { useState } from 'react'
import RelatedProducts from './related-products'
import { formatDate, formatMoney } from '@/lib/utils'
import { Clock, Package, ShoppingBag, Share2, TimerReset, Menu } from 'lucide-react'
import { toast } from 'react-hot-toast'
import ProductGallery from './product-gallery'

interface IProductDetailsProps {
  product: IProductDetails
}

const ProductDetails = ({ product }: IProductDetailsProps) => {
  const [quantity, setQuantity] = useState(1)

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (value > 0) {
      setQuantity(value)
    }
  }

  const handleAddToCart = () => {
    if (quantity > product.quantity) {
      toast.error(`Chỉ còn ${product.quantity} sản phẩm trong kho`)
      return;
    }
    // TODO: Implement add to cart functionality
    toast.success(`Adding ${quantity} of ${product.name} to cart`)
  }

  return (
    <div className="">
      <nav className="p-4 text-sm">
        <ol className="flex items-center space-x-1">
          <li><a href="/" className="text-gray-500 hover:text-primary">Trang chủ</a></li>
          <li><span className="text-gray-400 mx-1">/</span></li>
          <li><a href={`/category/${product.category.slug}`} className="text-gray-500 hover:text-primary">{product.category.name}</a></li>
          <li><span className="text-gray-400 mx-1">/</span></li>
          <li className="text-gray-700 font-medium truncate max-w-xs">{product.name}</li>
        </ol>
      </nav>
      {/* Product Header Section */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5">
          <div className="flex items-center justify-center">
            <ProductGallery media={product.media} />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-xl md:text-3xl font-bold mb-2">{product.name}</h1>
                <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
                  {product.quantity > 0 ? 'Còn hàng' : 'Hết hàng'}
                </span>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <span className="text-2xl font-bold text-red-500">
                  {product.price === 0 ? "Miễn Phí" : formatMoney(product.price)}
                </span>
              </div>

              <div className="border-t border-b border-gray-200 py-4 my-4">
                <p className="text-gray-700 mb-4">{product.description || 'Không có mô tả chi tiết'}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="text-primary h-5 w-5" />
                    <span>Đăng ngày: {formatDate(product.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TimerReset className="text-primary h-5 w-5" />
                    <span>Cập nhật mới nhất: {formatDate(product.updatedAt)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-4">
                <label htmlFor="quantity" className="font-medium">Số lượng:</label>
                <div className="flex items-center">
                  <button
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    className="bg-gray-100 px-3 py-1 rounded-l border border-gray-300"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    id="quantity"
                    min="1"
                    value={quantity}
                    onChange={handleQuantityChange}
                    className="w-16 text-center border-y border-gray-300 py-1"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="bg-gray-100 px-3 py-1 rounded-r border border-gray-300"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500">Còn lại: {product.quantity}</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={product.quantity === 0}
                  className="bg-primary hover:bg-primary-dark text-white flex-1 flex items-center justify-center py-2 px-4 rounded-md space-x-2 disabled:opacity-50"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>Thêm Vào Giỏ</span>
                </button>
                <button className="btn border border-gray-300 bg-white hover:bg-gray-50 p-2 rounded">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden">
        <div className='text-center py-4'>
          <h2 className="text-lg font-bold">Thông tin chi tiết sản phẩm</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
                <Menu className="h-6 w-6 inline-block mr-2" />
                Mô Tả Sản Phẩm
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {product.description || 'Không có mô tả chi tiết cho sản phẩm này.'}
              </p>

              {product.notes && (
                <>
                  <h4 className="font-medium mb-2">Ghi chú thêm:</h4>
                  <p className="text-gray-700 mb-4">{product.notes}</p>
                </>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
                <Package className="h-6 w-6 inline-block mr-2" />
                Thông Số Kỹ Thuật
              </h3>
              <table className="w-full">
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="py-3 text-gray-600 w-1/3">Danh mục</td>
                    <td className="py-3 font-medium">{product.category.name}</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-gray-600">Kích thước</td>
                    <td className="py-3 font-medium">{product.dimensions}</td>
                  </tr>
                  <tr>
                    <td className="py-3 text-gray-600">Trạng thái</td>
                    <td className="py-3 font-medium">{product.priority ? 'Sản phẩm nổi bật' : 'Thông thường'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Defects/Notes Section */}
          {product.defects && product.defects.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">Lưu ý khi sử dụng</h3>
              <div className="flex gap-2 flex-wrap">
              {product.defects.map((defect, index) => (
                  <div key={index} className="bg-red-100 text-red-800 p-2 rounded-md">
                    {defect}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-4 p-3">
        <RelatedProducts
          currentProductId={product._id}
          categorySlug={product.category.slug}
        />
      </div>
    </div>
  )
}

export default ProductDetails