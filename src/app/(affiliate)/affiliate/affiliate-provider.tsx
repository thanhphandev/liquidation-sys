'use client'

import { useState, useEffect } from 'react'
import { CollaboratorHeader } from '@/components/collaborator/layout/header'
import { CollaboratorSidebar } from '@/components/collaborator/layout/sidebar'
import { cn } from '@/lib/utils'
import { useSessionStore } from '@/stores/session-store'

export default function AffiliateLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const { user } = useSessionStore();
  
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen)
  const closeSidebar = () => setSidebarOpen(false)
  
  // Check if we're on mobile based on screen width
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    // Initial check
    checkMobile()
    
    // Add resize listener
    window.addEventListener('resize', checkMobile)
    
    // Clean up
    return () => window.removeEventListener('resize', checkMobile)
  }, [])
  
  // Close sidebar when transitioning from mobile to desktop
  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false)
    }
  }, [isMobile])
  
  return (
    <div className="flex h-screen bg-gray-50 ">
      {/* Desktop sidebar - hidden on mobile */}
      <div className="hidden md:block">
        <CollaboratorSidebar />
      </div>
      
      {/* Mobile sidebar - visible only when toggled */}
      {isMobile && (
        <div 
          className={cn(
            "fixed inset-y-0 left-0 z-50 transition-transform transform-gpu duration-300",
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <CollaboratorSidebar isMobile={true} onClose={closeSidebar} />
        </div>
      )}
      
      {/* Backdrop for mobile */}
      {sidebarOpen && isMobile && (
        <div 
          className="fixed inset-0 bg-black/30 z-40"
          onClick={closeSidebar}
        ></div>
      )}
      
      {/* Main content container */}
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        <CollaboratorHeader 
          name={user?.name || 'Cộng tác viên'} 
          toggleMobileSidebar={toggleSidebar} 
        />
        
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 bg-gradient-to-br from-indigo-50 to-purple-50">
          <div className="container mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}