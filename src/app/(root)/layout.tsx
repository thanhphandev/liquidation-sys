import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-eggshell">
      <Header />
      {children}
      <Footer />
    </div>
  )
}

export default Layout