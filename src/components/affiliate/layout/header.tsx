'use client'

import { useState } from 'react'
import { 
  Search, 
  X,
  Package,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SidebarTrigger } from '@/components/ui/sidebar'
import HeaderAvatar from '@/components/dashboard/HeaderAvatar'


export function CollaboratorHeader() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex h-16 items-center gap-4 px-4 md:px-6">
        <SidebarTrigger className="h-9 w-9" />

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 text-white">
            <Package className="h-4 w-4" />
          </div>
          <span className="font-bold text-blue-600">CTV</span>
        </div>

        <div className="hidden flex-1 md:block md:max-w-md lg:max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="Tìm kiếm đơn hàng, khách hàng..." 
              className="h-10 w-full pl-9 pr-4 bg-gray-50 border-gray-200 focus-visible:ring-blue-500 focus-visible:border-blue-500 rounded-lg"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="ml-auto flex items-center gap-2">
          {/* Search Button - Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 md:hidden rounded-full hover:bg-gray-100"
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <Search className="h-5 w-5 text-gray-600" />
          </Button>

          {/* User Menu */}
          <HeaderAvatar />
        </div>
      </div>

      {/* Mobile Search Bar */}
      {searchOpen && (
        <div className="border-t px-4 py-3 md:hidden bg-white">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="Tìm kiếm đơn hàng, khách hàng..." 
              className="h-10 w-full pl-9 pr-10 bg-gray-50 border-gray-200"
              autoFocus
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
              onClick={() => setSearchOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
