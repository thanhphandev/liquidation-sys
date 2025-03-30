import { guardRole } from '@/actions/guard.action';
import AffiliateLayout from './affiliate-provider';

const Layout = async ({ children }: {children: React.ReactNode}) => {

  await guardRole({
    acceptRoles: ["collaborator"],
    redirectToIfFail: '/admin/dashboard',
  });

  return (
    <AffiliateLayout>
      {children}
    </AffiliateLayout>
  );
};

export default Layout;

