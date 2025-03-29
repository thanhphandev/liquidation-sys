import { getCollaboratorById } from "@/actions/collaborator.action";
import CollaboratorUpdateForm from "@/components/collaborators/update-collaborator-form";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const collaborator = await getCollaboratorById(id);

  if (!collaborator) {
    notFound()
  }

  return (
    <div>
      <CollaboratorUpdateForm id={id} initialData={collaborator} />
    </div>
  )
}

