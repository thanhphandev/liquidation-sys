import { getAllParentCategories } from '@/actions/categories.action';
import { getProductsByCategory } from '@/actions/products.action';
import ProductFilter from '@/components/products/product-filter';
import Link from 'next/link';
import React from 'react'

export const revalidate = 30;

export async function generateStaticParams() {
    const categories = await getAllParentCategories();
    return categories.map((category) => ({
        category: category.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
    const categorySlug = (await params).category
    const { category } = await getProductsByCategory(categorySlug, 1, 1);

    return {
        title: `${category}`,
        description: `Tìm kiếm và mua các sản phẩm thanh lý thuộc danh mục ${category} với giá tốt nhất.`,
        keywords: [`${category} thanh lý`, `mua bán ${category}`, `thanh lý ${category} giá rẻ`],
        openGraph: {
            title: `${category} | Thanh Lý Long Xuyên`,
            description: `Tìm kiếm các sản phẩm thanh lý thuộc danh mục ${category} với giá tốt nhất.`,
            url: `/category/${categorySlug}`,
            siteName: "Thanh Lý Long Xuyên",
            type: "website",
        },
    };
}

const CategoryPage = async ({ params }: { params: Promise<{ category: string }> }) => {
    const categorySlug = (await params).category;

    const { products, total, category } = await getProductsByCategory(categorySlug, 1, 30);
    return (
        <div className='container py-4'>
            <nav className="p-4 text-sm">
                <ol className="flex items-center space-x-1">
                    <li><Link href="/" className="text-gray-500 font-bold hover:text-primary">Trang chủ</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/category/${categorySlug}`}>{category}</Link></li>
                </ol>
                <h1 className="text-2xl font-bold my-4">{category}</h1>
            </nav>
            <ProductFilter initialProducts={products} total={total} categorySlug={categorySlug} />
        </div>
    )
}

export default CategoryPage