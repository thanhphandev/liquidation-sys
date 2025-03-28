import { getSession } from '@/actions/auth.action'
import { getCollaboratorById } from '@/actions/collaborator.action'
import ReferralCard from '@/components/affiliate/refferals-card'
import React from 'react'
import { redirect } from 'next/navigation'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import { env } from '@/env'
import LogoutButton from '@/components/affiliate/logout-button'

export const dynamic = "force-dynamic"

const Page = async () => {
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }

  const collaborator = await getCollaboratorById(session.session.userId)

  if (!collaborator?.success || !collaborator?.data) {
    return <div className="text-center text-red-500 font-bold text-lg">Không tìm thấy thông tin CTV</div>
  }

  const baseUrl = env.NEXT_PUBLIC_APP_URL ?? 'https://thanhlylongxuyen.com'
  const referralLink = `${baseUrl}/?ref=${collaborator.data.referralCode ?? ''}`

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 md:p-8 lg:p-12">
      <div className="container mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
            Xin chào {collaborator.data?.userId?.name ?? 'Người dùng'}
          </h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <PerformanceSummary 
              totalEarnings={collaborator.data.totalEarnings ?? 0} 
              totalReferrals={collaborator.data.totalReferrals ?? 0}
              commissionRate={collaborator.data.comissionRate ?? 0}
            />
          </div>
          <div>
            <ReferralCard 
              referralCode={collaborator.data.referralCode ?? ''} 
              referralLink={referralLink} 
            />
          </div>
        </div>
        
        <CommissionHistory history={collaborator.data.commissionHistory ?? []} />
        <LogoutButton />
      </div>
    </div>
  )
}

export default Page
