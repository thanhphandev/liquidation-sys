import LoginForm from '@/components/auth/signin-form'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Đăng nhập | Hệ thống quản lý',
  description: 'Đăng nhập vào hệ thống',
}
const Login = async () => {

  return (
    <div className='flex justify-center items-center h-screen'>
      <LoginForm />
    </div>
  )
}

export default Login
