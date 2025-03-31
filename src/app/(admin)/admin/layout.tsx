import { guardRole } from '@/actions/guard.action';
import MainLayout from '@/components/layout/admin/MainLayout';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const dynamic = 'force-dynamic';

const AdminLayout = async ({ children }: AdminLayoutProps) => {

  await guardRole({
    acceptRoles: ["admin", "staff"],
    redirectToIfFail: '/',
    rules: [
      {
        preventRole: "collaborator",
        redirectTo: "/affiliate/dashboard"
      }
    ]
  });


  return (
    <MainLayout >
      {children}
    </MainLayout>
  );
};

export default AdminLayout;
