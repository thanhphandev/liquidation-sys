"use client";

import { buttonVariants } from '@/components/ui/button';
import CollaboratorColumn from './collaborator-column';
import CollaboratorTable from './collaborator-table';
import type { ICollaboratorDetails } from '@/types';
import { useState } from 'react';
import { deleteCollaborator, getAllCollaborators } from '@/actions/collaborator.action';
import toast from 'react-hot-toast';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';
import CommissionHistoryModal from './commission-history';
import { useQuery } from '@tanstack/react-query';

export default function CollaboratorList() {

  const { data } = useQuery({
    queryKey: ["collaborators"],
    queryFn: getAllCollaborators
  });

  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCollaborator: ICollaboratorDetails | null
  }>({
    isOpen: false,
    selectedCollaborator: null
  });

  const [commissionHistoryModal, setCommissionHistoryModal] = useState<{
    isOpen: boolean,
    selectedCollaborator: ICollaboratorDetails | null
  }>({
    isOpen: false,
    selectedCollaborator: null
  });

  const handleViewCommissionHistory = (collaborator: ICollaboratorDetails) => {
    setCommissionHistoryModal({
      isOpen: true,
      selectedCollaborator: collaborator
    });
  };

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

  const setCommissionHistoryOpen = (isOpen: boolean) => {
    setCommissionHistoryModal((prev) => ({
      ...prev,
      isOpen: isOpen
    }));
  }

  const confirmDelete = async () => {
    try {
      const { selectedCollaborator } = modal;

      if (!selectedCollaborator) return;

      const result = await deleteCollaborator(selectedCollaborator.userId._id);

      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
        return;
      }

      toast.success("Cộng tác viên đã được xóa thành công");
      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa cộng tác viên");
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

      <CollaboratorTable 
        columns={CollaboratorColumn(handleDelete, handleViewCommissionHistory)} 
        data={data || []} 
      />

      <CommissionHistoryModal 
        isOpen={commissionHistoryModal.isOpen}
        setIsOpen={setCommissionHistoryOpen}
        collaborator={commissionHistoryModal.selectedCollaborator}
      />

      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa CTV"
        description="Bạn có chắc chắn muốn xóa CTV không?"
        itemName={modal.selectedCollaborator?.userId?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />
    </>
  );
}
