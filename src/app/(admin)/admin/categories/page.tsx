import { getAllParentCategories } from '@/actions/categories.action'
import CategoryList from '@/components/categories/CategoryList'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách danh mục',
  description: 'Danh sách danh mục trong hệ thống',
}

export const dynamic = "force-dynamic"

const page = async () => {
  const result = await getAllParentCategories();
  return (
    <div className="container mx-auto py-10">
      <CategoryList data={result || []} />
    </div>
  )
}

export default page
