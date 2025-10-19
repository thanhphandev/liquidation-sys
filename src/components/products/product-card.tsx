'use client'

import { ShoppingCart, Share2, Star } from 'lucide-react'
import { formatMoney } from '@/lib/utils'
import Link from 'next/link'
import { IProductDetails } from '@/types'
import Image from 'next/image'
import { useCartStore } from '@/stores/cart-store'
import { toast } from 'react-hot-toast'
import { useSessionStore } from '@/stores/session-store'
import { generateShareUrl } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

interface ProductCardProps {
  product: IProductDetails;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const { user } = useSessionStore();

  const referralCode = user?.referralCode || '';
  const isCollaborator = user?.role === 'collaborator';

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const cartProduct = {
      _id: product._id,
      name: product.name,
      slug: product.slug,
      quantity: 1,
      price: product.price,
      image: product.media?.[0] || '/default-product-image.png',
    }

    addToCart(cartProduct);
    toast.success('Đã thêm vào giỏ hàng');
  }

  const handleShareProduct = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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
  const productImage = product.media?.[0] || '/default-product-image.png';

  return (
    <Link href={`/product/${product.slug}`} className="block h-full">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className="h-full"
      >
        <Card className="group overflow-hidden transition-all duration-300 border border-transparent bg-white/80 backdrop-blur hover:border-primary/40 shadow-sm hover:shadow-2xl h-full flex flex-col rounded-2xl">
          <div className="relative overflow-hidden bg-gray-50">
            <div className="aspect-square relative">
              <Image
                src={productImage}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
              {product.priority && (
                <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 shadow-lg text-xs font-bold">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Hàng mới về
                </Badge>
              )}
              {discount > 0 && (
                <Badge variant="destructive" className="shadow-md text-xs font-bold">
                  -{discount}%
                </Badge>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {isCollaborator && (
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-9 w-9 rounded-full shadow-lg bg-white/90 hover:bg-white"
                  onClick={handleShareProduct}
                  title="Chia sẻ sản phẩm"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          <CardContent className="p-4 sm:p-5 flex flex-col flex-grow">
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 line-clamp-2 min-h-[2.75rem] mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            <div className="mt-auto space-y-2">
              <div className="flex items-baseline gap-2">
                <p className={`text-lg font-bold ${discount > 0 ? 'text-red-600' : 'text-gray-900'}`}>
                  {product.price === 0 ? 'Miễn Phí' : formatMoney(product.price)}
                </p>
                {discount > 0 && (
                  <p className="text-xs text-gray-500 line-through">
                    {formatMoney(product.original_price || 0)}
                  </p>
                )}
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full mt-1 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 rounded-full"
                size="sm"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Thêm vào giỏ
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  )
}