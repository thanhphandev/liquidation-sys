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
    Menu as MenuIcon,
    X,
    LogOut,
    Layers,
    type LucideIcon,
    PlusSquare,
    NotepadText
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
        title: 'Categories',
        icon: Layers,
        link: '/admin/categories',
        subMenu: [
            {
                id: 'categories-list',
                title: 'Danh sách',
                link: '/admin/categories/list',
                icon: ListOrdered,
            },
            {
                id: 'categories-add',
                title: 'Thêm mới',
                link: '/admin/categories/new',
                icon: PlusSquare,
            }
        ]
    },
    {
        id: 'products',
        title: 'Products',
        icon: ShoppingBag,
        link: '/admin/products',
        subMenu: [
            {
                id: 'products-list',
                title: 'Danh sách',
                link: '/admin/products/list',
                icon: ListOrdered,
            },
            {
                id: 'product-add',
                title: 'Thêm mới',
                link: '/admin/products/new',
                icon: PlusSquare,
            }
        ]
    },
    {
        id: 'transactions',
        title: 'Transactions',
        icon: ListOrdered,
        link: '/admin/transactions',
    },
    {
        id: 'users',
        title: 'Users',
        icon: Users,
        link: '/admin/users',
    },
    {
        id: 'analytics',
        title: 'Analytics',
        icon: BarChart3,
        link: '/admin/analytics',
    },
    {
        id: 'settings',
        title: 'Settings',
        icon: Settings,
        link: '/admin/settings',
    },
]

interface SideBarProps {
    isExpandMenu: boolean;
    setExpandMenu: (value: boolean) => void;
}

const SideBar = ({ isExpandMenu, setExpandMenu }: SideBarProps) => {
    const [expandedSubMenu, setExpandedSubMenu] = useState<string | null>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

    // Toggle mobile menu
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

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
                className={`fixed left-0 top-0 h-screen bg-white z-50 transition-all duration-300 shadow-xl
                    ${isExpandMenu ? 'w-50' : 'w-20'} 
                    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} 
                    pt-5`}
            >
                {/* Logo and Toggle */}
                <div className="px-4 flex items-center justify-between mb-6">
                    <Link href="/admin/dashboard" className="flex items-center">
                        {isExpandMenu ? (
                            <span className="text-xl font-bold">Admin Panel</span>
                        ) : (
                            <span className="text-xl font-bold">AP</span>
                        )}
                    </Link>
                    <button
                        onClick={() => setExpandMenu(!isExpandMenu)}
                        className="hidden lg:block text-gray-500 hover:text-gray-700"
                        aria-label="Toggle sidebar width"
                    >
                        {isExpandMenu ? <ChevronRight size={20} /> : <MenuIcon size={20} />}
                    </button>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="lg:hidden text-gray-500 hover:text-gray-700"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Menu items with scrollable container */}
                <div className="px-3 no-scrollbar overflow-y-auto">
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.id}>
                                {item.subMenu ? (
                                    <div className="mb-2">
                                        <button
                                            onClick={() => toggleSubMenu(item.id)}
                                            className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200
                                                ${isActiveMenu(item.link) ? 'bg-blue-100 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
                                        >
                                            <item.icon className={`${isExpandMenu ? 'mr-3' : 'mx-auto'}`} size={20} />
                                            {(isExpandMenu) && (
                                                <>
                                                    <span className="flex-1 text-left">{item.title}</span>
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
                                                                ${isActiveMenu(subItem.link) ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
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
                                        className={`flex items-center p-3 rounded-lg transition-colors duration-200
                                            ${isActiveMenu(item.link) ? 'bg-blue-100 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
                                    >
                                        <item.icon className={`${isExpandMenu ? 'mr-3' : 'mx-auto'}`} size={20} />
                                        {isExpandMenu && <span>{item.title}</span>}
                                    </Link>
                                )}
                            </li>
                        ))}
                        <button
                            className={`w-full flex items-center p-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-200
                            ${isExpandMenu ? 'justify-start' : 'justify-center'}`}
                        >
                            <LogOut className={`${isExpandMenu ? 'mr-3' : ''}`} size={20} />
                            {isExpandMenu && <span>Logout</span>}
                        </button>
                    </ul>
                </div>


            </div>
        </>
    )
}

export default SideBar