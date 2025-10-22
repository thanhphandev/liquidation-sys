'use client'

import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  CreditCard,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  useSidebar
} from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import HeaderAvatar from '@/components/dashboard/HeaderAvatar'

const mainNavItems = [
  {
    title: 'Tổng quan',
    href: '/affiliate/dashboard',
    icon: LayoutDashboard,
    badge: null
  },
  {
    title: 'Rút tiền',
    href: '/affiliate/withdrawals',
    icon: CreditCard,
    badge: null
  },
  // {
  //   title: 'Thống kê',
  //   href: '/affiliate/analytics',
  //   icon: TrendingUp,
  //   badge: 'Sớm'
  // }
]

const settingsNavItems = [
  {
    title: 'Hồ sơ cá nhân',
    href: '/affiliate/profile',
    icon: User,
    badge: null
  }
]

export function CollaboratorAppSidebar() {
  const pathname = usePathname()
  const { open } = useSidebar()

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="border-b px-4 py-5">
        <Link href="/affiliate/dashboard" className="flex items-center gap-3">
          {open && (
            <div className="flex flex-col">
              <span className="text-base font-bold text-gray-900">Cộng tác viên</span>
              <span className="text-xs text-gray-500">Hệ thống thanh lý</span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Menu chính
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={cn(
                        "group relative mb-1 h-11 rounded-lg transition-all duration-200",
                        isActive 
                          ? "bg-blue-50 text-blue-700 font-semibold shadow-sm hover:bg-blue-200" 
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      )}
                      tooltip={item.title}
                    >
                      <Link href={item.href} className="flex items-center gap-3 w-full">
                        <item.icon className={cn(
                          "h-5 w-5 transition-colors",
                          isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"
                        )} />
                        <span className="flex-1">{item.title}</span>
                        {item.badge && (
                          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="my-4" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Cài đặt
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsNavItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={cn(
                        "group relative mb-1 h-11 rounded-lg transition-all duration-200",
                        isActive 
                          ? "bg-blue-50 text-blue-700 font-semibold shadow-sm hover:bg-blue-100" 
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      )}
                      tooltip={item.title}
                    >
                      <Link href={item.href} className="flex items-center gap-3 w-full">
                        <item.icon className={cn(
                          "h-5 w-5 transition-colors",
                          isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"
                        )} />
                        <span className="flex-1">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-3">
        <HeaderAvatar />
      </SidebarFooter>
    </Sidebar>
  )
}