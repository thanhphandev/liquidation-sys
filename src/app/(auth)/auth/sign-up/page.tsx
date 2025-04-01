import SignUpForm from '@/components/auth/signup-form'
import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Đăng ký | Hệ thống quản lý',
  description: 'Đăng ký tài khoản mới',
}

const Signup = async () => {
  return (
    <div className='flex justify-center items-center pt-10'>
      <SignUpForm />
    </div>
  )
}

export default Signup
