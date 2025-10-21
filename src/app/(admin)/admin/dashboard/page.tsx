import { DashboardContent } from '@/components/dashboard/dashboard-content';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

export const metadata = {
  title: 'Dashboard - Quản Trị Hệ Thống',
  description: 'Trang tổng quan quản trị hệ thống thanh lý'
};

function DashboardSkeleton() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Đang tải dashboard...</p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="p-6">
      <Suspense fallback={<DashboardSkeleton />}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
