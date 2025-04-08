import UserList from '@/components/users/UserList'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh sách người dùng'
}

export default function Page() {
  return (
    <div className="container mx-auto py-10">
      <UserList />
    </div>
  )
}
