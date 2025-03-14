'use client'

import React, { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import {
    LayoutDashboard,
    ShoppingBag,
    ListOrdered,
    Users,
    BarChart3,
    Settings,
    ChevronDown,
    ChevronRight,
    X,
    LogOut,
    Layers,
    type LucideIcon,
    PlusSquare,
    ChevronLeft
} from 'lucide-react';
import { usePathname } from 'next/navigation';

type MenuItemType = {
    id: string;
    title: string;
    icon: LucideIcon;
    link: string;
    subMenu?: MenuItemType[];
}

const menuItems: MenuItemType[] = [
    {
        id: 'dashboard',
        title: 'Tổng quan',
        icon: LayoutDashboard,
        link: '/admin/dashboard',
    },
    {
        id: 'categories',
        title: 'Danh mục',
        icon: Layers,
        link: '/admin/categories'
    },
    {
        id: 'products',
        title: 'Sản phẩm',
        icon: ShoppingBag,
        link: '/admin/products',
        subMenu: [
            {
                id: 'product-add',
                title: 'Thêm mới',
                link: '/admin/products/new',
                icon: PlusSquare,
            },
            {
                id: 'products-list',
                title: 'Danh sách',
                link: '/admin/products/list',
                icon: ListOrdered,
            }
        ]
    },
    {
        id: 'transactions',
        title: 'Giao dịch',
        icon: ListOrdered,
        link: '/admin/transactions',
    },
    {
        id: 'users',
        title: 'Người dùng',
        icon: Users,
        link: '/admin/users',
    },
    {
        id: 'collaborators',
        title: 'Cộng tác viên',
        icon: Users,
        link: '/admin/collaborators',
    },
    {
        id: 'analytics',
        title: 'Phân tích',
        icon: BarChart3,
        link: '/admin/analytics',
    },
    {
        id: 'settings',
        title: 'Cài đặt',
        icon: Settings,
        link: '/admin/settings',
    },
]

interface SideBarProps {
    isExpandMenu: boolean;
    setExpandMenu: (value: boolean) => void;
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (value: boolean) => void;
}

const SideBar = ({ isExpandMenu, setExpandMenu, isMobileMenuOpen, setIsMobileMenuOpen }: SideBarProps) => {
    const [expandedSubMenu, setExpandedSubMenu] = useState<string | null>(null);
    const pathname = usePathname();
    const sidebarRef = useRef<HTMLDivElement>(null);

    const toggleSubMenu = (id: string) => {
        setExpandedSubMenu(expandedSubMenu === id ? null : id);
    }

    const getActiveMenu = () => {
        for (const item of menuItems) {
            if (item.link && pathname.startsWith(item.link)) return item.id;
            if (item.subMenu) {
                const activeSub = item.subMenu?.find((sub) => pathname.startsWith(sub.link));
                if (activeSub) return item.id;
            }
        }
        return null;
    };

    const isActiveMenu = (link: string) => pathname.startsWith(link);

    // Close the sidebar when clicking outside on mobile
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node) && window.innerWidth < 1024) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const activeMenu = getActiveMenu();
        if (activeMenu) setExpandedSubMenu(activeMenu);

        // Close mobile menu when path changes
        setIsMobileMenuOpen(false);

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [pathname]);

    return (
        <>
            <div
                ref={sidebarRef}
                className={`fixed left-0 top-0 h-screen bg-gradient-to-br from-[#6a11cb] to-[#2575fc]
 z-50 transition-all duration-300 shadow-xl
                    ${isExpandMenu ? 'w-55' : 'w-20'} 
                    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} 
                    pt-5 flex flex-col`}
            >
                {/* Logo and Toggle */}
                <div className="px-4 flex items-center justify-between mb-6">
                    <Link href="/admin/dashboard" className="flex items-center">
                        {isExpandMenu ? (
                            <span className="text-xl font-bold text-white">Quản trị</span>
                        ) : (
                            <span className="text-xl font-bold text-white">AD</span>
                        )}
                    </Link>
                    <button
                        onClick={() => setExpandMenu(!isExpandMenu)}
                        className="hidden lg:block text-gray-300 cursor-pointer hover:text-white"
                        aria-label="Toggle sidebar width"
                    >
                        {isExpandMenu ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="lg:hidden text-gray-300 hover:text-white"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Menu items with scrollable container */}
                <div className="px-3 no-scrollbar overflow-y-auto flex-1">
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.id}>
                                {item.subMenu ? (
                                    <div className="mb-2">
                                        <button
                                            onClick={() => toggleSubMenu(item.id)}
                                            className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200
                                                ${isActiveMenu(item.link) 
                                                    ? 'bg-white/10 text-white' 
                                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
                                        >
                                            <item.icon className={`${isExpandMenu ? 'mr-3' : 'mx-auto'}`} size={20} />
                                            {(isExpandMenu) && (
                                                <>
                                                    <span className="flex-1 font-bold text-left">{item.title}</span>
                                                    {expandedSubMenu === item.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                                </>
                                            )}
                                        </button>
                                        {expandedSubMenu === item.id && isExpandMenu && (
                                            <ul className="pl-10 mt-1 space-y-1">
                                                {item.subMenu.map((subItem) => (
                                                    <li key={subItem.id}>
                                                        <Link
                                                            href={subItem.link}
                                                            className={`flex justify-center items-center p-2 rounded-lg transition-colors duration-200
                                                                ${isActiveMenu(subItem.link) 
                                                                    ? 'bg-white/10 text-white' 
                                                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
                                                        >
                                                            <subItem.icon className={`${isExpandMenu ? 'mr-3' : 'mx-auto'}`} size={20} />
                                                            {subItem.title}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ) : (
                                    <Link
                                        href={item.link}
                                        className={`flex items-center p-3 rounded-lg font-bold transition-colors duration-200
                                            ${isActiveMenu(item.link) 
                                                ? 'bg-white/10 text-white' 
                                                : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
                                    >
                                        <item.icon className={`${isExpandMenu ? 'mr-3' : 'mx-auto'}`} size={20} />
                                        {isExpandMenu && <span>{item.title}</span>}
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Logout button at the bottom */}
                <div className="px-3 py-4 mt-auto border-t border-emerald-600/30">
                    <button
                        className={`w-full flex items-center p-3 bg-red-500/10 text-red-300 hover:bg-red-500/20 hover:text-red-200 rounded-lg transition-colors duration-200
                        ${isExpandMenu ? 'justify-start' : 'justify-center'}`}
                    >
                        <LogOut className={`${isExpandMenu ? 'mr-3' : ''}`} size={20} />
                        {isExpandMenu && <span>Đăng xuất</span>}
                    </button>
                </div>
            </div>
        </>
    )
}

export default SideBar
