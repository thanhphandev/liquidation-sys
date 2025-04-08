"use client";

import CategoryTable from '@/components/categories/CategoryTable';
import { Button } from '@/components/ui/button';
import { columns } from '@/components/categories/CategoryColumn';
import React, { useCallback, useMemo, useState } from 'react';
import { ModalAction } from '@/components/widgets/modal-action';
import { CategoryType } from '@/models/category.model';
import { CategoryForm } from '@/components/categories/CategoryForm';
import { toast } from 'react-hot-toast'
import { deleteCategory, getAllParentCategories } from '@/actions/categories.action';
// import { SubcategoryForm } from '@/components/categories/SubcategoryForm';
import ConfirmAction from '../widgets/confirm-action';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../widgets/loading';

enum ModalType {
  NONE,
  CREATE_FORM,
  UPDATE_FORM,
  // CREATE_SUB_FORM,
  CONFORM_DELETE
}

const CategoryList = () => {

  const queryClient = useQueryClient();
  const { isPending, isError, data, } = useQuery({
    queryKey: ["categories"],
    queryFn: getAllParentCategories,
    staleTime: 1000 * 60 * 5
  });

  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCategory: CategoryType | null
    type: ModalType
  }>({
    isOpen: false,
    selectedCategory: null,
    type: ModalType.NONE
  });

  // const handleAddSubcategory = useCallback((category: CategoryType) => {
  //   setModal({
  //     isOpen: true,
  //     selectedCategory: category,
  //     type: ModalType.CREATE_SUB_FORM
  //   });
  // }, []);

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

  const deleteCategoryMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: (result) => {
      if (result.success) {
        toast.success(result.message);
        queryClient.invalidateQueries({ queryKey: ['categories'] });
      } else {
        toast.error(result.message);
      }
      setIsOpen(false);
    },
    onError: (error: unknown) => {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Đã xảy ra lỗi khi xóa danh mục");
      }
    }
  });

  const confirmDelete = async () => {
    try {
      const { selectedCategory } = modal;

      if (!selectedCategory) return;

      deleteCategoryMutation.mutate(selectedCategory._id);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa danh mục");
      console.error(error);
    }
  };

  const columnsFactory = useMemo(() => columns(handleEdit, handleDelete), [
    handleEdit,
    // handleAddSubcategory,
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
      // case ModalType.CREATE_SUB_FORM:
      //   return (
      //     <ModalAction isOpen={modal.isOpen} setIsOpen={setIsOpen} title={"Thêm Danh Mục Con"}>
      //       <SubcategoryForm setIsOpen={setIsOpen} categoryId={modal.selectedCategory!._id} />
      //     </ModalAction>
      //   )
      case ModalType.CONFORM_DELETE:
        return (
          <ConfirmAction
            isOpen={modal.isOpen}
            setIsOpen={setIsOpen}
            title="Xác nhận xóa {itemName}"
            description="Bạn có chắc chắn muốn xóa {itemName} không?"
            itemName={modal.selectedCategory?.name}
            actionType="delete"
            handleAction={confirmDelete}
          />
        )
    }
  }
  if (isPending) return <Loading />;
  if (isError) return <div className="text-red-500">Không thể tải danh mục</div>;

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

      <CategoryTable columns={columnsFactory} data={data || []} />

      {formBuilder()}
    </>
  );
};

export default CategoryList;
