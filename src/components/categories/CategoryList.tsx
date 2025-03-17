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

enum ModalType {
  NONE,
  CREATE_FORM,
  UPDATE_FORM,
  CREATE_SUB_FORM,
  CONFORM_DELETE
}

const CategoryList = ({ data }: { data: CategoryType[] }) => {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCategory: CategoryType | null
    type: ModalType
  }>({
    isOpen: false,
    selectedCategory: null,
    type: ModalType.NONE
  });

  const handleAddSubcategory = useCallback((category: CategoryType) => {
    setModal({
      isOpen: true,
      selectedCategory: category,
      type: ModalType.CREATE_SUB_FORM
    });
  }, []);

  const handleEdit = useCallback((category: CategoryType) => {
    setModal({
      isOpen: true,
      selectedCategory: category,
      type: ModalType.UPDATE_FORM
    });
  }, []);

  const handleCreate = () => {
    setModal({
      isOpen: true,
      selectedCategory: null,
      type: ModalType.CREATE_FORM
    })
  }

  const handleDelete = useCallback((category: CategoryType) => {
    setModal({
      isOpen: true,
      selectedCategory: category,
      type: ModalType.CONFORM_DELETE
    });
  }, []);


  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const confirmDelete = async () => {
    try {
      const { selectedCategory } = modal;

      if (!selectedCategory) return;

      const result = await deleteCategory(selectedCategory._id);

      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
      toast.success("Danh mục đã được xóa thành công");

      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa danh mục");
      console.error(error);
    }
  };

  const columnsFactory = useMemo(() => columns(handleEdit, handleAddSubcategory, handleDelete), [
    handleEdit,
    handleAddSubcategory,
    handleDelete
  ])

  const formBuilder = () => {

    if (!modal.isOpen) return false;

    switch (modal.type) {
      case ModalType.CREATE_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục"}>
            <CategoryForm setIsOpen={setIsOpen} />
          </ModalAction>
        )
      case ModalType.UPDATE_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Chỉnh Sửa Danh Mục"}>
            <CategoryForm initialData={modal.selectedCategory!} setIsOpen={setIsOpen} categoryId={modal.selectedCategory!._id} />
          </ModalAction>
        )
      case ModalType.CREATE_SUB_FORM:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục Con"}>
            <SubcategoryForm setIsOpen={setIsOpen} categoryId={modal.selectedCategory!._id} />
          </ModalAction>
        )
      case ModalType.CONFORM_DELETE:
        return (
          <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Xóa Danh Mục"}>
            <div className='flex flex-col items-center gap-2'>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                className="w-30 h-30 stroke-red-400"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
              <h3 className='font-bold text-2xl'>Bạn muốn xóa danh mục {modal.selectedCategory?.name}?</h3>
              <p>Lưu ý hành động này sẽ không thể khôi phục</p>
              <div className='flex flex-row gap-2 justify-center'>
                <Button onClick={() => confirmDelete()}>
                  Xác nhận
                </Button>
                <Button variant={"outline"} onClick={() => setIsOpen(false)}>
                  Hủy
                </Button>
              </div>
            </div>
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
