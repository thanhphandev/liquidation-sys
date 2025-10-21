'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    TooltipProps
} from 'recharts';

interface OrdersChartProps {
    data: Array<{
        date: string;
        orders: number;
    }>;
}

function CustomTooltip({ active, payload }: TooltipProps<number, string>) {
    if (!active || !payload || !payload.length) {
        return null;
    }

    const data = payload[0];
    const date = new Date(data.payload.date);
    const formattedDate = date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });

    return (
        <div className="bg-background border rounded-lg shadow-lg p-3">
            <p className="text-sm font-medium mb-1">{formattedDate}</p>
            <p className="text-sm text-muted-foreground">
                Đơn hàng: <span className="font-semibold text-primary">
                    {data.value}
                </span>
            </p>
        </div>
    );
}

export function OrdersChart({ data }: OrdersChartProps) {
    // Format date cho trục X
    const formattedData = data.map(item => ({
        ...item,
        displayDate: new Date(item.date).toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit'
        })
    }));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Số Lượng Đơn Hàng Theo Thời Gian</CardTitle>
                <CardDescription>
                    Biểu đồ số lượng đơn hàng đã hoàn thành
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={formattedData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis 
                            dataKey="displayDate" 
                            className="text-xs"
                            tick={{ fontSize: 12 }}
                        />
                        <YAxis 
                            className="text-xs"
                            tick={{ fontSize: 12 }}
                            allowDecimals={false}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar 
                            dataKey="orders" 
                            fill="hsl(var(--primary))" 
                            radius={[8, 8, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
