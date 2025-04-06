import CollaboratorList from '@/components/collaborators/collaborator-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Danh sách cộng tác viên',
  description: 'Danh sách cộng tác viên trong hệ thống',
}

export default async function Page() {
  return (
    <div className="container mx-auto py-10">
      <CollaboratorList />
    </div>
  )
}
