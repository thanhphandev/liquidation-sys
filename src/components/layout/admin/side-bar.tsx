'use client'

import React, { useEffect, useState } from 'react'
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
    Menu,
    X,
    LogOut,
    Layers,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

interface SideBarProps {
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
}

type MenuItemType = {
    id: string;
    title: string;
    icon: React.ComponentType;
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
    },
    {
        id: 'products',
        title: 'Products',
        icon: ShoppingBag,
        link: '/admin/products',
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
    }
]

const SideBar = ({ isOpen, setOpen }: SideBarProps) => {
    const [expendedSubMenu, setExpendedSubMenu] = useState<string | null>(null);
    const pathname = usePathname();

    const toggleSubMenu = (id: string) => {
        setExpendedSubMenu(expendedSubMenu === id ? null : id);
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

    useEffect(() => {
        const activeMenu = getActiveMenu();
        if (activeMenu) setExpendedSubMenu(activeMenu);
    }, [pathname]);

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    className='fixed inset-0 bg-black/50 z-40 lg:hidden' 
                    onClick={() => setOpen(false)} 
                />
            )}

            {/* Sidebar */}
            <div 
                className={`
                    fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:translate-x-0 lg:static lg:block lg:w-64
                `}
            >
                {/* Sidebar Header */}
                <div className='flex items-center justify-between p-4 border-b border-gray-200'>
                    <h2 className='text-xl font-bold text-gray-800'>Admin Panel</h2>
                    <button 
                        className='lg:hidden' 
                        onClick={() => setOpen(false)}
                    >
                        <X className='text-gray-600' size={24} />
                    </button>
                </div>

                {/* Navigation Menu */}
                <nav className='p-4 overflow-y-auto h-[calc(100vh-120px)]'>
                    {menuItems.map((item) => (
                        <div key={item.id} className='mb-2'>
                            <Link 
                                href={item.link} 
                                className={`
                                    flex items-center p-3 rounded-lg transition-colors duration-200 group
                                    ${isActiveMenu(item.link) 
                                        ? 'bg-blue-50 text-blue-600' 
                                        : 'hover:bg-gray-100 text-gray-700'
                                    }
                                `}
                            >
                                <item.icon 
                                    className={`
                                        mr-3 
                                        ${isActiveMenu(item.link) 
                                            ? 'text-blue-600' 
                                            : 'text-gray-500 group-hover:text-blue-600'
                                        }
                                    `} 
                                    size={20} 
                                />
                                <span className='flex-grow font-medium'>
                                    {item.title}
                                </span>
                                {item.subMenu && (
                                    <button 
                                        onClick={(e) => {
                                            e.preventDefault();
                                            toggleSubMenu(item.id);
                                        }}
                                        className='ml-auto'
                                    >
                                        {expendedSubMenu === item.id ? (
                                            <ChevronDown className='text-gray-500' size={20} />
                                        ) : (
                                            <ChevronRight className='text-gray-500' size={20} />
                                        )}
                                    </button>
                                )}
                            </Link>
                            
                            {/* Submenu */}
                            {item.subMenu && expendedSubMenu === item.id && (
                                <div className='pl-6 mt-2 border-l-2 border-gray-200'>
                                    {item.subMenu.map((subItem) => (
                                        <Link 
                                            key={subItem.id} 
                                            href={subItem.link} 
                                            className={`
                                                block p-2 text-sm rounded-lg transition-colors duration-200
                                                ${pathname.startsWith(subItem.link)
                                                    ? 'bg-blue-50 text-blue-600'
                                                    : 'text-gray-600 hover:bg-gray-100 hover:text-blue-600'
                                                }
                                            `}
                                        >
                                            {subItem.title}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Logout Button */}
                <div className='absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200'>
                    <button
                        className='w-full flex items-center justify-center p-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors duration-200'
                    >
                        <LogOut className='mr-2' size={20} />
                        Logout
                    </button>
                </div>
            </div>
        </>
    )
}

export default SideBar