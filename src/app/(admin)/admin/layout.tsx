import MainLayout from '@/components/layout/admin/MainLayout';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const AdminLayout = async ({ children }: AdminLayoutProps) => {

  return (
    <MainLayout >
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
