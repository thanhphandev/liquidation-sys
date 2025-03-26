import { getAllCollaborators } from '@/actions/collaborator.action';
import CollaboratorList from '@/components/collaborators/collaborator-list';

export default async function Page() {
  const result = await getAllCollaborators();
  console.log(result);
  return (
    <div className="container mx-auto py-10">
      <CollaboratorList data={result || []} />
    </div>
  )
}
