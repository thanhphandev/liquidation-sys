import { permanentRedirect } from 'next/navigation'

const Page = () => {
    permanentRedirect('/admin/dashboard');
}

export default Page;

