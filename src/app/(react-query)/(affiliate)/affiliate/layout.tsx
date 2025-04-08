import type { Metadata } from 'next';
import AffiliateLayout from './affiliate-provider';

export const metadata: Metadata = {
  title: {
    default: 'Hệ thống cộng tác viên',
    template: '%s | Hệ thống cộng tác viên',
  },
  description: 'Hệ thống cộng tác viên',
}

const Layout = ({ children }: { children: React.ReactNode }) => {

  return (
      <AffiliateLayout>
        {children}
      </AffiliateLayout>
  );
};

export default Layout;

