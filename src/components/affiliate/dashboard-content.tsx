'use client'

import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCollaboratorProfile, getCollaboratorStats } from '@/actions/collaborator-profile.action'
import { WelcomePane } from '@/components/affiliate/welcome-pane'
import ReferralCard from '@/components/affiliate/referrals-card'
import CommissionHistory from '@/components/affiliate/commission-history'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatMoney } from '@/lib/utils'
import { 
  Wallet, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

export const DashboardContent = () => {
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['collaborator-profile'],
    queryFn: getCollaboratorProfile,
    refetchOnWindowFocus: true,
    staleTime: 0
  });

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['collaborator-stats'],
    queryFn: getCollaboratorStats,
    refetchOnWindowFocus: true,
    staleTime: 0
  });

  const isLoading = profileLoading || statsLoading;

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!profile || !stats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="p-6 text-center">
          <p className="text-muted-foreground">Không thể tải thông tin cộng tác viên</p>
        </Card>
      </div>
    );
  }

  // Calculate percentage change (mock data - you can implement actual logic)
  const percentageChange = stats.monthlyEarnings > 0 ? '+12.5' : '0';
  const isPositiveChange = parseFloat(percentageChange) > 0;

  return (
    <div className="space-y-6 p-6">
      {/* Welcome Section */}
      <WelcomePane />

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Balance Card */}
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Số dư hiện tại
            </CardTitle>
            <Wallet className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatMoney(stats.balance)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Có thể rút về tài khoản
            </p>
            <Link href="/affiliate/withdrawals">
              <Button variant="link" className="p-0 h-auto mt-2 text-green-600">
                Rút tiền →
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Monthly Earnings Card */}
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Thu nhập tháng này
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {formatMoney(stats.monthlyEarnings)}
            </div>
            <div className="flex items-center text-xs mt-1">
              {isPositiveChange ? (
                <>
                  <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                  <span className="text-green-600 font-medium">{percentageChange}%</span>
                </>
              ) : (
                <>
                  <ArrowDownRight className="h-3 w-3 text-red-600 mr-1" />
                  <span className="text-red-600 font-medium">{percentageChange}%</span>
                </>
              )}
              <span className="text-muted-foreground ml-1">so với tháng trước</span>
            </div>
          </CardContent>
        </Card>

        {/* Total Referrals Card */}
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tổng giới thiệu
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {stats.totalReferrals}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {stats.monthlyReferrals} đơn hàng tháng này
            </p>
          </CardContent>
        </Card>

        {/* Commission Rate Card */}
        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tỷ lệ hoa hồng
            </CardTitle>
            <DollarSign className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {stats.commissionRate}%
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Trên mỗi đơn hàng thành công
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Withdrawals Alert */}
      {stats.pendingWithdrawals > 0 && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-900">
                  Yêu cầu rút tiền đang chờ xử lý
                </p>
                <p className="text-sm text-yellow-700">
                  Tổng số tiền: {formatMoney(stats.pendingWithdrawals)}
                </p>
              </div>
            </div>
            <Link href="/affiliate/withdrawals">
              <Button variant="outline" size="sm" className="border-yellow-600 text-yellow-700 hover:bg-yellow-100">
                Xem chi tiết
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Referral Card */}
      <div id="referral-section">
        <ReferralCard profile={profile} />
      </div>

      {/* Recent Withdrawals */}
      {stats.recentWithdrawals && stats.recentWithdrawals.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Lịch sử rút tiền gần đây</span>
              <Link href="/affiliate/withdrawals">
                <Button variant="ghost" size="sm">
                  Xem tất cả →
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.recentWithdrawals.map((withdrawal, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Wallet className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium">{formatMoney(withdrawal.amount)}</p>
                      <p className="text-xs text-muted-foreground">
                        {withdrawal.bankInfo.bankName} - {withdrawal.bankInfo.accountNumber}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-100 text-green-800 border-green-200">
                      Hoàn thành
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      {new Date(withdrawal.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Commission History */}
      {profile.commissionHistory && profile.commissionHistory.length > 0 && (
        <CommissionHistory commissionHistory={profile.commissionHistory} />
      )}

      {/* Empty State for New Collaborators */}
      {profile.commissionHistory.length === 0 && (
        <Card className="text-center p-12">
          <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-10 w-10 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Bắt đầu kiếm tiền ngay!</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Chia sẻ mã giới thiệu của bạn với bạn bè và người thân. 
                Bạn sẽ nhận được {stats.commissionRate}% hoa hồng từ mỗi đơn hàng thành công!
              </p>
            </div>
            <div className="flex gap-3 mt-4">
              <Button asChild className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Link href="#referral-section">
                  Chia sẻ mã ngay
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/affiliate/profile">
                  Cập nhật thông tin
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

// Loading skeleton component
const DashboardSkeleton = () => {
  return (
    <div className="space-y-6 p-6">
      {/* Welcome Skeleton */}
      <Skeleton className="h-10 w-64" />

      {/* Stats Grid Skeleton */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-4 rounded" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-8 w-32 mb-2" />
              <Skeleton className="h-3 w-40" />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Referral Card Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        </CardContent>
      </Card>

      {/* Commission History Skeleton */}
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
