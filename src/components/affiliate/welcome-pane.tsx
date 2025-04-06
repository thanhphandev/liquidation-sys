"use client"
import { useSessionStore } from '@/stores/session-store'
import React from 'react'

export const WelcomePane = () => {
  const { user } = useSessionStore()
  return (
    <>
      {
        user &&
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">
            Xin chào {user.name ?? 'Người dùng'}
          </h1>
        </div>
      }
    </>
  )
}
