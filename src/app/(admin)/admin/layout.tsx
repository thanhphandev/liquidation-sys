'use client'

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import SideBar from '@/components/layout/admin/side-bar';

interface AdminLayoutProps {
    children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
    const [isExpandMenu, setExpandMenu] = useState(true);
    return (
        <>
            <SideBar isExpandMenu={isExpandMenu} setExpandMenu={setExpandMenu} />
            <main className={`transition-all duration-300 
          ${isExpandMenu ? 'lg:ml-50' : 'lg:ml-20'}
          min-h-[calc(100vh-4rem)]`}
            >
                <div className="p-4 md:p-6 mx-auto max-w-7xl">
                    {children}
                </div>
            </main>
        </>
    );
};

export default AdminLayout;