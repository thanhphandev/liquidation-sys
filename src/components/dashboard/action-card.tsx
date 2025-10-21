'use client'

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActionCardProps {
    title: string;
    count: number;
    icon: LucideIcon;
    description?: string;
    href: string;
    variant?: 'warning' | 'danger' | 'info';
    extraInfo?: string;
}

const variantStyles = {
    warning: {
        badge: 'bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20 border-yellow-200',
        icon: 'bg-yellow-500/10 text-yellow-600',
        border: 'border-yellow-200'
    },
    danger: {
        badge: 'bg-red-500/10 text-red-700 hover:bg-red-500/20 border-red-200',
        icon: 'bg-red-500/10 text-red-600',
        border: 'border-red-200'
    },
    info: {
        badge: 'bg-blue-500/10 text-blue-700 hover:bg-blue-500/20 border-blue-200',
        icon: 'bg-blue-500/10 text-blue-600',
        border: 'border-blue-200'
    }
};

export function ActionCard({
    title,
    count,
    icon: Icon,
    description,
    href,
    variant = 'warning',
    extraInfo
}: ActionCardProps) {
    const styles = variantStyles[variant];
    
    return (
        <Card className={cn("border-2 transition-all hover:shadow-md", styles.border)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {title}
                </CardTitle>
                <div className={cn("p-2 rounded-lg", styles.icon)}>
                    <Icon className="h-4 w-4" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between">
                    <div>
                        <Badge 
                            variant="outline" 
                            className={cn("text-lg font-bold px-3 py-1", styles.badge)}
                        >
                            {count}
                        </Badge>
                        {description && (
                            <p className="text-xs text-muted-foreground mt-2">
                                {description}
                            </p>
                        )}
                        {extraInfo && (
                            <p className="text-sm font-semibold text-foreground mt-1">
                                {extraInfo}
                            </p>
                        )}
                    </div>
                    <Link href={href}>
                        <Button size="sm" variant="ghost" className="gap-1">
                            Xử lý
                            <ArrowRight className="h-3 w-3" />
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
