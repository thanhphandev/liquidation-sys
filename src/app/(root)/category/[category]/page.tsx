import { getAllParentCategories } from '@/actions/categories.action'
import { getProductsByCategory } from '@/actions/products.action'
import ProductFilter from '@/components/products/product-filter'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export const revalidate = 30

export async function generateStaticParams() {
  const categories = await getAllParentCategories()
  return categories.map((category) => ({
    category: category.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const categorySlug = (await params).category
  const { category } = await getProductsByCategory(categorySlug, 1, 1)

  return {
    title: `${category}`,
    description: `Tìm kiếm và mua các sản phẩm thanh lý thuộc danh mục ${category} với giá tốt nhất.`,
    keywords: [`${category} thanh lý`, `mua bán ${category}`, `thanh lý ${category} giá rẻ`],
    openGraph: {
      title: `${category} | Thanh Lý Long Xuyên`,
      description: `Tìm kiếm các sản phẩm thanh lý thuộc danh mục ${category} với giá tốt nhất.`,
      url: `/category/${categorySlug}`,
      siteName: 'Thanh Lý Long Xuyên',
      type: 'website',
    },
  }
}

const CategoryPage = async ({ params }: { params: Promise<{ category: string }> }) => {
  const categorySlug = (await params).category
  const { products, total, category } = await getProductsByCategory(categorySlug, 1, 30)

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
          <li className="text-slate-900 font-semibold">{category}</li>
        </ol>
        <div className="flex items-center gap-3 mt-3">
          <span className="w-1.5 h-7 rounded-full bg-rose-600 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {category}
          </h1>
        </div>
      </nav>
      <ProductFilter initialProducts={products} total={total} categorySlug={categorySlug} />
    </div>
  )
}

export default CategoryPage
