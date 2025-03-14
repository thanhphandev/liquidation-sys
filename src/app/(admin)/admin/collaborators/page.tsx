import { getAllCollaborators } from '@/actions/collaborator.action';
import CollaboratorList from '@/components/collaborators/CollaboratorList';

export default async function Page() {
  const result = await getAllCollaborators();
  return (
    <div className="container mx-auto py-10">
      <CollaboratorList data={result.data || []} />
    </div>
  )
}

