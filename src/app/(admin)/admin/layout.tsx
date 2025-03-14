'use client'

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import SideBar from '@/components/layout/admin/side-bar';
import Header from '@/components/layout/admin/header';

interface AdminLayoutProps {
    children: React.ReactNode;
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
    const [isExpandMenu, setExpandMenu] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <Header toggleSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
            <SideBar
                isExpandMenu={isExpandMenu}
                setExpandMenu={setExpandMenu}
                isMobileMenuOpen={isMobileMenuOpen}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
            />

            <main className={`transition-all duration-300 
          ${isExpandMenu ? 'lg:ml-55' : 'lg:ml-20'}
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
