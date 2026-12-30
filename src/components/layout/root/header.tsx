'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { CategoryType } from '@/models/category.model'
import { useCartStore } from '@/stores/cart-store'
import formatPhoneNumber from '@/helpers/formatPhoneNumber'
import { Search, ShoppingBag, Menu, PhoneCall } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import HeaderAvatar from '@/components/dashboard/HeaderAvatar'
import SearchDialog from './search-bar'
import { useSettingsStore } from '@/stores/settings-store'

type Props = {
  categories: CategoryType[]
}

const Header = ({ categories }: Props) => {
  const pathname = usePathname()
  const { cartProducts } = useCartStore()
  const { settings } = useSettingsStore()
  const [openSearch, setOpenSearch] = useState(false)
  const [openSheet, setOpenSheet] = useState(false)

  const cartCount = cartProducts.reduce((a, b) => a + b.quantity, 0)

  const isActive = (slug?: string) =>
    !!slug &&
    (pathname === `/category/${slug}` || pathname.startsWith(`/category/${slug}/`))

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenSearch(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpenSearch((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleMobileSearchClick = () => {
    setOpenSheet(false)
    setOpenSearch(true)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 py-2.5 px-4 sm:px-6 lg:px-8">
        {/* LEFT: Mobile Menu + Desktop Logo */}
        <div className="flex items-center gap-3">
          <Sheet open={openSheet} onOpenChange={setOpenSheet}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-slate-700 hover:bg-slate-100 rounded-xl"
                aria-label="Mở menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-[300px] flex-col p-4">
              <SheetHeader className="border-b border-slate-100 pb-4">
                <SheetTitle className="sr-only">Menu danh mục</SheetTitle>
                <Link
                  href="/"
                  className="flex flex-col items-center space-y-1.5"
                  onClick={() => setOpenSheet(false)}
                >
                  <Image
                    src="/logo.png"
                    alt="Thanh Lý Long Xuyên"
                    width={140}
                    height={56}
                    className="w-[140px] h-auto object-contain"
                  />
                  {settings?.contactPhone && (
                    <span className="text-xs font-medium text-slate-500">
                      Hotline: {formatPhoneNumber(settings.contactPhone)}
                    </span>
                  )}
                </Link>
              </SheetHeader>

              {/* Sheet Search */}
              <Button
                onClick={handleMobileSearchClick}
                variant="outline"
                className="mt-4 flex items-center justify-start gap-2.5 w-full rounded-xl bg-slate-50 border-slate-200 px-3.5 py-2 text-sm text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <Search className="size-4 text-slate-400" />
                <span>Tìm kiếm sản phẩm...</span>
              </Button>

              {/* Sheet Navigation (Categories) */}
              <nav className="mt-4 flex-1 flex-col space-y-1 overflow-y-auto pr-1">
                <p className="px-3 pb-1.5 text-xs font-semibold text-slate-400">
                  Danh mục sản phẩm
                </p>
                {categories.map((cat) => (
                  <SheetClose asChild key={cat._id}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className={cn(
                        'block whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive(cat.slug)
                          ? 'bg-primary text-white font-semibold shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      )}
                    >
                      {cat.name}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              {/* Sheet Footer: Avatar */}
              <div className="mt-auto border-t border-slate-100 pt-4">
                <HeaderAvatar />
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop Logo */}
          <Link href="/" className="hidden md:flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="Thanh Lý Long Xuyên"
              width={150}
              height={60}
              className="w-[136px] lg:w-[150px] h-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* CENTER: Mobile Logo + Desktop Search */}
        <Link href="/" className="flex items-center justify-center md:hidden">
          <Image
            src="/logo.png"
            alt="Thanh Lý Long Xuyên"
            width={118}
            height={48}
            className="w-[114px] h-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Search Trigger */}
        <button
          type="button"
          onClick={() => setOpenSearch(true)}
          className="hidden md:flex items-center justify-between gap-2 w-full max-w-md lg:max-w-lg rounded-full border border-slate-200 bg-slate-50/90 hover:bg-white hover:border-slate-300 px-4 py-2.5 text-sm text-slate-500 hover:text-slate-800 transition-colors shadow-2xs cursor-pointer"
        >
          <span className="flex items-center gap-2.5 truncate">
            <Search className="size-4 text-slate-400 shrink-0" />
            <span className="truncate">Tìm kiếm nội thất, điện máy, đồ gia dụng...</span>
          </span>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-400">
            Ctrl K
          </kbd>
        </button>

        {/* RIGHT: Hotline (lg) + Mobile Search + Cart + Avatar */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {settings?.contactPhone && (
            <Link
              href={`tel:${settings.contactPhone}`}
              className="hidden lg:flex items-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200/80 px-3.5 py-1.5 text-slate-700 transition-colors"
            >
              <PhoneCall className="size-4 text-rose-600 shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="text-[11px] font-medium text-slate-500">
                  Hotline
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {formatPhoneNumber(settings.contactPhone)}
                </span>
              </div>
            </Link>
          )}

          {/* Mobile Quick Search Button */}
          <Button
            onClick={() => setOpenSearch(true)}
            variant="ghost"
            size="icon"
            className="md:hidden text-slate-700 hover:bg-slate-100 rounded-xl"
            aria-label="Tìm kiếm"
          >
            <Search className="size-5" />
          </Button>

          {/* Checkout / Order Bag */}
          <Link href="/checkout" className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-700 hover:bg-slate-100 rounded-xl"
              aria-label="Đơn hàng của bạn"
            >
              <ShoppingBag className="size-5" />
              <span className="sr-only">Đơn hàng</span>
            </Button>
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex min-w-[18px] h-[18px] px-1 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-xs ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Desktop Avatar */}
          <div className="hidden md:block">
            <HeaderAvatar />
          </div>
        </div>
      </div>

      {/* CATEGORY BAR (Desktop only) */}
      {categories.length > 0 && (
        <div className="hidden w-full bg-primary text-white md:block border-t border-white/10">
          <nav
            aria-label="Danh mục chính"
            className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8 py-2 no-scrollbar"
          >
            {categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/category/${cat.slug}`}
                className={cn(
                  'whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200',
                  isActive(cat.slug)
                    ? 'bg-white text-primary font-semibold shadow-xs'
                    : 'text-slate-200 hover:bg-white/12 hover:text-white'
                )}
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Search Dialog */}
      <SearchDialog
        open={openSearch}
        setOpen={setOpenSearch}
        categories={categories}
      />
    </header>
  )
}

export default Header
