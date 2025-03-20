import { getCurrentUser } from '@/actions/auth.action';
import MainLayout from '@/components/layout/admin/MainLayout';
import { redirect } from 'next/navigation';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout = async ({ children }: AdminLayoutProps) => {

  const result = await getCurrentUser();

  //TODO: Cần xử lí lại chỗ này
  if(!result.data) {
    redirect("/")
  }

  return (
    <MainLayout user={result.data}>
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
