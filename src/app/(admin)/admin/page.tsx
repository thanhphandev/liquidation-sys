import { redirect } from "next/navigation"
const Page = async () => {
    redirect("/admin/dashboard")
    return null;
}
export default Page 
