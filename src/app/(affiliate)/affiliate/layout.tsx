import type { Metadata } from 'next';
import { CollaboratorAppSidebar } from '@/components/affiliate/layout/app-sidebar';
import { CollaboratorHeader } from '@/components/affiliate/layout/header';
import { SidebarProvider } from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: {
    default: 'Hệ thống cộng tác viên',
    template: '%s | Hệ thống cộng tác viên',
  },
  description: 'Hệ thống quản lý cộng tác viên - Nền tảng thanh lý hàng hóa',
}

const Layout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className='flex min-h-screen w-full bg-gray-50/50'>
        <CollaboratorAppSidebar />
        <div className='flex-1 flex flex-col'>
          <CollaboratorHeader />
          <main className='flex-1 overflow-y-auto'>
            <div className='container mx-auto p-4 md:p-6 lg:p-8 max-w-[1600px]'>
              {children}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Layout;

