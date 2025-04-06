import { BankInfoForm } from '@/components/collaborator/bank-info-form'
import ReferralCard from '@/components/affiliate/referrals-card'
import { ProfileDetails } from '@/components/affiliate/profile-details'
import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Hồ sơ cá nhân',
  description: 'Quản lý thông tin cá nhân và cài đặt tài khoản của bạn',
}

export default async function CollaboratorProfilePage() {
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Hồ sơ cá nhân</h2>
        <p className="text-muted-foreground">
          Quản lý thông tin cá nhân và cài đặt tài khoản của bạn
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProfileDetails />
        <div className="space-y-6">
          <BankInfoForm />
        </div>
      </div>

      {/* <PasswordChange /> */}

      <div className="mt-6">
        <ReferralCard 
          programName="Chương trình Cộng tác viên"
        />
      </div>
    </div>
  )
}
