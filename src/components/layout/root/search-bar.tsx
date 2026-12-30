'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  Search,
  X,
  ArrowRight,
  Clock,
  Loader2,
  Package,
  PackageSearch,
  AlertCircle,
  RotateCcw,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { debounce } from 'lodash'

import type { IProductDetails } from '@/types'
import type { CategoryType } from '@/models/category.model'
import { searchProducts } from '@/actions/products.action'
import { cn, formatMoney } from '@/lib/utils'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'

const RECENT_SEARCHES_KEY = 'tllx_recent_searches'
const MAX_RECENT_SEARCHES = 5
const PREVIEW_LIMIT = 6

type SearchDialogProps = {
  open: boolean
  setOpen: (open: boolean) => void
  categories?: CategoryType[]
}

function stripDiacritics(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const tokens = stripDiacritics(query)
    .split(/\s+/)
    .filter((t) => t.length >= 2)

  if (tokens.length === 0) return <>{text}</>

  const normalizedChars: string[] = []
  const origIndices: number[] = []

  for (let i = 0; i < text.length; i++) {
    const clean = stripDiacritics(text[i])
    for (let j = 0; j < clean.length; j++) {
      normalizedChars.push(clean[j])
      origIndices.push(i)
    }
  }

  const normalizedText = normalizedChars.join('')
  const matched = new Array<boolean>(text.length).fill(false)

  for (const token of tokens) {
    let startIndex = 0
    while (startIndex < normalizedText.length) {
      const idx = normalizedText.indexOf(token, startIndex)
      if (idx === -1) break
      const origStart = origIndices[idx]
      const origEnd = origIndices[idx + token.length - 1]
      for (let k = origStart; k <= origEnd; k++) {
        matched[k] = true
      }
      startIndex = idx + token.length
    }
  }

  const parts: React.ReactNode[] = []
  let i = 0
  while (i < text.length) {
    const isHit = matched[i]
    let j = i
    while (j < text.length && matched[j] === isHit) j++
    const segment = text.slice(i, j)
    parts.push(
      isHit ? (
        <mark
          key={i}
          className="bg-amber-100/90 text-slate-950 rounded-[3px] px-0.5 font-semibold"
        >
          {segment}
        </mark>
      ) : (
        <React.Fragment key={i}>{segment}</React.Fragment>
      )
    )
    i = j
  }

  return <>{parts}</>
}

export default function SearchDialog({
  open,
  setOpen,
  categories = [],
}: SearchDialogProps) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<IProductDetails[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [searchError, setSearchError] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  const inputRef = useRef<HTMLInputElement>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const requestIdRef = useRef(0)
  const router = useRouter()

  const trimmedQuery = query.trim()

  useEffect(() => {
    if (!open) return
    try {
      const saved = window.localStorage.getItem(RECENT_SEARCHES_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.filter((item): item is string => typeof item === 'string'))
        }
      }
    } catch {
      // Ignore storage access errors
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus()
    }, 30)
    return () => window.clearTimeout(timer)
  }, [open])

  const saveRecentSearch = useCallback((term: string) => {
    const clean = term.trim()
    if (clean.length < 2) return
    setRecentSearches((prev) => {
      const next = [
        clean,
        ...prev.filter((item) => item.toLowerCase() !== clean.toLowerCase()),
      ].slice(0, MAX_RECENT_SEARCHES)
      try {
        window.localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage write errors
      }
      return next
    })
  }, [])

  const clearRecentSearches = () => {
    setRecentSearches([])
    try {
      window.localStorage.removeItem(RECENT_SEARCHES_KEY)
    } catch {
      // Ignore storage errors
    }
  }

  const runSearch = useCallback(async (searchQuery: string) => {
    const clean = searchQuery.trim()
    const reqId = ++requestIdRef.current

    if (clean.length < 2) {
      setSuggestions([])
      setIsLoading(false)
      setHasSearched(false)
      setSearchError(false)
      setActiveIndex(-1)
      return
    }

    setIsLoading(true)
    setSearchError(false)
    try {
      const results = await searchProducts({ query: clean, limit: PREVIEW_LIMIT })
      if (reqId !== requestIdRef.current) return
      setSuggestions(results)
      setHasSearched(true)
      setActiveIndex(-1)
    } catch (error) {
      if (reqId !== requestIdRef.current) return
      console.error('Error searching products:', error)
      setSuggestions([])
      setHasSearched(true)
      setSearchError(true)
    } finally {
      if (reqId === requestIdRef.current) {
        setIsLoading(false)
      }
    }
  }, [])

  const debouncedSearchRef = useRef(
    debounce((q: string) => {
      void runSearch(q)
    }, 260)
  )

  useEffect(() => {
    const fn = debouncedSearchRef.current
    return () => fn.cancel()
  }, [])

  useEffect(() => {
    if (trimmedQuery.length < 2) {
      debouncedSearchRef.current.cancel()
      requestIdRef.current++
      setSuggestions([])
      setIsLoading(false)
      setHasSearched(false)
      setSearchError(false)
      setActiveIndex(-1)
      return
    }
    setIsLoading(true)
    setSearchError(false)
    debouncedSearchRef.current(query)
  }, [query, trimmedQuery])

  // Total navigable rows when results are visible: suggestions + "Xem tất cả" link
  const totalNavigable = suggestions.length > 0 ? suggestions.length + 1 : 0

  useEffect(() => {
    if (activeIndex >= 0 && itemRefs.current[activeIndex]) {
      itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' })
    }
  }, [activeIndex])

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    if (!nextOpen) {
      setActiveIndex(-1)
    }
  }

  const navigateToSearchPage = (term: string) => {
    const clean = term.trim()
    if (!clean) return
    saveRecentSearch(clean)
    setOpen(false)
    router.push(`/search?q=${encodeURIComponent(clean)}`)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeIndex >= 0 && activeIndex < suggestions.length) {
      const selected = suggestions[activeIndex]
      if (selected) {
        saveRecentSearch(trimmedQuery)
        setOpen(false)
        router.push(`/product/${selected.slug}`)
        return
      }
    }
    if (trimmedQuery.length > 0) {
      navigateToSearchPage(trimmedQuery)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (totalNavigable === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => (prev + 1) % totalNavigable)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => (prev <= 0 ? totalNavigable - 1 : prev - 1))
    }
  }

  const handlePickRecent = (term: string) => {
    setQuery(term)
    inputRef.current?.focus()
  }

  const handleClearQuery = () => {
    setQuery('')
    setSuggestions([])
    setHasSearched(false)
    setSearchError(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        hideCloseButton
        className="top-[8vh] sm:top-[12vh] translate-y-0 sm:max-w-xl p-0 gap-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl"
      >
        <DialogTitle className="sr-only">Tìm kiếm sản phẩm</DialogTitle>
        <DialogDescription className="sr-only">
          Nhập tên nội thất, điện máy hoặc chọn danh mục để tìm nhanh trên Thanh Lý Long Xuyên
        </DialogDescription>

        {/* Unified Spotlight Search Input Bar */}
        <form
          onSubmit={handleSubmit}
          role="search"
          className="flex items-center gap-2.5 border-b border-slate-100 px-4 py-3 sm:py-3.5 focus-within:border-b-primary/40 focus-within:bg-slate-50/40 transition-colors"
        >
          <span className="flex size-5 shrink-0 items-center justify-center text-slate-400">
            {isLoading ? (
              <Loader2 className="size-[18px] animate-spin text-primary motion-reduce:animate-none" />
            ) : (
              <Search className="size-[18px]" />
            )}
          </span>

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tìm tủ thờ, bàn ăn, salon gỗ, tủ lạnh..."
            aria-label="Từ khóa tìm kiếm sản phẩm"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-base sm:text-[15px] text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden"
          />

          {query && (
            <button
              type="button"
              onClick={handleClearQuery}
              aria-label="Xóa từ khóa"
              className="flex size-7 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer transition-colors"
            >
              <X className="size-4" />
            </button>
          )}

          <span className="h-5 w-px bg-slate-200/80 shrink-0" aria-hidden="true" />

          <DialogClose asChild>
            <button
              type="button"
              aria-label="Đóng tìm kiếm"
              className="flex h-8 shrink-0 items-center justify-center rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer transition-colors"
            >
              <span className="hidden sm:inline">Esc</span>
              <X className="size-4 sm:hidden" />
            </button>
          </DialogClose>
        </form>

        {/* Results / Discovery Body */}
        <div className="max-h-[62vh] sm:max-h-[420px] overflow-y-auto overscroll-contain">
          {/* State 1: Initial loading skeleton (only when no previous results to keep steady) */}
          {isLoading && suggestions.length === 0 ? (
            <div className="p-2.5 space-y-1" aria-busy="true" aria-label="Đang tìm kiếm sản phẩm">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3.5 rounded-xl p-2">
                  <Skeleton className="size-14 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/5 rounded-md" />
                    <Skeleton className="h-3 w-2/5 rounded-md" />
                  </div>
                  <Skeleton className="h-4 w-20 shrink-0 rounded-md" />
                </div>
              ))}
            </div>
          ) : searchError ? (
            /* State 2: Error state (never disguised as empty) */
            <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
              <AlertCircle className="mb-2.5 size-9 text-rose-500" />
              <p className="text-sm font-semibold text-slate-800">
                Không thể tải kết quả tìm kiếm
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Kết nối tạm thời bị gián đoạn. Vui lòng thử lại.
              </p>
              <button
                type="button"
                onClick={() => void runSearch(query)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer transition-colors"
              >
                <RotateCcw className="size-3.5" />
                Thử lại
              </button>
            </div>
          ) : suggestions.length > 0 ? (
            /* State 3: Matching products */
            <div className={cn('p-2 transition-opacity', isLoading && 'opacity-65')}>
              <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5">
                <span className="text-xs font-medium text-slate-500">
                  Sản phẩm gợi ý
                </span>
                <span className="text-xs text-slate-400 tabular-nums">
                  {suggestions.length} kết quả
                </span>
              </div>

              <ul aria-label="Kết quả tìm kiếm" className="space-y-0.5">
                {suggestions.map((p, index) => {
                  const isActive = activeIndex === index
                  const hasDiscount =
                    !!p.original_price && p.original_price > p.price
                  const discountPct = hasDiscount
                    ? Math.round(
                        ((p.original_price! - p.price) / p.original_price!) * 100
                      )
                    : 0
                  const categoryName = p.category?.[0]?.name
                  const metaItems = [
                    categoryName,
                    p.material?.trim(),
                    p.dimensions?.trim(),
                  ].filter(Boolean) as string[]
                  const thumb = p.media?.[0]

                  return (
                    <li key={p._id || p.slug}>
                      <Link
                        ref={(el) => {
                          itemRefs.current[index] = el
                        }}
                        href={`/product/${p.slug}`}
                        data-active={isActive || undefined}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => {
                          saveRecentSearch(trimmedQuery)
                          setOpen(false)
                        }}
                        className={cn(
                          'group flex items-center gap-3.5 rounded-xl p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                          isActive ? 'bg-slate-100/90' : 'hover:bg-slate-50'
                        )}
                      >
                        {/* Thumbnail */}
                        <div className="relative size-14 shrink-0 overflow-hidden rounded-xl border border-slate-200/70 bg-slate-100">
                          {thumb ? (
                            <Image
                              src={thumb}
                              alt={p.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-slate-400">
                              <Package className="size-5" />
                            </div>
                          )}
                        </div>

                        {/* Name + disambiguating details */}
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-primary transition-colors">
                            <HighlightMatch text={p.name} query={trimmedQuery} />
                          </p>

                          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
                            {metaItems.length > 0 && (
                              <span className="truncate max-w-[240px]">
                                {metaItems.slice(0, 2).join(' · ')}
                              </span>
                            )}
                            {p.quantity === 1 && (
                              <>
                                {metaItems.length > 0 && (
                                  <span aria-hidden="true" className="text-slate-300">
                                    ·
                                  </span>
                                )}
                                <span className="font-medium text-amber-700">
                                  Còn 1 món
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Price aligned right */}
                        <div className="shrink-0 text-right">
                          <p
                            className={cn(
                              'text-sm font-bold tabular-nums tracking-tight',
                              p.price === 0 ? 'text-emerald-600' : 'text-rose-600'
                            )}
                          >
                            {p.price === 0 ? 'Miễn Phí' : formatMoney(p.price)}
                          </p>
                          {hasDiscount && (
                            <div className="mt-0.5 flex items-center justify-end gap-1">
                              <span className="text-[11px] text-slate-400 line-through tabular-nums">
                                {formatMoney(p.original_price!)}
                              </span>
                              <span className="rounded bg-rose-50 px-1 py-0.5 text-[10px] font-semibold text-rose-600 tabular-nums">
                                -{discountPct}%
                              </span>
                            </div>
                          )}
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ul>

              {/* View all search results action */}
              <div className="mt-1.5 border-t border-slate-100 pt-1.5">
                <Link
                  ref={(el) => {
                    itemRefs.current[suggestions.length] = el
                  }}
                  href={`/search?q=${encodeURIComponent(trimmedQuery)}`}
                  onMouseEnter={() => setActiveIndex(suggestions.length)}
                  onClick={() => {
                    saveRecentSearch(trimmedQuery)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    activeIndex === suggestions.length
                      ? 'bg-slate-100/90'
                      : 'hover:bg-slate-50'
                  )}
                >
                  <span className="truncate">
                    Xem tất cả kết quả cho &ldquo;{trimmedQuery}&rdquo;
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-slate-400" />
                </Link>
              </div>
            </div>
          ) : hasSearched && trimmedQuery.length >= 2 ? (
            /* State 4: Empty results */
            <div className="flex flex-col items-center justify-center px-6 py-9 text-center">
              <PackageSearch className="size-10 text-slate-300 mb-2.5" />
              <p className="text-sm font-semibold text-slate-800">
                Không tìm thấy &ldquo;{trimmedQuery}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500 max-w-xs">
                Thử từ khóa ngắn gọn hơn (ví dụ: bàn ăn, tủ áo, salon) hoặc chọn danh mục bên dưới.
              </p>
              {categories.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                  {categories.slice(0, 6).map((cat) => (
                    <Link
                      key={cat._id}
                      href={`/category/${cat.slug}`}
                      onClick={() => setOpen(false)}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-primary/40 hover:bg-white hover:text-primary transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            /* State 5: Initial discovery (recent searches + real categories) */
            <div className="p-4 space-y-5">
              {recentSearches.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">
                      Tìm kiếm gần đây
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-xs font-medium text-slate-400 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 cursor-pointer transition-colors"
                    >
                      Xóa
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handlePickRecent(term)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer transition-colors"
                      >
                        <Clock className="size-3.5 text-slate-400" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {categories.length > 0 ? (
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    Danh mục sản phẩm
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat._id}
                        href={`/category/${cat.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-xl bg-slate-50/90 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                      >
                        <span className="truncate">{cat.name}</span>
                        <ArrowRight className="size-3.5 shrink-0 text-slate-300" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="py-4 text-center text-sm text-slate-400">
                  Nhập tên sản phẩm bạn cần tìm...
                </p>
              )}
            </div>
          )}
        </div>

        {/* Desktop keyboard hint footer */}
        <div className="hidden sm:flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-slate-600 shadow-2xs">
                ↑↓
              </kbd>
              <span>Chọn</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-slate-600 shadow-2xs">
                Enter
              </kbd>
              <span>Mở</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-slate-600 shadow-2xs">
              Esc
            </kbd>
            <span>Đóng</span>
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
