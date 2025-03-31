import AffiliateLayout from './affiliate-provider';

const Layout = async ({ children }: {children: React.ReactNode}) => {

  return (
    <AffiliateLayout>
      {children}
    </AffiliateLayout>
  );
};

export default Layout;

