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
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
            {products.length < total && (
                <div className="mt-6 text-center">
                    <button
                        onClick={loadMore}
                        disabled={isLoading}
                        className={`px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition ${isLoading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                    >
                        {isLoading ? 'Đang tải...' : 'Tải thêm sản phẩm'}
                    </button>
                </div>
            )}
        </div>
    );
};

export default CategoryProductList;
