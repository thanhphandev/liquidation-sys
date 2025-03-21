import { getCurrentUser } from '@/actions/auth.action';
import MainLayout from '@/components/layout/admin/MainLayout';
import { redirect } from 'next/navigation';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const AdminLayout = async ({ children }: AdminLayoutProps) => {

  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  return (
    <MainLayout user={user}>
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
