import React from 'react'
import { getAllCategories } from '@/actions/categories.action'
import CategoryList from '@/components/categories/category-list'

const page = async () => {
  const result = await getAllCategories();
  console.log(result);
  return (
    <div className="container mx-auto py-10">
      <CategoryList data={result || []} />
    </div>
  )
}

export default page
