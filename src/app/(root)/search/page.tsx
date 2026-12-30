import { searchProducts } from '@/actions/products.action'
import SearchProductFilter from '@/components/products/search-product'
import { ChevronRight } from 'lucide-react'
import { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string }>
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = (await searchParams).q || ''

  return {
    title: `Tìm kiếm: ${query} | Thanh Lý Long Xuyên`,
    description: `Kết quả tìm kiếm cho ${query} - Thanh Lý Long Xuyên`,
    keywords: [`${query} thanh lý`, `mua bán ${query}`, `${query} giá rẻ`],
    openGraph: {
      title: `Tìm kiếm: ${query} | Thanh Lý Long Xuyên`,
      description: `Kết quả tìm kiếm cho ${query} - Thanh Lý Long Xuyên`,
      url: `/search?q=${encodeURIComponent(query)}`,
      siteName: 'Thanh Lý Long Xuyên',
      type: 'website',
    },
  }
}

const Page = async ({ searchParams }: SearchPageProps) => {
  const keyword = (await searchParams).q || ''
  const products = await searchProducts({
    query: keyword,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center flex-wrap text-sm gap-y-1">
          <li>
            <Link href="/" className="text-slate-500 font-medium hover:text-primary transition-colors">
              Trang chủ
            </Link>
          </li>
          <li>
            <ChevronRight className="size-4 mx-1.5 text-slate-400" />
          </li>
          <li className="text-slate-900 font-semibold">Tìm kiếm: {keyword}</li>
        </ol>
        <div className="flex items-center gap-3 mt-3">
          <span className="w-1.5 h-7 rounded-full bg-rose-600 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Kết quả cho &ldquo;{keyword}&rdquo;
          </h1>
        </div>
      </nav>
      <SearchProductFilter initialProducts={products} query={keyword} />
    </div>
  )
}

export default Page
