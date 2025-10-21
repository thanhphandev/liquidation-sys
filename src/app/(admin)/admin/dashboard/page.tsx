import { DashboardContent } from '@/components/dashboard/dashboard-content';

export const metadata = {
  title: 'Dashboard - Quản Trị Hệ Thống',
  description: 'Trang tổng quan quản trị hệ thống thanh lý'
};

export default function DashboardPage() {
  return (
    <div className="p-6">
        <DashboardContent />
    </div>
  );
}
