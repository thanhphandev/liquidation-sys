import Footer from '@/components/layout/root/footer'
import Header from '@/components/layout/root/header'
import LiquidationButton from '@/components/layout/root/liquidation-button'
import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Header />
      {children}
      <LiquidationButton />
      <Footer />
    </div>
  )
}

export default Layout