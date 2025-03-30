import { redirect } from 'next/navigation'
import { getCollaboratorProfile } from '@/actions/collaborator-profile.action'
import { getSession } from '@/actions/auth.action'
import { WithdrawalForm } from '@/components/collaborator/withdrawal-form'
import { WithdrawalHistory } from '@/components/collaborator/withdrawal-history'
import { Suspense } from 'react'

export const metadata = {
  title: 'Rút tiền | Cộng tác viên',
  description: 'Quản lý rút tiền cho tài khoản cộng tác viên',
}

export default async function AffiliateWithdrawalsPage() {
  const session = await getSession()
  
  if (!session) {
    redirect('/login')
  }

  const profile = await getCollaboratorProfile()
  
  if (!profile) {
    redirect('/login')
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
