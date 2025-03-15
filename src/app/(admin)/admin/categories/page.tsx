import React from 'react'
import { getAllCategories } from '@/actions/categories.action'
import CategoryList from '@/components/categories/CategoryList'

const page = async () => {
  const result = await getAllCategories();
  return (
    <div className="container mx-auto py-10">
      <CategoryList data={result || []} />
    </div>
  )
}

export default page
