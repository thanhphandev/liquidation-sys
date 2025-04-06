import ReferralCard from '@/components/affiliate/referrals-card'
import React from 'react'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import type { Metadata } from 'next'
import { WelcomePane } from '@/components/affiliate/welcome-pane'

export const metadata: Metadata = {
  title: 'Thông tin tổng quan',
  description: 'Tổng quan về hệ thống cộng tác viên',
}

export const dynamic = "force-dynamic"

const Page = async () => {

  return (
    <div className="container mx-auto space-y-8">
      <WelcomePane />
      <PerformanceSummary />
      <ReferralCard />
      <CommissionHistory />
    </div>
  )
}

export default Page
