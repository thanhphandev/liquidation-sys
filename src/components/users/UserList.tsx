"use client";

import { Button, buttonVariants } from '@/components/ui/button';
import { IUser } from '@/types';
import { useState } from 'react';
import { ModalAction } from '../widgets/modal-action';
import toast from 'react-hot-toast';
import UserColumn from './UserColumn';
import UserTable from './UserTable';
import { deleteUser } from '@/actions/user.action';
import Link from 'next/link';
import ConfirmAction from '../widgets/confirm-action';


export default function UserList({ data }: { data: IUser[] }) {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedUser: IUser | null
  }>({
    isOpen: false,
    selectedUser: null
  });

  const handleDelete = async (user: IUser) => {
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

  const confirmDelete = async () => {
    try {
      const { selectedUser } = modal;

      if (!selectedUser) return;

      const result = await deleteUser(selectedUser._id);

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
        <h1 className="text-2xl font-bold">Người dùng</h1>
        <Link className={buttonVariants()} href={"/admin/users/create"} >
          Thêm người dùng
        </Link>
      </div>

      <UserTable columns={UserColumn(handleDelete)} data={data} />

      <ConfirmAction
        isOpen={modal.isOpen}
        setIsOpen={setIsOpen}
        title="Xác nhận xóa {itemName}"
        description="Bạn có chắc chắn muốn xóa {itemName} không?"
        itemName={modal.selectedUser?.name}
        actionType="delete"
        handleAction={confirmDelete}
      />
    </>
  );
}

