'use client'

import ReferralCard from '@/components/affiliate/referrals-card'
import React from 'react'
import CommissionHistory from '@/components/affiliate/commission-history'
import PerformanceSummary from '@/components/affiliate/performance-summary'
import { WelcomePane } from '@/components/affiliate/welcome-pane'
import { useQuery } from '@tanstack/react-query';
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action';

const Page = () => {
  const { data: profile } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  });

  return (
    <div className="container mx-auto space-y-8">
      <WelcomePane />
      {profile && <PerformanceSummary data={profile} />}
      {profile && <ReferralCard profile={profile}/>}
      {profile && <CommissionHistory commissionHistory={profile?.commissionHistory}/>}
    </div>
  )
}

export default Page
