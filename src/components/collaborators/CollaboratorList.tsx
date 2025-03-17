"use client";

import { Button } from '@/components/ui/button';
import CollaboratorColumn from './CollaboratorColumn';
import CollaboratorTable from './CollaboratorTable';
import { IUser } from '@/types';
import { useRouter } from 'next/navigation';


export default function CollaboratorList({ data }: { data: IUser[] }) {
  const router = useRouter();

  const handleDelete = async (collaborator: IUser) => {
  };

  const handleEdit = async (collaborator: IUser) => {
    router.push(`/admin/collaborators/${collaborator._id}/edit`)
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
    </>
  );
}
