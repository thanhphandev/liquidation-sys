'use client'

import { useState, useRef, useEffect } from 'react'
import { 
  Bell, 
  Menu, 
  Search, 
  X,
} from 'lucide-react'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger,
  DropdownMenuLabel
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import HeaderAvatar from '@/components/dashboard/HeaderAvatar'

interface HeaderProps {
  toggleMobileSidebar?: () => void;
}

export function CollaboratorHeader({ toggleMobileSidebar }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchActive, setIsSearchActive] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  

  const toggleSearch = () => {
    setIsSearchActive(prev => !prev)
  }

  // Handle click outside search box to close on mobile
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchActive(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])


  return (
    <header className="w-full border-b flex items-center bg-white p-4 shadow-sm sticky top-0 z-30">
      <div className="md:hidden mr-2">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleMobileSidebar}
          className="rounded-full hover:bg-gray-100"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      
      {/* Logo on mobile */}
      <div className="md:hidden mr-auto font-semibold text-lg text-blue-600">
        Cộng tác viên
      </div>
      
      {/* Search bar - hidden on mobile until toggled */}
      <div 
        ref={searchRef}
        className={`${
          isSearchActive ? 'flex absolute left-0 right-0 top-0 p-3 bg-white z-50 h-full' : 'hidden'
        } md:relative md:flex md:max-w-md md:w-full md:ml-4`}
      >
        {isSearchActive && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleSearch}
            className="rounded-full mr-2 md:hidden"
          >
            <X className="h-5 w-5" />
          </Button>
        )}
        
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-50 border-gray-200 w-full focus-visible:ring-blue-500"
          />
        </div>
      </div>

      {/* Right-side controls */}
      <div className="flex items-center gap-1 md:gap-2 ml-auto">
        {/* Search toggle for mobile */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleSearch}
          className="rounded-full md:hidden"
        >
          <Search className="h-5 w-5" />
        </Button>
        
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full relative hover:bg-gray-100">
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white">
                3
              </Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Thông báo</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-[300px] overflow-y-auto">
              {[1, 2, 3].map((item) => (
                <DropdownMenuItem key={item} className="py-3 px-4 cursor-pointer">
                  <div className="flex flex-col gap-1">
                    <p className="font-medium text-sm">Thông báo mới #{item}</p>
                    <p className="text-xs text-gray-500">1 giờ trước</p>
                  </div>
                </DropdownMenuItem>
              ))}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-blue-600">
              Xem tất cả
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <HeaderAvatar />
      </div>
    </header>
  )
}
