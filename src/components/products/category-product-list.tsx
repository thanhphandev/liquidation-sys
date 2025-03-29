'use client';

import React, { useState } from 'react';
import ProductCard from '@/components/products/product-card';
import { getProductsByCategory } from '@/actions/products.action';
import { IProductDetails } from '@/types';

interface CategoryProductListProps {
    categorySlug: string;
    initialProducts: IProductDetails[];
    total: number;
}

const CategoryProductList: React.FC<CategoryProductListProps> = ({
    categorySlug,
    initialProducts,
    total,
}) => {
    const [products, setProducts] = useState<IProductDetails[]>(initialProducts);
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const loadMore = async () => {
        if (isLoading) return;
        setIsLoading(true);
        const nextPage = currentPage + 1;
        const { products: newProducts } = await getProductsByCategory(categorySlug, nextPage, 6);
        setProducts([...products, ...newProducts]);
        setCurrentPage(nextPage);
        setIsLoading(false);
    };

    return (
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4 gap-1">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
            {products.length < total && (
                <div className="mt-6 text-center">
                    <button
                        onClick={loadMore}
                        disabled={isLoading}
                        className={`
                            px-6 py-1.5 rounded-sm overflow-hidden
                            bg-gradient-to-r from-purple-600 to-indigo-700 
                            text-white font-medium shadow-lg
                            hover:shadow-xl hover:from-purple-700 hover:to-indigo-800
                            transform hover:-translate-y-0.5 transition-all duration-300
                            ${isLoading ? 'opacity-70 cursor-not-allowed' : 'animate-pulse-subtle'}
                          `}
                    >
                        {isLoading ? 'Đang tải...' : 'Xem thêm'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CategoryProductList;
