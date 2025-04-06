import ReactQueryProvider from '@/components/react-query/react-query-provider'
import React from 'react'

export default function Layout ({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      {children}
    </ReactQueryProvider>
  )
}
