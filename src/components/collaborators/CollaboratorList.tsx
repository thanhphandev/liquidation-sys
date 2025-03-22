"use client";

import { Button, buttonVariants } from '@/components/ui/button';
import CollaboratorColumn from './CollaboratorColumn';
import CollaboratorTable from './CollaboratorTable';
import { ICollaborator } from '@/types';
import { useState } from 'react';
import { ModalAction } from '../widgets/modal-action';
import { deleteCollaborator } from '@/actions/collaborator.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';


export default function CollaboratorList({ data }: { data: ICollaborator[] }) {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCollaborator: ICollaborator | null
  }>({
    isOpen: false,
    selectedCollaborator: null
  });


  const handleDelete = async (collaborator: ICollaborator) => {
    setModal({
      isOpen: true,
      selectedCollaborator: collaborator
    });
  };

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const confirmDelete = async () => {
    try {
      const { selectedCollaborator } = modal;

      if (!selectedCollaborator) return;

      const result = await deleteCollaborator(selectedCollaborator._id);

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

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Cộng tác viên</h1>
        <Link className={buttonVariants()} href={"/admin/users/create"} >
          Thêm cộng tác viên
        </Link>
      </div>

      <CollaboratorTable columns={CollaboratorColumn(handleDelete)} data={data} />
      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa CTV {itemName}"
        description="Bạn có chắc chắn muốn xóa CTV {itemName} không?"
        itemName={modal.selectedCollaborator?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />
      
    </>
  );
}
