import { searchProducts } from '@/actions/products.action';
import SearchProductFilter from '@/components/products/search-product';
import { Metadata } from 'next';
import Link from 'next/link';
import React from 'react'

interface SearchPageProps { searchParams: Promise<{ [key: string]: string }> }

export async function generateMetadata({
    searchParams
}: SearchPageProps): Promise<Metadata> {
    const query = (await searchParams).q;

    return {
        title: `Tìm kiếm: ${query} | Thanh Lý Long Xuyên`,
        description: `Kết quả tìm kiếm cho ${query} - Thanh Lý Long Xuyên`,
        keywords: [`${query} thanh lý`, `mua bán ${query}`, `${query} giá rẻ`],
        openGraph: {
            title: `Tìm kiếm: ${query} | Thanh Lý Long Xuyên`,
            description: `Kết quả tìm kiếm cho ${query} - Thanh Lý Long Xuyên`,
            url: `/search?q=${encodeURIComponent(query)}`,
            siteName: "Thanh Lý Long Xuyên",
            type: "website",
        },
    };
}

const Page = async ({ searchParams }: SearchPageProps) => {
    const keyword = (await searchParams).q;
    const products = await searchProducts({
        query: keyword
    });
    return (
        <div className='container py-4'>
            <nav className="p-4 text-sm">
            <ol className="flex items-center space-x-1">
                    <li><Link href="/" className="text-gray-500 font-bold hover:text-primary">Trang chủ</Link></li>
                    <li><span className="text-gray-400 mx-1">/</span></li>
                    <li><Link href={`/search?q=${keyword}`}>Tìm kiếm: {keyword}</Link></li>
                </ol>
                <h1 className="text-2xl font-bold my-4">Từ khóa: {keyword}</h1>
            </nav>
            <SearchProductFilter initialProducts={products} query={keyword} />
        </div>
    )
}

export default Page
