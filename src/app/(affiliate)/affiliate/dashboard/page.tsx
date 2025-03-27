import { getSession } from '@/actions/auth.action'
import { getCollaboratorById } from '@/actions/collaborator.action'
import ReferralCard from '@/components/affiliate/refferals-card'
import React from 'react'
import { redirect } from 'next/navigation'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { env } from '@/env'

export const dynamic = "force-dynamic"

const Page = async () => {
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }

  const collaborator = await getCollaboratorById(session.userId)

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
        
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid grid-cols-2 w-full max-w-md mx-auto bg-white/50 backdrop-blur-sm shadow-sm rounded-full p-1 mb-4">
            <TabsTrigger 
              value="history" 
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Lịch sử hoa hồng
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-500 data-[state=active]:text-white"
            >
              Phân tích
            </TabsTrigger>
          </TabsList>
          <TabsContent value="history" className="mt-4">
            <CommissionHistory history={collaborator.data.commissionHistory ?? []} />
          </TabsContent>
          <TabsContent value="analytics" className="mt-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-purple-100/50 transition-all hover:shadow-2xl">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
                    Phân tích sắp ra mắt
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Chúng tôi đang phát triển các biểu đồ và báo cáo chi tiết.
                  </p>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-purple-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Cập nhật sớm
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default Page
