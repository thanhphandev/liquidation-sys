import { getAllUsers } from "@/actions/user.action";
import UserList from "@/components/users/UserList";
import { IUserWithRole } from "@/types";

export default async function Page() {

  const result = await getAllUsers();

  return (
    <div className="container mx-auto py-10">
      <UserList data={result as IUserWithRole[] || []} />
    </div>
  )
}
