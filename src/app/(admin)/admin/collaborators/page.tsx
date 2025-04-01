import { getAllCollaborators } from '@/actions/collaborator.action';
import CollaboratorList from '@/components/collaborators/collaborator-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Danh sách cộng tác viên',
  description: 'Danh sách cộng tác viên trong hệ thống',
}

export const dynamic = "force-dynamic"

export default async function Page() {
  const result = await getAllCollaborators();
  return (
    <div className="container mx-auto py-10">
      <CollaboratorList data={result || []} />
    </div>
  )
}
