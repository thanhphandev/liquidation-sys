import MainLayout from '@/components/layout/admin/MainLayout';
import { Metadata } from 'next';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: {
    default: 'Admin Dashboard',
    template: '%s | Admin Dashboard',
  }
}

const AdminLayout = ({ children }: AdminLayoutProps) => {

  return (
    <MainLayout >
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
