'use client';

import React, { useState } from 'react';
import ProductCard from '@/components/products/product-card';
import { getProductsByCategory } from '@/actions/products.action';
import { IProductDetails } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { CategoryType } from '@/models/category.model';
import Link from 'next/link';

interface CategoryProductListProps {
  category: CategoryType;
  initialProducts: IProductDetails[];
  total: number;
}

const CategoryProductList: React.FC<CategoryProductListProps> = ({
  category,
  initialProducts,
  total,
}) => {
  const [products, setProducts] = useState<IProductDetails[]>(initialProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    if (isLoading || products.length >= total) return;
    setIsLoading(true);
    try {
      const nextPage = currentPage + 1;
      const { products: newProducts } = await getProductsByCategory(
        category?.slug || '',
        nextPage,
        6
      );
      setProducts((prev) => [...prev, ...newProducts]);
      setCurrentPage(nextPage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section key={category._id} className="space-y-6 px-4 py-6 md:px-6 md:py-8 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-2xl font-bold md:text-3xl">{category.name}</h2>
        <Link
          href={`/category/${category.slug}`}
          className="flex items-center gap-2 font-semibold text-primary hover:text-primary-dark transition-colors"
        >
          Xem tất cả
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Grid responsive: 2 cột trên mobile, tăng dần theo màn hình */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      {/* Nút "Xem thêm" */}
      {products.length < total && (
        <div className="flex justify-center pt-4">
          <Button
            onClick={loadMore}
            disabled={isLoading}
            variant="outline"
            size="lg"
            className="group relative overflow-hidden bg-gradient-to-r from-primary/10 to-primary/5 hover:from-primary hover:to-primary/90 border-2 border-primary/20 hover:border-primary transition-all duration-300 hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Đang tải...
              </>
            ) : (
              <span className="font-semibold group-hover:text-white transition-colors">
                Xem thêm ({total - products.length} sản phẩm)
              </span>
            )}
          </Button>
        </div>
      )}
    </section>
  );
};

export default CategoryProductList;