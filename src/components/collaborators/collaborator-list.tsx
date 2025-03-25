"use client";

import { buttonVariants } from '@/components/ui/button';
import CollaboratorColumn from './collaborator-column';
import CollaboratorTable from './collaborator-table';
import type { ICollaboratorDetails } from '@/types';
import { useState } from 'react';
import { deleteCollaborator } from '@/actions/collaborator.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';


export default function CollaboratorList({ data }: { data: ICollaboratorDetails[] }) {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCollaborator: ICollaboratorDetails | null
  }>({
    isOpen: false,
    selectedCollaborator: null
  });


  const handleDelete = async (collaborator: ICollaboratorDetails) => {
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

      const result = await deleteCollaborator(selectedCollaborator.userId._id);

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
        <Link className={buttonVariants()} href={"/admin/collaborators/create"} >
          Thêm cộng tác viên
        </Link>
      </div>

      <CollaboratorTable columns={CollaboratorColumn(handleDelete)} data={data} />
      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa CTV {itemName}"
        description="Bạn có chắc chắn muốn xóa CTV {itemName} không?"
        itemName={modal.selectedCollaborator?.userId?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />

    </>
  );
}
