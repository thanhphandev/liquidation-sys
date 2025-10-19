import MainLayout from '@/components/layout/admin/MainLayout';
import { auth } from '@/lib/auth';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: {
    default: 'Admin Dashboard',
    template: '%s | Admin Dashboard',
  }
}

const AdminLayout = async ({ children }: AdminLayoutProps) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if(!session){
    redirect('/auth/sign-in');
  }
  if(session.user.role !== 'admin' && session.user.role !== 'staff'){
    return (
      <div>
        <h1 className="text-2xl font-bold text-center mt-10">Bạn không có quyền truy cập trang này</h1>
      </div>
    )
  }
  return (
    <MainLayout>
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
