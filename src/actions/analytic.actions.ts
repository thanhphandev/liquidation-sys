'use server'

import { connectDb } from '@/lib/mongodb';
import { Order } from '@/models/order.model';
import { Product } from '@/models/product.model';
import { Collaborator } from '@/models/collaborator.model';
import { LiquidationCustomers } from '@/models/liquidation.model';

export interface DashboardStats {
    // Tổng quan nhanh
    revenue: {
        total: number;
        percentageChange: number;
    };
    completedOrders: {
        total: number;
        percentageChange: number;
    };
    averageOrderValue: number;
    activeProducts: number;
    totalCollaborators: number;

    // Cần hành động ngay
    pendingOrders: number;
    pendingLiquidations: number;
    pendingWithdrawals: {
        count: number;
        totalAmount: number;
    };

    // Dữ liệu biểu đồ
    revenueChart: Array<{
        date: string;
        revenue: number;
    }>;
    ordersChart: Array<{
        date: string;
        orders: number;
    }>;
}

export interface TimeRange {
    start: Date;
    end: Date;
    previousStart: Date;
    previousEnd: Date;
}

/**
 * Tính toán khoảng thời gian dựa trên filter
 */
function getTimeRange(period: 'today' | '7days' | '30days'): TimeRange {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    let start: Date;
    const end: Date = new Date(today.getTime() + 24 * 60 * 60 * 1000 - 1)
    
    switch (period) {
        case 'today':
            start = today;
            break;
        case '7days':
            start = new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000); // 7 ngày (bao gồm hôm nay)
            break;
        case '30days':
            start = new Date(today.getTime() - 29 * 24 * 60 * 60 * 1000); // 30 ngày
            break;
        default:
            start = new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000);
    }
    
    // Tính khoảng thời gian trước đó để so sánh
    const duration = end.getTime() - start.getTime();
    const previousEnd = new Date(start.getTime() - 1);
    const previousStart = new Date(previousEnd.getTime() - duration);
    
    return { start, end, previousStart, previousEnd };
}

/**
 * Lấy tất cả analytics data với một lần kết nối database
 * Tối ưu bằng cách chạy song song các queries độc lập
 */
export async function getDashboardStats(
    period: 'today' | '7days' | '30days' = '7days'
): Promise<{ success: boolean; data?: DashboardStats; error?: string }> {
    try {
        await connectDb();
        
        const timeRange = getTimeRange(period);
        const { start, end, previousStart, previousEnd } = timeRange;

        // Chạy tất cả queries song song để tối ưu hiệu suất
        const [
            currentRevenue,
            previousRevenue,
            currentOrdersCount,
            previousOrdersCount,
            activeProductsCount,
            totalCollaboratorsCount,
            pendingOrdersCount,
            pendingLiquidationsCount,
            pendingWithdrawalsData,
            chartData
        ] = await Promise.all([
            // 1. Doanh thu hiện tại (đơn hoàn thành)
            Order.aggregate([
                {
                    $match: {
                        status: 'completed',
                        createdAt: { $gte: start, $lte: end }
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: '$totalPrice' }
                    }
                }
            ]),

            // 2. Doanh thu kỳ trước
            Order.aggregate([
                {
                    $match: {
                        status: 'completed',
                        createdAt: { $gte: previousStart, $lte: previousEnd }
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: '$totalPrice' }
                    }
                }
            ]),

            // 3. Số đơn hàng hiện tại
            Order.countDocuments({
                status: 'completed',
                createdAt: { $gte: start, $lte: end }
            }),

            // 4. Số đơn hàng kỳ trước
            Order.countDocuments({
                status: 'completed',
                createdAt: { $gte: previousStart, $lte: previousEnd }
            }),

            // 5. Sản phẩm đang bán (quantity > 0)
            Product.countDocuments({ quantity: { $gt: 0 } }),

            // 6. Tổng số CTV
            Collaborator.countDocuments(),

            // 7. Đơn hàng chờ xử lý
            Order.countDocuments({ status: 'pending' }),

            // 8. Yêu cầu thanh lý chờ xử lý
            LiquidationCustomers.countDocuments({ status: 'pending' }),

            // 9. Yêu cầu rút tiền chờ xử lý
            Collaborator.aggregate([
                { $unwind: '$withdrawalHistory' },
                {
                    $match: {
                        'withdrawalHistory.status': 'pending'
                    }
                },
                {
                    $group: {
                        _id: null,
                        count: { $sum: 1 },
                        totalAmount: { $sum: '$withdrawalHistory.amount' }
                    }
                }
            ]),

            // 10. Dữ liệu biểu đồ (doanh thu + đơn hàng theo ngày)
            Order.aggregate([
                {
                    $match: {
                        status: 'completed',
                        createdAt: { $gte: start, $lte: end }
                    }
                },
                {
                    $group: {
                        _id: {
                            $dateToString: {
                                format: '%Y-%m-%d',
                                date: '$createdAt'
                            }
                        },
                        revenue: { $sum: '$totalPrice' },
                        orders: { $sum: 1 }
                    }
                },
                {
                    $sort: { _id: 1 }
                },
                {
                    $project: {
                        _id: 0,
                        date: '$_id',
                        revenue: 1,
                        orders: 1
                    }
                }
            ])
        ]);

        // Xử lý dữ liệu
        const currentRevenueTotal = currentRevenue[0]?.total || 0;
        const previousRevenueTotal = previousRevenue[0]?.total || 0;
        const revenuePercentageChange = previousRevenueTotal > 0 
            ? ((currentRevenueTotal - previousRevenueTotal) / previousRevenueTotal) * 100 
            : 0;

        const ordersPercentageChange = previousOrdersCount > 0
            ? ((currentOrdersCount - previousOrdersCount) / previousOrdersCount) * 100
            : 0;

        const averageOrderValue = currentOrdersCount > 0 
            ? currentRevenueTotal / currentOrdersCount 
            : 0;

        // Xử lý dữ liệu biểu đồ - đảm bảo có đủ ngày
        const chartDataMap = new Map(
            chartData.map(item => [item.date, item])
        );

        // Tạo mảng đầy đủ các ngày trong khoảng thời gian
        const fullChartData = [];
        const currentDate = new Date(start);
        while (currentDate <= end) {
            const dateStr = currentDate.toISOString().split('T')[0];
            const data = chartDataMap.get(dateStr);
            
            fullChartData.push({
                date: dateStr,
                revenue: data?.revenue || 0,
                orders: data?.orders || 0
            });
            
            currentDate.setDate(currentDate.getDate() + 1);
        }

        const dashboardStats: DashboardStats = {
            revenue: {
                total: currentRevenueTotal,
                percentageChange: Math.round(revenuePercentageChange * 100) / 100
            },
            completedOrders: {
                total: currentOrdersCount,
                percentageChange: Math.round(ordersPercentageChange * 100) / 100
            },
            averageOrderValue: Math.round(averageOrderValue),
            activeProducts: activeProductsCount,
            totalCollaborators: totalCollaboratorsCount,
            pendingOrders: pendingOrdersCount,
            pendingLiquidations: pendingLiquidationsCount,
            pendingWithdrawals: {
                count: pendingWithdrawalsData[0]?.count || 0,
                totalAmount: pendingWithdrawalsData[0]?.totalAmount || 0
            },
            revenueChart: fullChartData.map(item => ({
                date: item.date,
                revenue: item.revenue
            })),
            ordersChart: fullChartData.map(item => ({
                date: item.date,
                orders: item.orders
            }))
        };

        return {
            success: true,
            data: dashboardStats
        };
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        return {
            success: false,
            error: error instanceof Error ? error.message : 'Lỗi khi lấy dữ liệu dashboard'
        };
    }
}