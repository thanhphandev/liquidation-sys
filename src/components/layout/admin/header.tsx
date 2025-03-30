'use client';

import React, { useState } from 'react';
import { Menu, User, LogOut, Bell, Settings, Home } from 'lucide-react';
import { logOutAction } from '@/actions/auth.action';
import toast from 'react-hot-toast';
import { UserAuth } from '@/types';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  toggleSidebar: () => void;
  user: UserAuth
}

const Header = ({ toggleSidebar, user }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogoutLoading, setIsLogoutLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    setIsLogoutLoading(true);
  
    try {
      toast.loading('Đang đăng xuất...');
  
      const result = await logOutAction();
  
      toast.dismiss();
  
      if (result.success) {
        toast.success('Đăng xuất thành công!');
        router.push('/login');
      } else {
        toast.error(result.message || 'Có lỗi xảy ra, vui lòng thử lại!');
      }
    } catch (error) {
      console.log(error)
      toast.dismiss();
      toast.error('Lỗi hệ thống, vui lòng thử lại!');
    } finally {
      setIsLogoutLoading(false);
    }
  };
  

  return (
    <header className="top-0 w-full bg-white shadow-md z-40 px-6 py-3 flex items-center justify-between lg:pl-64 transition-all">
      <button
        className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
        onClick={toggleSidebar}
      >
        <Menu size={24} />
      </button>

      {/* Logo */}
      <div className="hidden lg:flex items-center">
        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 flex items-center justify-center text-white font-bold">
          AD
        </div>
        <span className="ml-2 text-xl font-semibold text-gray-800">Trang Quản Trị</span>
      </div>

      {/* Right Icons */}
      <div className="flex items-center space-x-4">
        {/* Search button */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2">
          <input
            type="text"
            placeholder="Tìm kiếm..."
            className="bg-transparent border-none outline-none text-sm w-40"
          />
          <button className="text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Notifications */}
        <button className="p-2 rounded-full text-gray-700 hover:bg-gray-100 relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            3
          </span>
        </button>

        <button onClick={() => router.push('/')} className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 relative">
          <Home size={20} />
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            className="flex items-center cursor-pointer space-x-2 p-1 rounded-full text-gray-700 hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center text-white">
              <User size={16} />
            </div>
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg overflow-hidden border border-gray-100 z-10">
              <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-teal-50">
                <p className="text-sm font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <button className="cursor-pointer w-full px-4 py-2 text-left hover:bg-gray-50 text-sm flex items-center">
                <User size={16} className="mr-2 text-emerald-600" /> Hồ sơ
              </button>
              <button className="cursor-pointer w-full px-4 py-2 text-left hover:bg-gray-50 text-sm flex items-center" onClick={() => { }}>
                <Settings size={16} className="mr-2 text-emerald-600" /> Cài đặt
              </button>
              <button disabled={isLogoutLoading} className="cursor-pointer w-full px-4 py-2 text-left text-red-600 hover:bg-gray-50 text-sm flex items-center border-t border-gray-100" onClick={() => handleLogout()}>
                <LogOut size={16} className="mr-2" /> Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
