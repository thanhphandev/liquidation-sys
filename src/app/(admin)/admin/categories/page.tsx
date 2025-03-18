import { getAllParentCategories } from '@/actions/categories.action'
import CategoryList from '@/components/categories/CategoryList'

const page = async () => {
  const result = await getAllParentCategories();
  return (
    <div className="container mx-auto py-10">
      <CategoryList data={result || []} />
    </div>
  )
}

export default page
