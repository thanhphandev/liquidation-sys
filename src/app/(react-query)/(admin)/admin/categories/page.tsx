import CategoryList from '@/components/categories/CategoryList'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách danh mục',
  description: 'Danh sách danh mục trong hệ thống',
}

const page = async () => {
  return (
    <div className="container mx-auto py-10">
      <CategoryList />
    </div>
  )
}

export default page
