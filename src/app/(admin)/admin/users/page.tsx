'use client'

import { useEffect, useState } from 'react'
import { getAllUsers } from '@/actions/user.action'
import UserList from '@/components/users/UserList'
import type { IUserWithRole } from '@/types'
import Loading from '@/components/widgets/loading'

export default function Page() {
  const [users, setUsers] = useState<IUserWithRole[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const result = await getAllUsers()
        setUsers(result || [])
      } catch (error) {
        console.error('Error fetching users:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  if (loading) return <div><Loading /></div>

  return (
    <div className="container mx-auto py-10">
      <UserList data={users} />
    </div>
  )
}
