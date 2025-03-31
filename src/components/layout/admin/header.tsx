'use client';

import React from 'react';
import { Menu, Bell } from 'lucide-react';
import HeaderAvatar from '@/components/dashboard/HeaderAvatar';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header = ({ toggleSidebar }: HeaderProps) => {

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
        <HeaderAvatar />
      </div>
    </header>
  );
};

export default Header;
