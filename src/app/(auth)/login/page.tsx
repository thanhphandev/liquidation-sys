import { getSession } from '@/actions/auth.action'
import LoginForm from '@/components/auth/signin-form'
import { redirect } from 'next/navigation';
import React from 'react'

const Login = async() => {
  const session = await getSession();
  if(session){
    redirect('/admin/dashboard')
  }
  return (
    <div className='flex justify-center items-center h-screen'>
        <LoginForm />
    </div>
  )
}

export default Login