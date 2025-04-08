'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  CreditCard, 
  ChevronLeft, 
  ChevronRight,
  User
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { useRouter } from 'next/navigation'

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
  // {
  //   title: 'Phân tích',
  //   href: '/affiliate/analytics',
  //   icon: <BarChart className="w-5 h-5" />
  // },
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
  const [expanded, setExpanded] = useState(true)
  const router = useRouter()
  const pathname = usePathname()
  
  // Set sidebar to expanded on mobile view
  useEffect(() => {
    if (isMobile) {
      setExpanded(true)
    }
  }, [isMobile])

  const handleCLickPath = (href: string) => {
    onClose?.()
    router.push(href)
  }
  
  return (
    <div className={cn(
      "h-full flex flex-col border-r bg-white transition-all duration-300 shadow-sm",
      expanded ? "w-64" : "w-[70px]",
      className
    )}>
      <div className="flex items-center justify-between p-4 border-b h-[68px]">
        {expanded && (
          <div className="font-semibold text-lg overflow-hidden text-blue-600">
            Cộng tác viên
          </div>
        )}
        {isMobile ? (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onClose}
            className="rounded-full hover:bg-gray-100"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        ) : (
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setExpanded(!expanded)}
            className="rounded-full hover:bg-gray-100"
          >
            {expanded ? 
              <ChevronLeft className="h-5 w-5" /> : 
              <ChevronRight className="h-5 w-5" />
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
                  <div onClick={() => handleCLickPath(item.href)}>
                    <div className={cn(
                      "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                      pathname === item.href ? 
                        "bg-blue-50 text-blue-600" : 
                        "text-gray-700 hover:bg-gray-50 hover:text-blue-600",
                      !expanded && "justify-center"
                    )}>
                      <div className={cn(
                        "flex items-center justify-center",
                        pathname === item.href ? "text-blue-600" : "text-gray-500"
                      )}>
                        {item.icon}
                      </div>
                      {expanded && (
                        <span className="ml-3 truncate">{item.title}</span>
                      )}
                    </div>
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
      <div className="border-t p-4">
        {expanded ? (
          <div className="text-xs text-gray-500 truncate">
            v1.0.0 | © 2025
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