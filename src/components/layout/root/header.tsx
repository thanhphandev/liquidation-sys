'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { CategoryType } from '@/models/category.model'
import { useCartStore } from '@/stores/cart-store'
import formatPhoneNumber from '@/helpers/formatPhoneNumber'
// Import thêm Menu icon và Sheet components
import { Search, ShoppingBag, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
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
  const [openSheet, setOpenSheet] = useState(false) // State cho Sheet

  const cartCount = cartProducts.reduce((a, b) => a + b.quantity, 0)

  const isActive = (slug?: string) =>
    !!slug &&
    (pathname === `/category/${slug}` || pathname.startsWith(`/category/${slug}/`))

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => e.key === 'Escape' && setOpenSearch(false)
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [])

  const handleMobileSearchClick = () => {
    setOpenSheet(false) 
    setOpenSearch(true)
  }

  return (
    <header className="top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <div className="flex items-center">
          <Sheet open={openSheet} onOpenChange={setOpenSheet}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Mở menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex w-[300px] flex-col p-4">
              <div className="border-b pb-4">
                <Link
                  href="/"
                  className="flex flex-col items-center space-y-1"
                  onClick={() => setOpenSheet(false)}
                >
                  <Image
                    src="/logo.png"
                    alt="Logo"
                    width={140}
                    height={140}
                    className="w-[140px] object-contain"
                  />
                </Link>
              </div>

              {/* Sheet Search */}
              <Button
                onClick={handleMobileSearchClick}
                variant="outline"
                className="mt-4 flex items-center justify-start gap-2 w-full rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search className="size-4" />
                <span>Tìm sản phẩm...</span>
              </Button>

              {/* Sheet Navigation (Categories) */}
              <nav className="mt-4 flex-1 flex-col space-y-1 overflow-y-auto">
                {categories.map((cat) => (
                  <SheetClose asChild key={cat._id}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className={cn(
                        'block whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors',
                        isActive(cat.slug)
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                      )}
                    >
                      {cat.name}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              {/* Sheet Footer: Avatar */}
              <div className="mt-auto border-t pt-4">
                <HeaderAvatar />
              </div>
            </SheetContent>
          </Sheet>

          {/* Desktop Logo */}
          <Link href="/" className="hidden md:flex flex-col items-center space-y-1">
            <Image
              src="/logo.png"
              alt="Logo"
              width={160}
              height={160}
              className="w-[140px] object-contain md:w-[160px]"
            />
            {settings?.contactPhone && (
              <span className="text-xs text-muted-foreground">
                Hotline: {formatPhoneNumber(settings.contactPhone)}
              </span>
            )}
          </Link>
        </div>

        {/* ====== CENTER: Mobile Logo + Desktop Search ====== */}
        {/* Mobile Logo */}
        <Link href="/" className="flex flex-col items-center space-y-1 md:hidden">
          <Image
            src="/logo.png"
            alt="Logo"
            width={120}
            height={120}
            className="w-[120px] object-contain"
          />
        </Link>

        {/* Desktop Search Trigger */}
        <Button
          onClick={() => setOpenSearch(true)}
          variant="outline"
          className="hidden md:flex items-center justify-start gap-2 w-1/3 rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <Search className="size-4" />
          <span>Tìm sản phẩm...</span>
        </Button>

        {/* ====== RIGHT: Cart (all screens) + Avatar (desktop) ====== */}
        <div className="flex items-center gap-2 md:gap-5">
          <Link href="/checkout" className="relative">
            <Button variant="ghost" size="icon" aria-label="Giỏ hàng">
              <ShoppingBag className="size-5 text-foreground" />
              <span className="sr-only">Giỏ hàng</span>
            </Button>
            {cartCount > 0 && (
              <span className="absolute top-1 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-white">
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
      <div className="hidden w-full bg-primary text-primary-foreground md:block">
        <div className="container mx-auto flex items-center overflow-x-auto px-4 py-2 scrollbar-hide">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              href={`/category/${cat.slug}`}
              className={cn(
                'whitespace-nowrap px-3 py-1 text-sm font-medium transition-colors',
                isActive(cat.slug)
                  ? 'underline underline-offset-4 text-accent font-semibold'
                  : 'text-primary-foreground/80 hover:text-primary-foreground'
              )}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Search Dialog */}
      <SearchDialog open={openSearch} setOpen={setOpenSearch} />
    </header>
  )
}

export default Header