'use client'

import 'quill/dist/quill.snow.css'
import type { IProductDetails } from '@/types'
import { useEffect, useState } from 'react'
import RelatedProducts from './related-products'
import { formatDate, formatMoney, generateShareUrl } from '@/lib/utils'
import {
  Clock,
  ShoppingBag,
  ShoppingCart,
  TimerReset,
  Menu,
  Phone,
  MapPinCheckInside,
  Share2,
  ChevronRight,
  Minus,
  Plus,
  Info,
  Package2,
  CheckCircle2,
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import ProductGallery from './product-gallery'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/stores/cart-store'
import { useSessionStore } from '@/stores/session-store'
import { useSettingsStore } from '@/stores/settings-store'
import formatPhoneNumber from '@/helpers/formatPhoneNumber'

interface IProductDetailsProps {
  product: IProductDetails
}

const ProductDetails = ({ product }: IProductDetailsProps) => {
  const { addToCart, cartProducts } = useCartStore()
  const { user } = useSessionStore()
  const { settings } = useSettingsStore()

  const isCollaborator = user?.role === 'collaborator'
  const referralCode = user?.referralCode || ''
  const contactPhone = settings?.contactPhone || '0974059437'

  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const router = useRouter()
  const [htmlContent, setHtmlContent] = useState('')

  const cartItem = cartProducts.find((item) => item._id === product._id)

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10)
    if (!Number.isNaN(value) && value > 0 && value <= product.quantity) {
      setQuantity(value)
    }
  }

  const handleBuyNow = (selectedQty: number) => {
    if (product.quantity === 0) {
      toast.error('Sản phẩm đã hết hàng')
      return
    }

    const existingQty = cartItem?.quantity || 0
    const remainingStock = Math.max(0, product.quantity - existingQty)
    const qtyToAdd = Math.min(selectedQty, remainingStock)

    if (qtyToAdd > 0) {
      addToCart(
        {
          _id: product._id,
          name: product.name,
          slug: product.slug,
          price: product.price,
          image: product.media?.[0] || '',
          quantity: qtyToAdd,
          maxQuantity: product.quantity,
        },
        qtyToAdd
      )
    }

    setQuantity(1)
    router.push('/checkout')
  }

  const handleAddToCart = () => {
    if (product.quantity === 0) {
      toast.error('Sản phẩm đã hết hàng')
      return
    }

    const totalQuantityInCart = (cartItem?.quantity || 0) + quantity
    if (totalQuantityInCart > product.quantity) {
      toast.error('Số lượng sản phẩm trong giỏ đã đạt giới hạn tồn kho.')
      return
    }

    addToCart(
      {
        _id: product._id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        quantity,
        maxQuantity: product.quantity,
        image: product.media?.[0] || '',
      },
      quantity
    )

    setQuantity(1)
    toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`)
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

  const calculateDiscount = () => {
    if (!product.original_price || product.original_price <= product.price) return 0
    const diff = product.original_price - product.price
    return Math.round((diff / product.original_price) * 100)
  }

  const discount = calculateDiscount()

  useEffect(() => {
    if (product.description) {
      setHtmlContent(product.description)
    }
  }, [product])

  const categoryListName = product.category.map((e) => e.name)
  const categoryListId = product.category.map((e) => e._id)

  return (
    <div className="min-h-screen pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="py-4 text-sm">
          <ol className="flex items-center flex-wrap gap-y-1">
            <li>
              <Link href="/" className="text-slate-500 hover:text-primary font-medium transition-colors">
                Trang chủ
              </Link>
            </li>
            <li>
              <ChevronRight className="size-4 mx-1.5 text-slate-400" />
            </li>
            {product.category[0] && (
              <>
                <li>
                  <Link
                    href={`/category/${product.category[0].slug}`}
                    className="text-slate-500 hover:text-primary transition-colors"
                  >
                    {product.category[0].name}
                  </Link>
                </li>
                <li>
                  <ChevronRight className="size-4 mx-1.5 text-slate-400" />
                </li>
              </>
            )}
            <li className="text-slate-900 font-semibold truncate max-w-[180px] sm:max-w-sm">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* Product Main Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
            {/* Product Gallery - Left */}
            <div className="md:col-span-1 lg:col-span-5">
              <div className="relative rounded-xl overflow-hidden border border-slate-100 bg-slate-50/50">
                <ProductGallery
                  media={
                    product.media.length > 0
                      ? product.media
                      : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e']
                  }
                />

                {product.priority && (
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm z-10">
                    HÀNG MỚI NHẬP
                  </div>
                )}
              </div>
            </div>

            {/* Product Info - Middle */}
            <div className="md:col-span-1 lg:col-span-4 flex flex-col justify-between gap-6">
              <div>
                {/* Title & Share */}
                <div className="flex justify-between items-start gap-3 mb-4">
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug tracking-tight">
                    {product.name}
                  </h1>

                  {isCollaborator && (
                    <button
                      type="button"
                      onClick={handleShareProduct}
                      className="shrink-0 bg-slate-100 text-slate-700 hover:bg-primary hover:text-white p-2.5 rounded-xl transition-colors cursor-pointer"
                      title="Chia sẻ sản phẩm với mã giới thiệu của bạn"
                      aria-label="Chia sẻ sản phẩm"
                    >
                      <Share2 size={18} />
                    </button>
                  )}
                </div>

                {/* Price Box */}
                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 mb-5">
                  <div className="flex items-baseline flex-wrap gap-3">
                    <span
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
                        product.price === 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
                    </span>

                    {discount > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-400 line-through">
                          {formatMoney(product.original_price || 0)}
                        </span>
                        <span className="bg-rose-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          -{discount}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Stock & Quantity */}
                <div className="flex flex-col gap-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Package2 className="size-4 text-slate-500" />
                    <span
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                        product.quantity > 0 ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {product.quantity > 0 ? (
                        <>
                          <CheckCircle2 className="size-4" />
                          Còn {product.quantity} sản phẩm tại kho
                        </>
                      ) : (
                        'Tạm hết hàng'
                      )}
                    </span>
                  </div>

                  {product.quantity > 0 && (
                    <div className="flex items-center gap-3">
                      <label htmlFor="quantity" className="text-sm font-medium text-slate-700">
                        Số lượng:
                      </label>
                      <div className="inline-flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                        <button
                          type="button"
                          onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                          className="flex items-center justify-center size-9 bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40"
                          aria-label="Giảm số lượng"
                          disabled={quantity <= 1}
                        >
                          <Minus className="size-4" />
                        </button>
                        <input
                          type="number"
                          id="quantity"
                          min="1"
                          max={product.quantity}
                          value={quantity}
                          onChange={handleQuantityChange}
                          className="w-12 h-9 text-center border-x border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset text-sm font-semibold text-slate-800"
                        />
                        <button
                          type="button"
                          onClick={() => quantity < product.quantity && setQuantity(quantity + 1)}
                          className="flex items-center justify-center size-9 bg-slate-50 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40"
                          aria-label="Tăng số lượng"
                          disabled={quantity >= product.quantity}
                        >
                          <Plus className="size-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Timestamps */}
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-500 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="size-3.5" />
                    <span>Đăng ngày: {formatDate(product.createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <TimerReset className="size-3.5" />
                    <span>Cập nhật: {formatDate(product.updatedAt)}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Buy Now + Add to Cart + Call) */}
              {product.quantity > 0 ? (
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleBuyNow(quantity)}
                    className="w-full bg-rose-600 hover:bg-rose-700 active:scale-[0.99] text-white py-3.5 px-5 rounded-xl font-bold text-base flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-colors duration-200 cursor-pointer"
                  >
                    <ShoppingBag className="size-5" />
                    <span>Mua Ngay</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="bg-primary hover:bg-primary-dark active:scale-[0.99] text-white py-2.5 px-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 shadow-xs hover:shadow-md transition-colors duration-200 cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingCart className="size-4 shrink-0" />
                      <span>Thêm Vào Giỏ</span>
                    </button>

                    <a
                      href={`tel:${contactPhone}`}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 py-2.5 px-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      title={`Gọi ${formatPhoneNumber(contactPhone)}`}
                    >
                      <Phone className="size-4 shrink-0" />
                      <span>Gọi Ngay</span>
                    </a>
                  </div>
                </div>
              ) : (
                <div className="bg-rose-50 border border-rose-200 text-center text-rose-700 p-3.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium">
                  <Info className="size-5 shrink-0" />
                  <span>Sản phẩm hiện đã hết hàng</span>
                </div>
              )}
            </div>

            {/* Technical Specifications - Right */}
            <div className="md:col-span-2 lg:col-span-3">
              <div className="bg-slate-50/90 border border-slate-200/70 rounded-xl p-4 sm:p-5 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-3 pb-2.5 border-b border-slate-200 flex items-center gap-2">
                    <Info className="size-4 text-primary shrink-0" />
                    <span>Thông Số Kỹ Thuật</span>
                  </h3>

                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-slate-200/70">
                      <tr>
                        <td className="py-2 text-slate-500 w-2/5 font-medium">Danh mục</td>
                        <td className="py-2 text-slate-800 font-medium">
                          {categoryListName.join(', ') || 'Chưa phân loại'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-slate-500 font-medium">Kích thước</td>
                        <td className="py-2 text-slate-800">{product.dimensions || '-'}</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-slate-500 font-medium">Trạng thái</td>
                        <td className="py-2 text-slate-800">
                          {product.priority ? 'Sản phẩm nổi bật' : 'Thông thường'}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 text-slate-500 font-medium">Màu sắc</td>
                        <td className="py-2 text-slate-800">{product.color || 'Như hình ảnh'}</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-slate-500 font-medium">Chất liệu</td>
                        <td className="py-2 text-slate-800">{product.material || '-'}</td>
                      </tr>
                      <tr>
                        <td className="py-2 text-slate-500 font-medium">Xuất xứ</td>
                        <td className="py-2 text-slate-800">{product.origin || '-'}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Shipping Information */}
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-2.5">
                    <MapPinCheckInside className="size-4 text-rose-600 shrink-0" />
                    <span>Thông tin bán &amp; giao hàng</span>
                  </h3>

                  <ul className="text-xs sm:text-sm flex flex-col gap-2 text-slate-600 leading-relaxed">
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Đặt mua trực tuyến hoặc đến xem trực tiếp tại kho hàng.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Tất cả sản phẩm hiển thị đều có sẵn tại kho.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-rose-500 font-bold">•</span>
                      <span>Liên hệ hotline để được hỗ trợ giao hàng nhanh chóng.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden mb-8">
          <div className="border-b border-slate-200">
            <div className="flex overflow-x-auto no-scrollbar px-2">
              <button
                type="button"
                onClick={() => setActiveTab('description')}
                className={`py-3.5 px-5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === 'description'
                    ? 'border-rose-600 text-rose-600'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                <Menu className="size-4 inline-block mr-2" />
                Mô Tả Sản Phẩm
              </button>

              {product.defects && product.defects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('notes')}
                  className={`py-3.5 px-5 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                    activeTab === 'notes'
                      ? 'border-rose-600 text-rose-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Info className="size-4 inline-block mr-2" />
                  Lưu ý sử dụng
                </button>
              )}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                {htmlContent ? (
                  <div
                    className="ql-editor !p-0 text-slate-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: htmlContent }}
                  />
                ) : (
                  <p className="text-slate-500 italic text-sm">
                    Không có mô tả chi tiết cho sản phẩm này.
                  </p>
                )}
              </div>
            )}

            {activeTab === 'notes' && product.defects && product.defects.length > 0 && (
              <div>
                <h3 className="text-base font-semibold mb-3 text-slate-900">Lưu ý khi sử dụng</h3>
                <div className="flex gap-2 flex-wrap">
                  {product.defects.map((defect, index) => (
                    <div
                      key={index}
                      className="bg-amber-50 text-amber-800 px-3 py-2 rounded-xl border border-amber-200 text-sm"
                    >
                      {defect}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <RelatedProducts currentProductId={product._id} categorySlugs={categoryListId} />
      </div>
    </div>
  )
}

export default ProductDetails
