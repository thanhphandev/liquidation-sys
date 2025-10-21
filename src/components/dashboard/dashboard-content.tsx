'use client'

import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { getDashboardStats } from '@/actions/analytic.actions';
import { StatsCard } from './stats-card';
import { ActionCard } from './action-card';
import { RevenueChart } from './revenue-chart';
import { OrdersChart } from './orders-chart';
import { PeriodFilter } from './period-filter';
import {
    DollarSign,
    ShoppingCart,
    TrendingUp,
    Package,
    Users,
    Clock,
    FileText,
    Wallet,
    Loader2
} from 'lucide-react';
import { formatMoney } from '@/lib/utils';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export function DashboardContent() {
    const [period, setPeriod] = useState<'today' | '7days' | '30days'>('7days');

    const { data, isLoading, error, isRefetching } = useQuery({
        queryKey: ['dashboard-stats', period],
        queryFn: async () => {
            const result = await getDashboardStats(period);
            if (!result.success) {
                throw new Error(result.error || 'Không thể tải dữ liệu');
            }
            return result.data!;
        },
        staleTime: 60 * 1000, // Cache 1 phút
        refetchInterval: 5 * 60 * 1000, // Auto refetch mỗi 5 phút
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center gap-2">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-sm text-muted-foreground">Đang tải dữ liệu...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                    {error instanceof Error ? error.message : 'Có lỗi xảy ra khi tải dữ liệu'}
                </AlertDescription>
            </Alert>
        );
    }

    if (!data) {
        return null;
    }

    return (
        <div className="space-y-6">
            {/* Header với Filter */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">
                        Tổng quan hoạt động kinh doanh
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <PeriodFilter value={period} onChange={setPeriod} />
                    {isRefetching && (
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    )}
                </div>
            </div>

            {/* Section: Cần Hành Động Ngay */}
            <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-orange-500" />
                    Hành động nhanh
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                    <ActionCard
                        title="Đơn Hàng Chờ Xử Lý"
                        count={data.pendingOrders}
                        icon={ShoppingCart}
                        description="Đơn hàng cần xác nhận"
                        href="/admin/transactions"
                        variant="danger"
                    />
                    <ActionCard
                        title="Yêu Cầu Thanh Lý"
                        count={data.pendingLiquidations}
                        icon={FileText}
                        description="Yêu cầu đang chờ duyệt"
                        href="/admin/liquidations"
                        variant="warning"
                    />
                    <ActionCard
                        title="Yêu Cầu Rút Tiền"
                        count={data.pendingWithdrawals.count}
                        icon={Wallet}
                        description="CTV chờ thanh toán"
                        href="/admin/withdrawals"
                        variant="info"
                        extraInfo={formatMoney(data.pendingWithdrawals.totalAmount)}
                    />
                </div>
            </div>

            {/* Section: Tổng Quan Nhanh */}
            <div>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    Tổng Quan Nhanh
                </h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
                    <StatsCard
                        title="Doanh Thu"
                        value={formatMoney(data.revenue.total)}
                        icon={DollarSign}
                        description="Từ đơn hàng hoàn thành"
                        trend={{
                            value: data.revenue.percentageChange,
                            isPositive: data.revenue.percentageChange >= 0
                        }}
                        iconClassName="bg-green-500/10 text-green-600"
                    />
                    <StatsCard
                        title="Đơn Hàng"
                        value={data.completedOrders.total}
                        icon={ShoppingCart}
                        description="Đơn hoàn thành"
                        trend={{
                            value: data.completedOrders.percentageChange,
                            isPositive: data.completedOrders.percentageChange >= 0
                        }}
                        iconClassName="bg-blue-500/10 text-blue-600"
                    />
                    <StatsCard
                        title="Giá Trị TB"
                        value={formatMoney(data.averageOrderValue)}
                        icon={TrendingUp}
                        description="Giá trị đơn hàng trung bình"
                        iconClassName="bg-purple-500/10 text-purple-600"
                    />
                    <StatsCard
                        title="Sản Phẩm"
                        value={data.activeProducts}
                        icon={Package}
                        description="Đang bán (còn hàng)"
                        iconClassName="bg-orange-500/10 text-orange-600"
                    />
                    <StatsCard
                        title="Cộng Tác Viên"
                        value={data.totalCollaborators}
                        icon={Users}
                        description="Tổng số CTV"
                        iconClassName="bg-pink-500/10 text-pink-600"
                    />
                </div>
            </div>

            {/* Section: Biểu Đồ */}
            <div>
                <h2 className="text-xl font-semibold mb-4">
                    Xu Hướng Kinh Doanh
                </h2>
                <div className="grid gap-6 lg:grid-cols-2">
                    <RevenueChart data={data.revenueChart} />
                    <OrdersChart data={data.ordersChart} />
                </div>
            </div>
        </div>
    );
}
