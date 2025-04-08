'use client'

import { BankInfoForm } from '@/components/collaborator/bank-info-form'
import { ProfileDetails } from '@/components/affiliate/profile-details'
import { useQuery } from '@tanstack/react-query';
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action';

export default function CollaboratorProfilePage() {
  const { data: profile } = useQuery({
    queryKey: ["collaboratorProfile"],
    queryFn: getCollaboratorProfile
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Hồ sơ cá nhân</h2>
        <p className="text-muted-foreground">
          Quản lý thông tin cá nhân và cài đặt tài khoản của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {profile && <ProfileDetails profile={profile} />}
        <div className="space-y-6">
          <BankInfoForm bankInfo={profile?.bankInfo} />
        </div>
      </div>

    </div>
  )
}
