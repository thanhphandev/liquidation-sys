"use client";
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { ModalAction } from '@/components/widgets/modal-action';
import { toast } from 'react-hot-toast'
import { CollaboratorType } from '@/models/collaborator.model';
import CollaboratorColumn from './CollaboratorColumn';
import CollaboratorTable from './CollaboratorTable';
import CollaboratorForm from './CollaboratorForm';
import { deleteCollaborator } from '@/actions/collaborator.action';

export default function CollaboratorList({ data }: { data: CollaboratorType[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCollaborator, setSelectedCollaborator] = useState<CollaboratorType | null>(null);

  const handleEdit = (collaborator: CollaboratorType) => {
    setSelectedCollaborator(collaborator);
    setIsOpen(true);
  };

  const handleDelete = async (collaborator: CollaboratorType) => {
    try {
      const result = await deleteCollaborator(collaborator._id);

      if (!result.success) {
        toast.error(result.message || "Đã xảy ra lỗi");
      }
      toast.success("Cộng tác viên đã được xóa thành công");

    } catch {
      toast.error("Đã xảy ra lỗi khi xóa cộng tác viên");
    }
  };

  return (
    <>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Cộng tác viên</h1>
        <Button onClick={() => { setSelectedCollaborator(null); setIsOpen(true); }}>
          Thêm cộng tác viên
        </Button>
      </div>

      <CollaboratorTable columns={CollaboratorColumn(handleEdit, handleDelete)} data={data} />

      <ModalAction isOpen={isOpen} setIsOpen={setIsOpen} title={"Thêm cộng tác viên"}>
        <CollaboratorForm setIsOpen={setIsOpen} />
      </ModalAction>

      {selectedCollaborator && (
        <ModalAction isOpen={isOpen} setIsOpen={setIsOpen} title={"Chỉnh Sửa Cộng Tác Viên"}>
          <CollaboratorForm initialData={selectedCollaborator} setIsOpen={setIsOpen} collaboratorId={selectedCollaborator._id} />
        </ModalAction>
      )}

    </>
  );
}
