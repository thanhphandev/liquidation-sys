import ReferralCard from '@/components/affiliate/refferals-card'
import React from 'react'
import { redirect } from 'next/navigation'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Thông tin tổng quan',
  description: 'Tổng quan về hệ thống cộng tác viên',
}

export const dynamic = "force-dynamic"

const Page = async () => {
  const collaborator = await getCollaboratorProfile();
  if (!collaborator) {
    redirect('/auth/sign-in')
  }
  const totalEarnings =
    collaborator.commissionHistory?.reduce((acc, commission) => acc + commission.commissionAmount, 0) ?? 0;

  return (
    <div className="container mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
          Xin chào {collaborator.userId?.name ?? 'Người dùng'}
        </h1>
      </div>
      <PerformanceSummary
        balance={collaborator.balance ?? 0}
        totalReferrals={collaborator.totalReferrals ?? 0}
        commissionRate={collaborator.commissionRate ?? 0}
      />
      <ReferralCard
        referralCode={collaborator.referralCode ?? ''}
        totalReferrals={collaborator.totalReferrals ?? 0}
        totalEarnings={totalEarnings}
      />

      <CommissionHistory history={collaborator.commissionHistory ?? []} />
    </div>
  )
}

export default Page
