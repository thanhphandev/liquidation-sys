'use client';

import React, { useState } from 'react';
import ProductCard from '@/components/products/product-card';
import { getProductsByCategory } from '@/actions/products.action';
import { IProductDetails } from '@/types';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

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
        <div className="space-y-6">
            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>

            {/* Load More Button */}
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
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Đang tải...
                            </>
                        ) : (
                            <>
                                <span className="font-semibold group-hover:text-white transition-colors">
                                    Xem thêm ({total - products.length} sản phẩm)
                                </span>
                            </>
                        )}
                    </Button>
                </div>
            )}
        </div>
    );
};

export default CategoryProductList;
