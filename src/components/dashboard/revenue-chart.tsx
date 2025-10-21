'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    TooltipProps
} from 'recharts';
import { formatMoney } from '@/lib/utils';

interface RevenueChartProps {
    data: Array<{
        date: string;
        revenue: number;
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
                Doanh thu: <span className="font-semibold text-primary">
                    {formatMoney(data.value as number)}
                </span>
            </p>
        </div>
    );
}

export function RevenueChart({ data }: RevenueChartProps) {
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
                <CardTitle>Doanh Thu Theo Thời Gian</CardTitle>
                <CardDescription>
                    Biểu đồ doanh thu từ các đơn hàng đã hoàn thành
                </CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={formattedData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis 
                            dataKey="displayDate" 
                            className="text-xs"
                            tick={{ fontSize: 12 }}
                        />
                        <YAxis 
                            className="text-xs"
                            tick={{ fontSize: 12 }}
                            tickFormatter={(value) => {
                                if (value >= 1000000) {
                                    return `${(value / 1000000).toFixed(1)}M`;
                                }
                                if (value >= 1000) {
                                    return `${(value / 1000).toFixed(0)}K`;
                                }
                                return value.toString();
                            }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Line 
                            type="monotone" 
                            dataKey="revenue" 
                            stroke="hsl(var(--primary))" 
                            strokeWidth={2}
                            dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
