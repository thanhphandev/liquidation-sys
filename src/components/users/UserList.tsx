"use client";

import { buttonVariants } from '@/components/ui/button';
import { IUserWithRole } from '@/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import UserColumn from './UserColumn';
import UserTable from './UserTable';
import { deleteUser } from '@/actions/user.action';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';
import { getAllUsers } from '@/actions/user.action'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import Loading from '../widgets/loading';


export default function UserList() {
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers 
  });

  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedUser: IUserWithRole | null
  }>({
    isOpen: false,
    selectedUser: null
  });

  const [verifyBanModal, setVerifyBanModal] = useState<{
    isOpen: boolean,
    selectedUser: IUserWithRole | null
  }>({
    isOpen: false,
    selectedUser: null
  });

  const handleDelete = async (user: IUserWithRole) => {
    setModal({
      isOpen: true,
      selectedUser: user
    });
  };

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const setVerifyBanModalOpen = (isOpen: boolean) => {
    setVerifyBanModal((modal) => ({
      ...modal,
      isOpen: isOpen
    }))
  }

  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      toast.success("Người dùng đã được xóa thành công");
      queryClient.invalidateQueries({ queryKey: ["users"] });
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
      const { selectedUser } = modal;

      if (!selectedUser) return;

      deleteUserMutation.mutate(selectedUser.id);
      setIsOpen(false);

    } catch (error) {
      toast.error("Đã xảy ra lỗi khi xóa người dùng");
      console.error(error);
    }
  };

  const handleBan = async (user: IUserWithRole) => {
    setVerifyBanModal({
      isOpen: true,
      selectedUser: user
    });
  }

  const confirmBanUser = async () => {
    try {
      const { selectedUser } = verifyBanModal;

      if (!selectedUser) return;

      toast.success(`Chức năng này đang được phát triển!`);
      setVerifyBanModalOpen(false);
    } catch (error) {
      toast.error("Đã xảy ra lỗi khi cấm người dùng");
      console.error(error);
    }
  };

  if (isPending) {
    return <Loading />;
  }

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Người dùng</h1>
        <Link className={buttonVariants()} href={"/admin/users/create"} >
          Thêm người dùng
        </Link>
      </div>

      <UserTable columns={UserColumn(handleDelete, handleBan)} data={data || []} />

      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa {itemName}"
        description="Bạn có chắc chắn muốn xóa {itemName} không?"
        itemName={modal.selectedUser?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />

      <ConfirmAction
        isOpen={verifyBanModal.isOpen}
        setIsOpen={setVerifyBanModalOpen}
        title="Xác nhận cấm người dùng {itemName}"
        description="Bạn có chắc muốn cấm người dùng {itemName} không?"
        itemName={modal.selectedUser?.name}
        actionType="warning"
        handleAction={confirmBanUser}
      />
    </>
  );
}

