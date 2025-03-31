import { getCurrentUser } from '@/actions/auth.action';
import SignUpForm from '@/components/auth/signup-form'
import { permanentRedirect } from 'next/navigation';
import React from 'react'

const Signup = async () => {
  const user = await getCurrentUser();

  if(user?.role == "collaborator") {
    permanentRedirect("/affiliate/dashboard");
  } else if (user?.role == "admin" || user?.role == "staff"){
    permanentRedirect("/admin/dashboard");
  }
  return (
    <div className='flex justify-center items-center pt-10'>
        <SignUpForm />
    </div>
  )
}

export default Signup
