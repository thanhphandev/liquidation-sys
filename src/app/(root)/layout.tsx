import Banner from '@/components/layout/app/banner'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
        <Banner />
        {children}
    </div>
  )
}

export default Layout