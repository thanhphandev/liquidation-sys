'use client'

import { BankInfoForm } from '@/components/affiliate/bank-info-form'
import { ProfileDetails } from '@/components/affiliate/profile-details'
import { useQuery } from '@tanstack/react-query'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function ProfileContent() {
  const { data: profile, isPending } = useQuery({
    queryKey: ['collaborator-profile'],
    queryFn: getCollaboratorProfile,
    refetchOnWindowFocus: true,
    staleTime: 0
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
          Hồ sơ cá nhân
        </h2>
        <p className="text-muted-foreground">
          Quản lý thông tin cá nhân và cài đặt tài khoản của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {isPending ? (
          <>
            <ProfileDetailsSkeleton />
            <BankInfoSkeleton />
          </>
        ) : (
          <>
            {profile && <ProfileDetails profile={profile} />}
            <div className="space-y-6">
              <BankInfoForm bankInfo={profile?.bankInfo} />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// Skeleton for profile details
const ProfileDetailsSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-40" />
      </CardHeader>
      <CardContent className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

// Skeleton for bank info
const BankInfoSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-40" />
      </CardHeader>
      <CardContent className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
        <Skeleton className="h-10 w-full mt-4" />
      </CardContent>
    </Card>
  )
}
