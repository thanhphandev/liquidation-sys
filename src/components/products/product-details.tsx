'use client'

import type { IProductDetails } from '@/types'
import React, { useEffect, useMemo, useState } from 'react'
import RelatedProducts from './related-products'
import { formatDate, formatMoney } from '@/lib/utils'
import { Clock, ShoppingBag, TimerReset, Menu, Phone, MapPinCheckInside, ChevronDown, ChevronUp } from 'lucide-react'
import { toast } from 'react-hot-toast'
import ProductGallery from './product-gallery'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/stores/cart-store'
import { useMediaQuery } from '@/hooks/use-media-query'

interface IProductDetailsProps {
  product: IProductDetails
}

const ProductDetails = ({ product }: IProductDetailsProps) => {
  const { addToCart } = useCartStore();
  const [quantity, setQuantity] = useState(1)
  const router = useRouter()
  const [htmlContent, setHtmlContent] = useState("");
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [isExpandInfo, setIsExpendInfo] = useState(false);

  useEffect(() => {
    setIsExpendInfo(!isMobile)
  }, [isMobile])

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (value > 0) {
      setQuantity(value)
    }
  }

  const handleCheckout = () => {
    if (product.quantity === 0) {
      toast.error('Sản phẩm đã hết hàng')
      return;
    }
    addToCart({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.media[0] ?? "",
      quantity,
    })
    router.push('/checkout')
  }

  const handleAddToCart = () => {
    if (quantity > product.quantity) {
      toast.error(`Chỉ còn ${product.quantity} sản phẩm trong kho`)
      return;
    }
    const cartProductData = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      quantity,
      image: product.media[0] ?? "",
    }
    addToCart(cartProductData)
    toast.success('Đã thêm sản phẩm vào giỏ hàng')
  }

  // const handleShareProduct = () => {
  //   const productUrl = window.location.href;
  //   const productTitle = product.name;
  //
  //   if (navigator.share) {
  //     navigator.share({
  //       title: productTitle,
  //       text: `Xem sản phẩm ${productTitle} ngay!`,
  //       url: productUrl
  //     })
  //       .then(() => console.log('Sản phẩm đã được chia sẻ'))
  //       .catch((error) => console.error('Lỗi khi chia sẻ:', error));
  //   } else {
  //     navigator.clipboard.writeText(productUrl)
  //       .then(() => toast.success('Đã sao chép link sản phẩm!'))
  //       .catch(() => toast.error('Lỗi khi sao chép link!'));
  //   }
  // };

  const discount = useMemo(() => {
    if (!product.original_price) return 0;

    const diff = product.original_price - product.price;

    if (diff <= 0) return 0;

    const result = (diff / product.original_price) * 1000;

    return result.toPrecision(2)

  }, [product])

  useEffect(() => {
    if(product.description) {
      setHtmlContent(product.description);
    }
  },[product]);

  return (
    <div className="bg-white">
      <nav className="p-4 text-sm">
        <ol className="flex items-center space-x-1">
          <li><Link href="/" className="text-gray-500 hover:text-primary">Trang chủ</Link></li>
          <li><span className="text-gray-400 mx-1">/</span></li>
          <li><Link href={`/category/${product.category?.slug}`} className="text-gray-500 hover:text-primary">{product.category?.name}</Link></li>
          <li><span className="text-gray-400 mx-1">/</span></li>
          <li className="text-gray-700 font-medium truncate max-w-xs">{product.name}</li>
        </ol>
      </nav>
      {/* Product Header Section */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-5">
          <div className="flex items-center justify-center relative">
            <ProductGallery media={product.media} />
            <span className="absolute right-0 top-0 bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded">
              {product.quantity > 0 ? 'Còn hàng' : 'Hết hàng'}
            </span>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h1 className="text-xl md:text-3xl font-bold mb-2">{product.name}</h1>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <span className="text-2xl font-bold text-red-500">
                  {product.price === 0 ? "Miễn Phí" : formatMoney(product.price)}
                </span>
                {
                  discount != 0 &&
                  <div className='flex flex-row items-center justify-center gap-2 '>
                    <p className="text-sm text-gray-900 line-through">
                      {product.original_price === 0 ? 'Miễn Phí' : formatMoney(product.original_price ?? 0)}
                    </p>
                    <span className='bg-red-500 text-white text-sm rounded-xl px-2 py-0.5'>
                      {'-'}{discount}{'%'}
                    </span>
                  </div>
                }
              </div>

              <div className="border-t border-b border-gray-200 py-4 my-4">
                <div>
                  <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
                    Thông Số Kỹ Thuật
                  </h3>
                  <table className="w-full text-xs">
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="py-3 text-gray-600 w-1/3">Danh mục</td>
                        <td className="py-3 font-medium">{product.category?.name}</td>
                      </tr>
                      <tr>
                        <td className="py-3 text-gray-600">Kích thước</td>
                        <td className="py-3 font-medium">{product.dimensions || "Chưa cập nhật"}</td>
                      </tr>
                      <tr>
                        <td className="py-3 text-gray-600">Trạng thái</td>
                        <td className="py-3 font-medium">{product.priority ? 'Sản phẩm nổi bật' : 'Thông thường'}</td>
                      </tr>
                      {
                        product.color &&
                        <tr>
                          <td className="py-3 text-gray-600">Màu sắc</td>
                          <td className="py-3 font-medium">{product.color}</td>
                        </tr>
                      }
                      {
                        product.material &&
                        <tr>
                          <td className="py-3 text-gray-600">Chất liệu</td>
                          <td className="py-3 font-medium">{product.material}</td>
                        </tr>
                      }
                      {
                        product.origin &&
                        <tr>
                          <td className="py-3 text-gray-600">Nguồn gốc</td>
                          <td className="py-3 font-medium">{product.origin}</td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-10 text-xs sm:items-center ">
                  <div className="flex items-center space-x-2">
                    <Clock className="text-primary h-5 w-5" />
                    <span>Đăng ngày: {formatDate(product.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TimerReset className="text-primary h-5 w-5" />
                    <span>Cập nhật mới nhất: {"29/12/2025"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-5">
              <div className="flex items-center space-x-4 mb-4">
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
                    disabled={quantity >= product.quantity}
                    onClick={() => setQuantity(quantity + 1)}
                    className="bg-gray-100 px-3 py-1 rounded-r border border-gray-300"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-gray-500">Còn lại: {product.quantity}</span>
              </div>

              {/* Redesigned action buttons */}
              {product.quantity > 0 ? <div className="flex flex-col space-y-4">
                {/* Main Buy Now button - Elegant gradient */}
                <button
                  onClick={handleCheckout}
                  className="bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 px-4 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl disabled:opacity-50 hover:scale-[1.02]"
                  disabled={product.quantity === 0}
                >
                  Mua Ngay
                </button>

                {/* Secondary buttons row with elegant gradients */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={handleAddToCart}
                    disabled={product.quantity === 0}
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-md flex items-center justify-center space-x-2 transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg hover:scale-[1.02]"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    <span>Thêm Vào Giỏ</span>
                  </button>

                  <button
                    onClick={() => window.open(`tel:0974 059 437`)}
                    className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-4 rounded-md flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02]"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Gọi Ngay</span>
                  </button>
                </div>
              </div> : (
                <div className="bg-red-100 text-center text-red-800 p-2 rounded-md">
                  Sản phẩm đã hết hàng
                </div>
              )}
            </div>
          </div>
          <div className={`px-5 text-justify mt-5 overflow-hidden transition-all duration-500 ease-in-out ${isExpandInfo ? "max-h-[500px]" : "max-h-[50px]"}`}>
            <h3 onClick={() => setIsExpendInfo(e => !e)} className="flex flex-row gap-2 cursor-pointer text-sm font-semibold mb-4 pb-2 border-b border-gray-200 transition-[margin]">
              <MapPinCheckInside className="h-6 w-6 inline-block" />
              Thông tin bán và giao hàng
              {isExpandInfo ?
                <ChevronUp />
                :
                <ChevronDown />}
            </h3 >
            <ul className='text-sm flex flex-col gap-3'>
              <li>Khách hàng đặt mua online trên website hoặc đến kho trực tiếp mua hàng.</li>
              <li>Tất cả các mặt hàng có hình trên web là có ở kho.</li>
              <li>Mọi thắc mắc khác vui lòng liên hệ trực tiếp bộ phận bán hàng để được tư vấn.</li>
              <li>Tất cả các mặt hàng bán theo giá niêm yết;</li>
              <li>Phí vận chuyển sẽ được tính như sau: Giao hang trong nội ô Cần Thơ( bán kính 7 km)</li>
              <li>Khách hàng đặt hàng vui lòng nhận hàng trước 15 ngày, nếu quá 15 ngày chúng tôi sẽ tính phí kho bãi theo hình thức sau: Gửi hàng từ 15 ngày đến 30 ngày phí kho bãi là 2%, từ 30 ngày đến 40 ngày phí kho bãi 5% trên tổng đơn hàng.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-8 bg-white rounded-lg shadow-md overflow-hidden">
        <div className='text-center py-4'>
          <h2 className="text-lg font-bold">Thông tin chi tiết sản phẩm</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">
                <Menu className="h-6 w-6 inline-block mr-2" />
                Mô Tả Sản Phẩm
              </h3>
              <p className="text-gray-700 mb-6 mx-5 mt-5 leading-relaxed">
                {htmlContent ? <span dangerouslySetInnerHTML={{ __html: htmlContent }} /> : 'Không có mô tả chi tiết cho sản phẩm này.'}
              </p>

              {/* {product.notes && (
                <>
                  <h4 className="font-medium mb-2">Ghi chú thêm:</h4>
                  <p className="text-gray-700 mb-4">{product.notes}</p>
                </>
              )} */}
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
      <div className="my-4 p-4">
        <RelatedProducts
          currentProductId={product._id}
          categorySlug={product.category?.slug}
        />
      </div>
    </div>
  )
}

export default ProductDetails
