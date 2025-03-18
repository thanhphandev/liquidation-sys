import { getUserById } from "@/actions/user.action";
import UserUpdateForm from "@/components/users/UserUpdateForm";
import { notFound } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const result = await getUserById(id);
  console.log(result)
  if (!result.data) {
    notFound()
  }

  return (
    <div>
      <UserUpdateForm id={id} initialData={result.data} />
    </div>
  )
}


