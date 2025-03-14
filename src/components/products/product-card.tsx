
import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { ProductType } from '@/models/product.model';
import { formatMoney } from '@/lib/utils';
import Link from 'next/link';

interface ProductCardProps {
  product: ProductType;
}

export default function ProductCard ({ product }: ProductCardProps) {
  return (

    <Link href={`/product/${product.slug}`} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      {product.priority && (
        <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-2 py-1 text-xs rounded-full">
          Hàng mới
        </div>
      )}
      
      <div className="aspect-square overflow-hidden">
        <img 
          src={product.media?.[0] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{product.name + " siêu dễ thương cute"}</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl font-bold text-red-500">
              {product.price === 0 ? "Miễn Phí" : formatMoney(product.price)}
            </p>
            <p className="text-sm text-gray-500">Còn {product.quantity} sản phẩm</p>
          </div>

        </div>
      </div>
    </Link>
  );
}