'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  CreditCard, 
  ChevronLeft, 
  ChevronRight,
  User,
  Menu
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const navItems = [
  {
    title: 'Dashboard',
    href: '/affiliate/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />
  },
  {
    title: 'Rút tiền',
    href: '/affiliate/withdrawals',
    icon: <CreditCard className="w-5 h-5" />
  },
  {
    title: 'Cá nhân',
    href: '/affiliate/profile',
    icon: <User className="w-5 h-5" />
  }
]

interface SidebarProps {
  className?: string;
  isMobile?: boolean;
  onClose?: () => void;
}

export function CollaboratorSidebar({ className, isMobile = false, onClose }: SidebarProps) {
  const [expanded, setExpanded] = useState(!isMobile)
  const pathname = usePathname()
  const router = useRouter()
  
  // Set sidebar to expanded on desktop view by default
  useEffect(() => {
    setExpanded(!isMobile)
  }, [isMobile])
  
  // Handle navigation item click
  const handleNavClick = (href: string) => {
    // If mobile, close the sidebar
    if (isMobile && onClose) {
      onClose()
    }
    // If active link is clicked again, do nothing
    if (pathname === href) return
    
    // Navigate to the link
    router.push(href)
  }
  
  return (
    <div className={cn(
      "h-full flex flex-col border-r bg-white transition-all duration-300",
      expanded ? "w-64" : "w-[70px]",
      isMobile ? "shadow-lg" : "shadow-sm",
      className
    )}>
      <div className="flex items-center justify-between p-4 border-b h-[68px] bg-blue-50">
        {expanded ? (
          <div className="font-semibold text-lg overflow-hidden text-blue-600 flex items-center">
            <span className="mr-2">Cộng tác viên</span>
          </div>
        ) : (
          <div className="w-full flex justify-center">
            <Menu className="text-blue-600 h-5 w-5" />
          </div>
        )}
        
        {isMobile ? (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-blue-100"
          >
            <ChevronLeft className="h-5 w-5 text-blue-600" />
          </Button>
        ) : (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setExpanded(!expanded)}
            className="rounded-full hover:bg-blue-100"
          >
            {expanded ? 
              <ChevronLeft className="h-5 w-5 text-blue-600" /> : 
              <ChevronRight className="h-5 w-5 text-blue-600" />
            }
          </Button>
        )}
      </div>
      
      <div className="flex-1 py-6 overflow-y-auto">
        <nav className="space-y-2 px-3">
          <TooltipProvider delayDuration={300}>
            {navItems.map((item) => (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <div 
                    onClick={() => handleNavClick(item.href)}
                    className={cn(
                      "flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer",
                      pathname === item.href ? 
                        "bg-blue-100 text-blue-700 shadow-sm" : 
                        "text-gray-700 hover:bg-gray-50 hover:text-blue-600",
                      !expanded && "justify-center"
                    )}
                  >
                    <div className={cn(
                      "flex items-center justify-center",
                      pathname === item.href ? "text-blue-700" : "text-gray-500"
                    )}>
                      {item.icon}
                    </div>
                    {expanded && (
                      <span className="ml-3 truncate">{item.title}</span>
                    )}
                  </div>
                </TooltipTrigger>
                {!expanded && (
                  <TooltipContent side="right">
                    {item.title}
                  </TooltipContent>
                )}
              </Tooltip>
            ))}
          </TooltipProvider>
        </nav>
      </div>
      
      {/* Footer component */}
      <div className="border-t p-4 bg-gray-50">
        {expanded ? (
          <div className="text-xs text-gray-500 truncate">
            v1.0.0 | © 2025 TLLX
          </div>
        ) : (
          <div className="flex justify-center text-xs text-gray-500">
            v1
          </div>
        )}
      </div>
    </div>
  )
}