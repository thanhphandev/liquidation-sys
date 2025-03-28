import { guardRole } from '@/actions/guard.action';

const Layout = async ({ children }: {children: React.ReactNode}) => {

  await guardRole({
    acceptRoles: ["collaborator"],
    redirectToIfFail: '/admin/dashboard',
  });


  return (
    <>
      {children}
    </>
  );
};

export default Layout;

