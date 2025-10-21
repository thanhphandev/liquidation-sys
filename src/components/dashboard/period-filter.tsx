'use client'

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PeriodFilterProps {
    value: 'today' | '7days' | '30days';
    onChange: (value: 'today' | '7days' | '30days') => void;
}

const periods = [
    { value: 'today' as const, label: 'Hôm nay' },
    { value: '7days' as const, label: '7 ngày' },
    { value: '30days' as const, label: '30 ngày' }
];

export function PeriodFilter({ value, onChange }: PeriodFilterProps) {
    return (
        <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-muted-foreground">
                Xem theo:
            </span>
            {periods.map((period) => (
                <Button
                    key={period.value}
                    variant={value === period.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onChange(period.value)}
                    className={cn(
                        "transition-all",
                        value === period.value && "shadow-md"
                    )}
                >
                    {period.label}
                </Button>
            ))}
        </div>
    );
}
