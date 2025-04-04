import { getAllUsers } from "@/actions/user.action";
import UserList from "@/components/users/UserList";
import { IUserWithRole } from "@/types";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Danh sách người dùng',
  description: 'Danh sách người dùng trong hệ thống',
}

export const dynamic = "force-dynamic"

export default async function Page() {

  const result = await getAllUsers();

  return (
    <div className="container mx-auto py-10">
      <UserList data={result as IUserWithRole[] || []} />
    </div>
  )
}
