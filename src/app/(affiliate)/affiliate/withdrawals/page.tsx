import { redirect } from 'next/navigation'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import { WithdrawalForm } from '@/components/collaborator/withdrawal-form'
import { WithdrawalHistory } from '@/components/collaborator/withdrawal-history'
import { Suspense } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Rút tiền',
  description: 'Quản lý rút tiền cho tài khoản cộng tác viên',
}

export const dynamic = 'force-dynamic'

export default async function AffiliateWithdrawalsPage() {
  const profile = await getCollaboratorProfile()
  
  if (!profile) {
    redirect('/auth/sign-in')
  }

  const hasBankInfo = profile.bankInfo?.accountNumber && 
                     profile.bankInfo?.bankName && 
                     profile.bankInfo?.accountHolder
  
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
          balance={profile.balance || 0} 
          bankInfoComplete={!!hasBankInfo} 
        />
      </div>
      
      <div className="mt-6">
        <Suspense fallback={<div>Đang tải...</div>}>
          <WithdrawalHistory history={profile.withdrawalHistory || []} />
        </Suspense>
      </div>
    </div>
  )
}
