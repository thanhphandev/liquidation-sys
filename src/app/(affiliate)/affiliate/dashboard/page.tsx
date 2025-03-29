import { getSession } from '@/actions/auth.action'
import { getCollaboratorById } from '@/actions/collaborator.action'
import ReferralCard from '@/components/affiliate/refferals-card'
import React from 'react'
import { redirect } from 'next/navigation'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import LogoutButton from '@/components/affiliate/logout-button'

export const dynamic = "force-dynamic"

const Page = async () => {
  const session = await getSession();

  if (!session) {
    redirect('/login')
  }

  const collaborator = await getCollaboratorById(session.session.userId)
  if (!collaborator) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-8 lg:p-12">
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
        />

        <CommissionHistory history={collaborator.commissionHistory ?? []} />
        <LogoutButton />
      </div>
    </div>
  )
}

export default Page
