import { Suspense } from 'react'
import { BankInfoForm } from '@/components/collaborator/bank-info-form'
import ReferralCard from '@/components/affiliate/refferals-card'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import { redirect } from 'next/navigation'
import { ProfileDetails } from '@/components/affiliate/profile-details'
import type { ICollaboratorDetails } from '@/types'
import type { Metadata } from 'next'
// import { PasswordChange } from '@/components/auth/password-change'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Hồ sơ cá nhân',
  description: 'Quản lý thông tin cá nhân và cài đặt tài khoản của bạn',
}

export default async function CollaboratorProfilePage() {
  
  const profile = await getCollaboratorProfile()

  if (!profile) {
    redirect('/auth/sign-in')
  }

  const user = profile.userId as ICollaboratorDetails['userId']
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Hồ sơ cá nhân</h2>
        <p className="text-muted-foreground">
          Quản lý thông tin cá nhân và cài đặt tài khoản của bạn
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Suspense fallback={<div>Đang tải...</div>}>
          <ProfileDetails 
            name={user.name} 
            email={user.email} 
            phone={user.phone} 
            memberSince={new Date(profile.createdAt || Date.now())}
            referralCode={profile.referralCode}
          />
        </Suspense>
        
        <div className="space-y-6">
          <BankInfoForm initialData={profile.bankInfo} />
        </div>
      </div>

      {/* <PasswordChange /> */}

      <div className="mt-6">
        <ReferralCard 
          referralCode={profile.referralCode} 
          totalReferrals={profile.totalReferrals || 0}
          totalEarnings={profile.balance || 0}
          programName="Chương trình Cộng tác viên"
          rewardDescription={`Chia sẻ và nhận ${profile.commissionRate}% hoa hồng từ mỗi đơn hàng`}
        />
      </div>
    </div>
  )
}
