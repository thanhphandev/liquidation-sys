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
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Loading from '../widgets/loading';

export default function CollaboratorList() {
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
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

  const deleteCollaboratorMutation = useMutation({
      mutationFn: deleteCollaborator,
      onSuccess: () => {
        toast.success("cộng tác viên đã được xóa thành công");
        queryClient.invalidateQueries({ queryKey: ["collaborators"] });
        setIsOpen(false);
      },
      onError: (error: unknown) => {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("Đã xảy ra lỗi khi xóa cộng tác viên");
        }
      }    
    });

  const confirmDelete = async () => {
    try {
      const { selectedCollaborator } = modal;

      if (!selectedCollaborator) return;

      deleteCollaboratorMutation.mutate(selectedCollaborator.userId?._id);
      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa cộng tác viên");
      console.error(error);
    }
  };

  if(isPending) {
    return <Loading />
  }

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
