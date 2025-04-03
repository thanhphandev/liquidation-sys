'use client'

import type { IProductDetails } from '@/types'
import { useEffect, useState } from 'react'
import RelatedProducts from './related-products'
import { formatDate, formatMoney, generateShareUrl } from '@/lib/utils'
import {
  Clock, ShoppingBag, TimerReset, Menu, Phone,
  MapPinCheckInside, Share2, ChevronRight, Heart,
  Minus, Plus, Info, Package2
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import ProductGallery from './product-gallery'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/stores/cart-store'
import { useSessionStore } from '@/stores/session-store'
import useSettingsStore from '@/stores/settings-store'

interface IProductDetailsProps {
  product: IProductDetails
}

const ProductDetails = ({ product }: IProductDetailsProps) => {
  const { addToCart, cartProducts } = useCartStore();
  const { user } = useSessionStore();
  const { settings } = useSettingsStore();

  const isCollaborator = user?.role === 'collaborator';
  const referralCode = user?.referralCode || "";

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const router = useRouter();
  const [htmlContent, setHtmlContent] = useState("");

  const cartItem = cartProducts.find((item) => item._id === product._id);
  const totalQuantityInCart = cartItem ? cartItem.quantity + quantity : quantity;

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value)
    if (value > 0 && value <= product.quantity) {
      setQuantity(value)
    }
  }

  const handleCheckout = (quantity: number) => {
    if (product.quantity === 0) {
      toast.error('Sản phẩm đã hết hàng')
      return;
    }

    if (totalQuantityInCart > product.quantity) {
      toast.error(`Chỉ còn ${product.quantity} sản phẩm trong kho.`);
      return;
    }

    addToCart({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.media[0],
      quantity: quantity,
    }, quantity)

    setQuantity(1);

    router.push('/checkout')
  }


  const handleAddToCart = () => {
    if (product.quantity === 0) {
      toast.error('Sản phẩm đã hết hàng')
      return;
    };

    if (totalQuantityInCart > product.quantity) {
      toast.error(`Chỉ còn ${product.quantity} sản phẩm trong kho.`);
      return;
    }

    const cartProductData = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      quantity,
      image: product.media[0],
    };

    addToCart(cartProductData, quantity);
    setQuantity(1);
    toast.success(`Đã thêm ${quantity} sản phẩm vào giỏ hàng`);
  };

  const handleShareProduct = () => {
    const shareLink = generateShareUrl(referralCode, `product/${product.slug}`);

    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Xem sản phẩm ${product.name} ngay!`,
        url: shareLink
      })
        .then(() => toast.success('Sản phẩm đã được chia sẻ'))
        .catch(() => toast.error('Bạn đã hủy chia sẻ'));
    } else {
      navigator.clipboard.writeText(shareLink)
        .then(() => toast.success('Đã sao chép link sản phẩm!'))
        .catch(() => toast.error('Lỗi khi sao chép link!'));
    }
  };

  const calculateDiscount = () => {
    if (!product.original_price || product.original_price <= product.price) return 0
    const diff = product.original_price - product.price
    return Math.round((diff / product.original_price) * 100)
  }

  const discount = calculateDiscount()

  useEffect(() => {
    if (product.description) {
      setHtmlContent(product.description);
    }
  }, [product]);

  const categoryListName = product.category.map(e => e.name);
  const categoryListId = product.category.map(e => e._id);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="py-4 text-sm">
          <ol className="flex items-center flex-wrap">
            <li>
              <Link href="/" className="text-primary hover:text-primary-dark font-medium">
                Trang chủ
              </Link>
            </li>
            <li>
              <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
            </li>
            {product.category[0] && (
              <>
                <li>
                  <Link href={`/category/${product.category[0]._id}`} className="text-gray-600 hover:text-primary">
                    {product.category[0].name}
                  </Link>
                </li>
                <li>
                  <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
                </li>
              </>
            )}
            <li className="text-gray-900 font-medium truncate max-w-xs">{product.name}</li>
          </ol>
        </nav>

        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 lg:p-6">
            {/* Product Gallery - Left Column */}
            <div className="md:col-span-1 lg:col-span-1">
              <div className="relative rounded-lg overflow-hidden">
                <ProductGallery
                  media={product.media.length > 0 ? product.media : ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e']}
                />

                {/* Product Status Badge */}
                <div className="absolute right-3 top-3 z-10">
                  {product.quantity > 0 ? (
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      Còn hàng
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      Hết hàng
                    </span>
                  )}
                </div>

                {/* Featured Badge */}
                {product.priority && (
                  <div className="absolute left-3 top-3 z-10">
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      Sản phẩm nổi bật
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Product Info - Middle Column */}
            <div className="md:col-span-1 lg:col-span-1 flex flex-col justify-between">
              <div>
                {/* Product Title and Share Button */}
                <div className="flex justify-between items-start mb-3">
                  <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">{product.name}</h1>

                  {isCollaborator && (
                    <button
                      onClick={handleShareProduct}
                      className="bg-blue-100 text-blue-700 hover:bg-blue-200 p-2 rounded-full transition-colors duration-300"
                      title="Chia sẻ sản phẩm với mã giới thiệu của bạn"
                    >
                      <Share2 size={20} />
                    </button>
                  )}
                </div>

                {/* Price Display */}
                <div className="flex items-center space-x-4 mb-5">
                  <span className="text-2xl md:text-3xl font-bold text-red-600">
                    {product.price === 0 ? "Miễn Phí" : formatMoney(product.price)}
                  </span>

                  {discount > 0 && (
                    <div className="flex items-center gap-2">
                      <p className="text-sm text-gray-500 line-through">
                        {formatMoney(product.original_price || 0)}
                      </p>
                      <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-md">
                        -{discount}%
                      </span>
                    </div>
                  )}
                </div>

                {/* Stock Information & Quantity Selector */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Package2 className="h-5 w-5 text-gray-500" />
                    <span className={`text-sm font-medium ${product.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.quantity > 0 ? `Còn ${product.quantity} sản phẩm` : 'Hết hàng'}
                    </span>
                  </div>

                  {product.quantity > 0 && (
                    <div className="flex items-center gap-3">
                      <label htmlFor="quantity" className="text-sm font-medium text-gray-700">Số lượng:</label>
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                          className="flex items-center justify-center w-8 h-8 bg-gray-50 rounded-l-lg text-gray-600 hover:bg-gray-100 transition-colors"
                          aria-label="Giảm số lượng"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <input
                          type="number"
                          id="quantity"
                          min="1"
                          max={product.quantity}
                          value={quantity}
                          onChange={handleQuantityChange}
                          className="w-12 h-8 text-center border-x border-gray-300 focus:outline-none text-gray-700"
                        />
                        <button
                          onClick={() => quantity < product.quantity && setQuantity(quantity + 1)}
                          className="flex items-center justify-center w-8 h-8 bg-gray-50 rounded-r-lg text-gray-600 hover:bg-gray-100 transition-colors"
                          aria-label="Tăng số lượng"
                          disabled={quantity >= product.quantity}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              {product.quantity > 0 ? (
                <div className="flex flex-col space-y-3 mb-6">
                  <button
                    onClick={() => handleCheckout(quantity)}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white py-3 px-4 rounded-lg font-bold text-base flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:from-red-700 hover:to-red-800"
                  >
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Mua Ngay
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleAddToCart}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2.5 px-3 rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg hover:from-blue-700 hover:to-blue-800"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Thêm Vào Giỏ</span>
                    </button>

                    <button
                      onClick={() => window.open(`tel:${settings?.contactPhone || '0974059437'}`, '_blank')}
                      className="bg-gradient-to-r from-green-600 to-green-700 text-white py-2.5 px-3 rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg hover:from-green-700 hover:to-green-800"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Gọi Ngay</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 text-center text-red-800 p-3 rounded-lg mb-6 flex items-center justify-center">
                  <Info className="h-5 w-5 mr-2" />
                  Sản phẩm hiện đã hết hàng
                </div>
              )}

              {/* Product Meta Information */}
              <div className="flex flex-col gap-2 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Đăng ngày: {formatDate(product.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TimerReset className="h-4 w-4" />
                  <span>Cập nhật: {formatDate(product.updatedAt)}</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications - Right Column */}
            <div className="md:col-span-2 lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-4 h-full">
                <h3 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200 flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Thông Số Kỹ Thuật
                </h3>

                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="py-2.5 text-gray-600 w-1/3 font-medium">Danh mục</td>
                      <td className="py-2.5">{categoryListName.join(", ") || 'Chưa phân loại'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-gray-600 font-medium">Kích thước</td>
                      <td className="py-2.5">{product.dimensions || "-"}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-gray-600 font-medium">Trạng thái</td>
                      <td className="py-2.5">{product.priority ? 'Sản phẩm nổi bật' : 'Thông thường'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-gray-600 font-medium">Màu sắc</td>
                      <td className="py-2.5">{product.color || 'Như hình ảnh'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-gray-600 font-medium">Chất liệu</td>
                      <td className="py-2.5">{product.material || '-'}</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 text-gray-600 font-medium">Xuất xứ</td>
                      <td className="py-2.5">{product.origin || '-'}</td>
                    </tr>
                  </tbody>
                </table>

                {/* Shipping Information */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h3 className="flex items-center gap-2 text-sm font-semibold mb-3">
                    <MapPinCheckInside className="h-5 w-5 text-primary" />
                    Thông tin bán và giao hàng
                  </h3>

                  <ul className="text-sm flex flex-col gap-2 text-gray-700">
                    <li className="flex items-start gap-2">
                      <div className="min-w-4 mt-1">•</div>
                      <span>Quý khách có thể đặt mua trực tuyến trên website hoặc đến trực tiếp kho hàng.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="min-w-4 mt-1">•</div>
                      <span>Tất cả sản phẩm hiển thị trên website đều có sẵn tại kho.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="min-w-4 mt-1">•</div>
                      <span>Mọi thắc mắc vui lòng liên hệ bộ phận bán hàng để được hỗ trợ nhanh chóng.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setActiveTab('description')}
                className={`py-3 px-5 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === 'description'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
              >
                <Menu className="h-4 w-4 inline-block mr-2" />
                Mô Tả Sản Phẩm
              </button>

              {product.defects && product.defects.length > 0 && (
                <button
                  onClick={() => setActiveTab('notes')}
                  className={`py-3 px-5 text-sm font-medium border-b-2 whitespace-nowrap ${activeTab === 'notes'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                >
                  <Info className="h-4 w-4 inline-block mr-2" />
                  Lưu ý sử dụng
                </button>
              )}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-5">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                {htmlContent ? (
                  <div dangerouslySetInnerHTML={{ __html: htmlContent }} className="text-gray-700 leading-relaxed" />
                ) : (
                  <p className="text-gray-500 italic">Không có mô tả chi tiết cho sản phẩm này.</p>
                )}
              </div>
            )}

            {activeTab === 'notes' && product.defects && product.defects.length > 0 && (
              <div>
                <h3 className="text-lg font-medium mb-4 text-gray-900">Lưu ý khi sử dụng</h3>
                <div className="flex gap-2 flex-wrap">
                  {product.defects.map((defect, index) => (
                    <div key={index} className="bg-red-50 text-red-700 p-2 rounded-md border border-red-100 text-sm">
                      {defect}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mb-10">
          <RelatedProducts
            currentProductId={product._id}
            categorySlug={categoryListId}
          />
        </div>
      </div>
    </div>
  )
}

export default ProductDetails