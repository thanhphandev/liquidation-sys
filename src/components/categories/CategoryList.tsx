"use client";

import CategoryTable from '@/components/categories/CategoryTable';
import { Button } from '@/components/ui/button';
import { columns } from '@/components/categories/CategoryColumn';
import React, { useCallback, useMemo, useState } from 'react';
import { ModalAction } from '@/components/widgets/modal-action';
import { CategoryType } from '@/models/category.model';
import { CategoryForm } from '@/components/categories/CategoryForm';
import { toast } from 'react-hot-toast'
import { deleteCategory } from '@/actions/categories.action';
import { SubcategoryForm } from '@/components/categories/SubcategoryForm';

enum FormType {
  NONE,
  CREATE_FORM,
  UPDATE_FORM,
  CREATE_SUB_FORM
}

const CategoryList = ({ data }: { data: CategoryType[] }) => {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCategory: CategoryType | null
    type: FormType
  }>({
    isOpen: false,
    selectedCategory: null,
    type: FormType.NONE
  });

  const handleAddSubcategory =  useCallback((category: CategoryType) => {
    setModal({
      isOpen: true,
      selectedCategory: category,
      type: FormType.CREATE_SUB_FORM
    });
  },[]);

  const handleEdit = useCallback((category: CategoryType) => {
    setModal({
      isOpen: true,
      selectedCategory: category,
      type: FormType.UPDATE_FORM
    });
  },[]);

  const handleCreate = () => {
    setModal({
      isOpen: true,
      selectedCategory: null,
      type: FormType.CREATE_FORM
    })
  }

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const handleDelete = useCallback(async (category: CategoryType) => {
    try {
      const result = await deleteCategory(category._id);
      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
      toast.success("Danh mục đã được xóa thành công");

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa danh mục");
      console.error(error);
    }
  },[]);

  const columnsFactory = useMemo(() => columns(handleEdit, handleAddSubcategory, handleDelete), [
    handleEdit,
    handleAddSubcategory,
    handleDelete
  ])

  const formBuilder = () => {

    if (!modal.isOpen) return false;

    switch (modal.type) {
      case FormType.CREATE_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục"}>
            <CategoryForm setIsOpen={setIsOpen} />
          </ModalAction>
        )
      case FormType.UPDATE_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Chỉnh Sửa Danh Mục"}>
            <CategoryForm initialData={modal.selectedCategory!} setIsOpen={setIsOpen} categoryId={modal.selectedCategory!._id} />
          </ModalAction>
        )
      case FormType.CREATE_SUB_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục Con"}>
            <SubcategoryForm setIsOpen={setIsOpen} categoryId={modal.selectedCategory!._id} />
          </ModalAction>
        )
    }
  }

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Danh Mục</h1>
        <Button onClick={() => {
          handleCreate();
        }}>
          Thêm Danh Mục
        </Button>
      </div>

      <CategoryTable columns={columnsFactory} data={data} />

      {formBuilder()}
    </>
  );
};

export default CategoryList;
