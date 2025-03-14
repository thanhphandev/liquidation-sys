'use client'

import { cn } from '@/lib/utils';
import { CategoryType } from '@/models/category.model';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { Search, X, ShoppingBag, Menu, ChevronDown } from 'lucide-react';
import SearchBar from './search-bar';
import { getAllProducts } from '@/actions/products.action';
import type { ProductType } from '@/models/product.model';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [products, setProducts] = useState<ProductType[]>([]);
    const pathname = usePathname();

    const categories: CategoryType[] = [
        {
            _id: '1',
            name: 'Nội thất',
            slug: 'furniture',
            image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80',
            subcategories: [{
                _id: '1',
                name: 'Sofas',
                slug: 'sofas',
                categoryId: '1'
            },
            {
                _id: '2',
                name: 'Ghế',
                slug: 'chairs',
                categoryId: '1'
            },
            {
                _id: '3',
                name: 'Bàn',
                slug: 'tables',
                categoryId: '1'
            }
            ]
        },
        {
            _id: '2',
            name: 'Thiết bị điện',
            slug: 'electronics',
            image_url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80',
            subcategories: []
        },
        {
            _id: '3',
            name: 'Quần áo',
            slug: 'clothing',
            image_url: 'https://images.unsplash.com/photo-1513364776143-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80',
            subcategories: [
                {
                    _id: '4',
                    name: 'Áo phông',
                    slug: 'shirts',
                    categoryId: '3'
                },
                {
                    _id: '5',
                    name: 'Giày',
                    slug: 'pants',
                    categoryId: '3'
                },
                {
                    _id: '6',
                    name: 'Thắt lưng',
                    slug: 'dresses',
                    categoryId: '3'
                }
            ]
        }
    ];

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleSubcategory = (categoryId: string) => {
        if (activeCategory === categoryId) {
            setActiveCategory(null);
        } else {
            setActiveCategory(categoryId);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.category-dropdown') && !target.closest('.mobile-category')) {
                setActiveCategory(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getAllProducts()
            setProducts(data || [])
        }
        fetchProducts()
    }, [])


    const isActivePath = (categorySlug: string, subcategorySlug?: string) => {
        if (subcategorySlug) {
            return pathname === `/category/${categorySlug}/${subcategorySlug}`;
        }
        return pathname === `/category/${categorySlug}` || pathname.startsWith(`/category/${categorySlug}/`);
    };

    return (
        <header className={cn('sticky top-0 z-50 transition-all duration-300', isScrolled ? 'bg-white shadow-md' : 'bg-eggshell border-b border-gray-300')}>
            <div className='container mx-auto py-4 px-4'>
                <div className='flex items-center justify-between'>
                    <Link href='/' className='flex flex-col'>
                        <span className='text-2xl font-bold text-primary'>TLLX</span>
                        <span className='text-xs font-medium'>Hotline: 0974 059 437</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className='hidden md:flex items-center space-x-6'>
                        {categories.map(category => (
                            <div
                                key={category._id}
                                className='relative category-dropdown'
                                onMouseEnter={() => setActiveCategory(category._id)}
                                onMouseLeave={() => setActiveCategory(null)}
                                onClick={() => setActiveCategory(category._id)}
                            >
                                <div className='flex items-center space-x-1 cursor-pointer py-2'>
                                    <Link
                                        href={`/category/${category.slug}`}
                                        className={cn(
                                            'text-sm font-medium transition-colors',
                                            isActivePath(category.slug)
                                                ? 'text-primary font-semibold bg-eggshell-light rounded-md px-4 py-2'
                                                : 'text-gray-700 hover:text-primary'
                                        )}
                                    >
                                        {category.name}
                                    </Link>
                                    {category.subcategories && category.subcategories.length > 0 && (
                                        <ChevronDown
                                            size={16}
                                            className={cn(
                                                'transition-colors',
                                                isActivePath(category.slug) ? 'text-primary' : 'text-gray-500 group-hover:text-primary'
                                            )}
                                        />
                                    )}
                                </div>

                                {category.subcategories && category.subcategories.length > 0 && (
                                    <div
                                        className={cn(
                                            'absolute top-full left-0 mt-0 bg-amber-50 rounded-md shadow-lg overflow-hidden transition-all duration-200 transform origin-top-left z-50',
                                            activeCategory === category._id ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                                        )}
                                    >
                                        <div className='p-2 w-48'>
                                            {category.subcategories.map(subcat => (
                                                <Link
                                                    key={subcat._id}
                                                    href={`/category/${category.slug}/${subcat.slug}`}
                                                    className={cn(
                                                        'block px-3 py-2 text-sm rounded-md transition-colors',
                                                        isActivePath(category.slug, subcat.slug)
                                                            ? 'bg-gray-100 text-primary font-medium'
                                                            : 'text-gray-700 hover:bg-gray-100 hover:text-primary'
                                                    )}
                                                >
                                                    {subcat.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => {
                                setIsSearchOpen(!isSearchOpen);
                                setIsMenuOpen(false);
                            }}
                            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                            aria-label="Tìm kiếm"
                        >
                            <Search className="text-primary" size={20} />
                        </button>
                        <Link
                            href="/checkout"
                            className={cn(
                                "p-2 rounded-full text-primary hover:bg-gray-100 transition-colors relative flex flex-col items-center",
                                pathname === "/checkout" && "bg-gray-100"
                            )}
                            aria-label="Giỏ hàng"
                        >
                            <ShoppingBag className={"text-primary"} size={20} />
                            <span className='text-sm'>Giỏ hàng</span>
                            {/* {
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>

                            } */}
                        </Link>
                        <button
                            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
                            onClick={() => {
                                setIsMenuOpen(!isMenuOpen);
                                setIsSearchOpen(false);
                            }}
                            aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
                        >
                            {isMenuOpen ? (
                                <X className="text-primary" size={24} />
                            ) : (
                                <Menu className="text-primary" size={24} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Search Panel */}
                {isSearchOpen && (
                    <div className="py-3">
                        <SearchBar products={products} onClose={() => setIsSearchOpen(false)} />
                    </div>
                )}

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <nav className="md:hidden py-4 border-b border-gray-200 animate-slideDown">
                        <ul className="space-y-0">
                            {categories.map(category => (
                                <li key={category._id} className="border-b border-primary last:border-b-0 mobile-category">
                                    <div className="flex flex-col">
                                        <div className="flex items-center justify-between">
                                            <Link
                                                href={`/category/${category.slug}`}
                                                className={cn(
                                                    "block px-2 py-3 transition-colors",
                                                    isActivePath(category.slug)
                                                        ? "text-primary font-bold"
                                                        : "text-gray-700 hover:text-primary"
                                                )}
                                                onClick={() => category.subcategories?.length === 0 && setIsMenuOpen(false)}
                                            >
                                                {category.name}
                                            </Link>
                                            {category.subcategories && category.subcategories.length > 0 && (
                                                <button
                                                    onClick={() => toggleSubcategory(category._id)}
                                                    className={cn(
                                                        "p-2",
                                                        isActivePath(category.slug) ? "text-primary" : "text-gray-500"
                                                    )}
                                                    aria-label={`Toggle ${category.name} subcategories`}
                                                >
                                                    <ChevronDown
                                                        size={18}
                                                        className={cn(
                                                            'transition-transform duration-200',
                                                            activeCategory === category._id ? 'transform rotate-180' : ''
                                                        )}
                                                    />
                                                </button>
                                            )}
                                        </div>

                                        {/* Mobile Subcategories */}
                                        {category.subcategories && category.subcategories.length > 0 && activeCategory === category._id && (
                                            <div className={cn("rounded-md my-1 py-1 px-2 ml-4 animate-fadeIn", isScrolled ? "bg-white": "bg-eggshell")}>
                                                {category.subcategories.map(subcat => (
                                                    <Link
                                                        key={subcat._id}
                                                        href={`/category/${category.slug}/${subcat.slug}`}
                                                        className={cn(
                                                            "block px-3 py-2 text-sm transition-colors",
                                                            isActivePath(category.slug, subcat.slug)
                                                                ? "text-primary font-bold"
                                                                : "text-gray-600 hover:text-black"
                                                        )}
                                                        onClick={() => setIsMenuOpen(false)}
                                                    >
                                                        {subcat.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    );
};

export default Header;