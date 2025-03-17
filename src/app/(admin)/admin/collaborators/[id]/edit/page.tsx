import { getCollaboratorById } from "@/actions/collaborator.action";
import CollaboratorUpdateForm from "@/components/collaborators/CollaboratorUpdateForm";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const result = await getCollaboratorById(id);
  console.log(result)
  if (!result.data) {
    notFound()
  }

  return (
    <div>
      <CollaboratorUpdateForm id={id} initialData={result.data} />
    </div>
  )
}

