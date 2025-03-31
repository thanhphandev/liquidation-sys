import { getCurrentUser } from '@/actions/auth.action'
import LoginForm from '@/components/auth/signin-form'
import { permanentRedirect } from 'next/navigation';
import React from 'react'

const Login = async() => {

  const user = await getCurrentUser();
    if(user?.role == "collaborator") {
      permanentRedirect("/affiliate/dashboard");
    } else if (user?.role == "admin" || user?.role == "staff"){
      permanentRedirect("/admin/dashboard");
    }


  return (
    <div className='flex justify-center items-center h-screen'>
        <LoginForm />
    </div>
  )
}

export default Login
