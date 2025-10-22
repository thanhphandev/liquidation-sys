'use client'

import { WithdrawalForm } from '@/components/affiliate/withdrawal-form'
import { WithdrawalHistory } from '@/components/affiliate/withdrawal-history'
import { useQuery } from '@tanstack/react-query'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import { Skeleton } from '@/components/ui/skeleton'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function WithdrawalsContent() {
  const { data: profile, isPending } = useQuery({
    queryKey: ['collaborator-profile'],
    queryFn: getCollaboratorProfile,
    refetchOnWindowFocus: true,
    staleTime: 0
  })

  const bankInfoComplete = !!(
    profile &&
    profile.bankInfo?.accountNumber &&
    profile.bankInfo?.bankName &&
    profile.bankInfo?.accountHolder
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold tracking-tight">Rút tiền</h2>
        <p className="text-muted-foreground">
          Quản lý việc rút tiền từ tài khoản cộng tác viên của bạn
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <WithdrawalForm 
          isPending={isPending} 
          balance={profile?.balance ?? 0} 
          bankInfoComplete={bankInfoComplete}
        />
      </div>

      <div className="mt-6">
        {isPending ? (
          <WithdrawalHistorySkeleton />
        ) : (
          <WithdrawalHistory history={profile?.withdrawalHistory || []} />
        )}
      </div>
    </div>
  )
}

// Skeleton for withdrawal history
const WithdrawalHistorySkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-40" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
