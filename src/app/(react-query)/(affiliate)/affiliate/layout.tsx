import AffiliateLayout from './affiliate-provider';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Hệ thống cộng tác viên',
    template: '%s | Hệ thống cộng tác viên',
  },
  description: 'Hệ thống cộng tác viên',
}
const Layout = async ({ children }: { children: React.ReactNode }) => {

  return (
      <AffiliateLayout>
        {children}
      </AffiliateLayout>
  );
};

export default Layout;

