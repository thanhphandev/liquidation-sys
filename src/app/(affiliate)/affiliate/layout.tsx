import type { Metadata } from 'next';
import AffiliateLayout from './affiliate-provider';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
export const metadata: Metadata = {
  title: {
    default: 'Hệ thống cộng tác viên',
    template: '%s | Hệ thống cộng tác viên',
  },
  description: 'Hệ thống cộng tác viên',
}

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if(!session){
    redirect('/auth/sign-in');
  }
  return (
      <AffiliateLayout>
        {children}
      </AffiliateLayout>
  );
};

export default Layout;

