import { permanentRedirect } from "next/navigation"
const Page = async () => {
    permanentRedirect("/admin/dashboard");
}
export default Page 
