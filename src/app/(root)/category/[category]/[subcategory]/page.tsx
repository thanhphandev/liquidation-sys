import { getAllParentCategories } from '@/actions/categories.action'
import { getProductsBySubcategory } from '@/actions/products.action'
import ProductFilter from '@/components/products/product-filter'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 30

export async function generateStaticParams() {
  const categories = await getAllParentCategories()
  const staticParams = []

  for (const category of categories) {
    if (category.subcategories?.length > 0) {
      for (const subcategory of category.subcategories) {
        staticParams.push({
          category: category.slug,
          subcategory: subcategory.slug,
        })
      }
    }
  }

  return staticParams
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>
}) {
  const paramsData = await params
  const categorySlug = paramsData.category
  const subcategorySlug = paramsData.subcategory

  const { subcategory, category } = await getProductsBySubcategory(subcategorySlug, 1, 1)

  return {
    title: `${subcategory} - ${category}`,
    description: `Mua bán thanh lý ${subcategory} thuộc danh mục ${category} giá tốt nhất tại Thanh Lý Long Xuyên.`,
    keywords: [`${subcategory} thanh lý`, `${category} giá rẻ`, `mua bán ${subcategory}`],
    openGraph: {
      title: `${subcategory} - ${category} | Thanh Lý Long Xuyên`,
      description: `Khám phá các sản phẩm ${subcategory} được thanh lý với giá tốt nhất.`,
      url: `/category/${categorySlug}/${subcategorySlug}`,
      siteName: 'Thanh Lý Long Xuyên',
      type: 'website',
    },
  }
}

const SubcategoryPage = async ({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>
}) => {
  const paramsData = await params
  const categorySlug = paramsData.category
  const subcategorySlug = paramsData.subcategory

  const { products, total, category, subcategory } = await getProductsBySubcategory(
    subcategorySlug,
    1,
    30
  )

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
          <li>
            <Link
              href={`/category/${categorySlug}`}
              className="text-slate-500 hover:text-primary transition-colors"
            >
              {category || 'Danh mục'}
            </Link>
          </li>
          <li>
            <ChevronRight className="size-4 mx-1.5 text-slate-400" />
          </li>
          <li className="text-slate-900 font-semibold">{subcategory}</li>
        </ol>
        <div className="flex items-center gap-3 mt-3">
          <span className="w-1.5 h-7 rounded-full bg-rose-600 shrink-0" />
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {subcategory}
          </h1>
        </div>
      </nav>
      <ProductFilter
        initialProducts={products}
        total={total}
        categorySlug={categorySlug}
        subcategorySlug={subcategorySlug}
      />
    </div>
  )
}

export default SubcategoryPage
