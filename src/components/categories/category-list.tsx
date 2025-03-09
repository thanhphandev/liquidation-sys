"use client";

import { DataTable } from '@/components/categories/category-table';
import { Button } from '@/components/ui/button';
import { columns } from '@/components/categories/column';
import React, { useState } from 'react';
import { ModalAction } from '@/components/widgets/modal-action';
import { CategoryType } from '@/models/category.model';
import { CategoryForm } from './category-form';
import { toast } from 'react-hot-toast'
import { deleteCategory } from '@/actions/categories.action';

const CategoryList = ({ data }: { data: CategoryType[] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);

  const handleEdit = (category: CategoryType) => {
    setSelectedCategory(category);
    setIsOpen(true);
  };

  const handleDelete = async(category: CategoryType) => {
      try {
        const result = await deleteCategory(category._id);
        if(!result.success){
          toast.error(result.message || "Đã xảy ra lỗi");
        }
        toast.success("Danh mục đã được xóa thành công");
        
      } catch (error) {
        toast.error("Đã xảy ra lỗi khi xóa danh mục");
        console.error(error);
      }
  };

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Danh Mục</h1>
        <Button onClick={() => { setSelectedCategory(null); setIsOpen(true); }}>
          Thêm Danh Mục
        </Button>
      </div>
      
      <DataTable columns={columns(handleEdit, handleDelete)} data={data} />

      <ModalAction isOpen={isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục"}>
        <CategoryForm setIsOpen={setIsOpen} />
      </ModalAction>

      {selectedCategory && (
        <ModalAction isOpen={isOpen} setIsOpen={setIsOpen} title={"Chỉnh Sửa Danh Mục"}>
          <CategoryForm initialData={selectedCategory} setIsOpen={setIsOpen} categoryId={selectedCategory._id} />
        </ModalAction>
      )}

    </>
  );
};

export default CategoryList;
