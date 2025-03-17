"use client";

import { Button } from '@/components/ui/button';
import { IUser } from '@/types';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ModalAction } from '../widgets/modal-action';
import toast from 'react-hot-toast';
import UserColumn from './UserColumn';
import UserTable from './UserTable';
import { deleteUser } from '@/actions/user.action';


export default function UserList({ data }: { data: IUser[] }) {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedUser: IUser | null
  }>({
    isOpen: false,
    selectedUser: null
  });

  const router = useRouter();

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

  const handleEdit = async (user: IUser) => {
    router.push(`/admin/users/${user._id}/edit`)
  };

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
        <Button onClick={() => { router.push('/admin/users/create') }}>
          Thêm người dùng 
        </Button>
      </div>

      <UserTable columns={UserColumn(handleDelete, handleEdit)} data={data} />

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
          <h3 className='font-bold text-2xl'>Bạn muốn xóa người dùng {modal.selectedUser?.name}?</h3>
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
    </>
  );
}

