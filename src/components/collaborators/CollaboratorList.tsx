"use client";

import { Button } from '@/components/ui/button';
import CollaboratorColumn from './CollaboratorColumn';
import CollaboratorTable from './CollaboratorTable';
import { ICollaborator } from '@/types';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ModalAction } from '../widgets/modal-action';
import { deleteCollaborator } from '@/actions/collaborator.action';
import toast from 'react-hot-toast';


export default function CollaboratorList({ data }: { data: ICollaborator[] }) {
  const [modal, setModal] = useState<{
    isOpen: boolean,
    selectedCollaborator: ICollaborator | null
  }>({
    isOpen: false,
    selectedCollaborator: null
  });

  const router = useRouter();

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

  const handleEdit = async (collaborator: ICollaborator) => {
    router.push(`/admin/collaborators/${collaborator._id}/edit`)
  };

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
        <Button onClick={() => { router.push('/admin/collaborators/create')}}>
          Thêm cộng tác viên
        </Button>
      </div>

      <CollaboratorTable columns={CollaboratorColumn(handleDelete, handleEdit)} data={data} />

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
          <h3 className='font-bold text-2xl'>Bạn muốn xóa cộng tác viên {modal.selectedCollaborator?.name}?</h3>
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
