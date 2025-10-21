"use client";

import { buttonVariants } from '@/components/ui/button';
import { IUserWithRole } from '@/types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import UserColumn from './UserColumn';
import UserTable from './UserTable';
import { deleteUser, getAllUsers, banUser, unbanUser } from '@/actions/user.action';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';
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

  const [verifyActionModal, setVerifyActionModal] = useState<{
    isOpen: boolean,
    selectedUser: IUserWithRole | null,
    action: 'ban' | 'unban'
  }>({
    isOpen: false,
    selectedUser: null,
    action: 'ban'
  });

  const setIsOpen = (isOpen: boolean) => {
    setModal((modal) => ({ ...modal, isOpen }));
  }

  const setVerifyActionModalOpen = (isOpen: boolean) => {
    setVerifyActionModal((modal) => ({ ...modal, isOpen }));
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
        toast.error("Đã xảy ra lỗi khi xóa người dùng");
      }
    }
  });

  const banMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => banUser({ userId }),
    onSuccess: () => {
      toast.success("Người dùng đã bị cấm");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setVerifyActionModalOpen(false);
    },
    onError: () => {
      toast.error("Đã xảy ra lỗi khi cấm người dùng");
    }
  });

  const unbanMutation = useMutation({
    mutationFn: ({ userId }: { userId: string }) => unbanUser({ userId }),
    onSuccess: () => {
      toast.success("Người dùng đã được bỏ cấm");
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setVerifyActionModalOpen(false);
    },
    onError: () => {
      toast.error("Đã xảy ra lỗi khi bỏ cấm người dùng");
    }
  });

  const handleDelete = (user: IUserWithRole) => {
    setModal({ isOpen: true, selectedUser: user });
  };

  const handleAction: (user: IUserWithRole) => void = (user) => {
    setVerifyActionModal({ isOpen: true, selectedUser: user, action: user.banned ? 'unban' : 'ban' });
  }

  const confirmDelete = () => {
    const { selectedUser } = modal;
    if (!selectedUser) return;
    deleteUserMutation.mutate(selectedUser.id);
  };

  const confirmActionUser = () => {
    const { selectedUser, action } = verifyActionModal;
    if (!selectedUser) return;
    if (action === 'ban') {
      banMutation.mutate({ userId: selectedUser.id });
    } else {
      unbanMutation.mutate({ userId: selectedUser.id });
    }
  };

  if (isPending) return <Loading />;

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Người dùng</h1>
        <Link className={buttonVariants()} href={"/admin/users/create"} >
          Thêm người dùng
        </Link>
      </div>

      <UserTable columns={UserColumn(handleDelete, handleAction)} data={data || []} />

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
        isOpen={verifyActionModal.isOpen}
        setIsOpen={setVerifyActionModalOpen}
        title={verifyActionModal.action === 'ban' ? "Xác nhận cấm người dùng {itemName}" : "Xác nhận bỏ cấm người dùng {itemName}"}
        description={verifyActionModal.action === 'ban' ? "Bạn có chắc muốn cấm người dùng {itemName} không?" : "Bạn có chắc muốn bỏ cấm người dùng {itemName} không?"}
        itemName={verifyActionModal.selectedUser?.name}
        actionType={verifyActionModal.action === 'ban' ? 'warning' : 'info'}
        handleAction={confirmActionUser}
      />
    </>
  );
}

