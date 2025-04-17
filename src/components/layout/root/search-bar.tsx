'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import type { IProductDetails } from '@/types'
import { searchProducts } from '@/actions/products.action'
import { formatMoney } from '@/lib/utils'
import { debounce } from 'lodash'

interface SearchBarProps {
    onClose: () => void
}

const SearchBar = ({ onClose }: SearchBarProps) => {
    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState<IProductDetails[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    // Sử dụng useCallback để tạo hàm debounce chỉ một lần
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSearch = useCallback(
        debounce(async (searchQuery: string) => {
            if (searchQuery.trim().length > 1) {
                setIsLoading(true)
                try {
                    const results = await searchProducts({query: searchQuery, limit: 5})
                    setSuggestions(results)
                } catch (error) {
                    console.error('Lỗi khi tìm kiếm:', error)
                    setSuggestions([])
                } finally {
                    setIsLoading(false)
                }
            } else {
                setSuggestions([])
            }
        }, 300),
        []
    )

    useEffect(() => {
        // Dọn dẹp debounce khi component unmount
        return () => {
            debouncedSearch.cancel()
        }
    }, [debouncedSearch])

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    useEffect(() => {
        debouncedSearch(query)
    }, [query, debouncedSearch])

    const handleSuggestionClick = (slug: string) => {
        router.push(`/product/${slug}`)
        onClose()
    }

    const handleClearSearch = () => {
        setQuery('')
        setSuggestions([])
        inputRef.current?.focus()
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim().length > 0) {
            router.push(`/search?q=${encodeURIComponent(query)}`)
            onClose()
        }
    }

    return (
        <div className="relative w-full max-w-lg mx-auto">
            <form className="relative" onSubmit={handleSubmit}>
                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Tìm kiếm sản phẩm..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    autoFocus
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                    {query && (
                        <button
                            type="button"
                            onClick={handleClearSearch}
                            className="p-1 text-gray-400 hover:text-primary"
                            aria-label="Xóa tìm kiếm"
                        >
                            <X />
                        </button>
                    )}
                    <button
                        type="submit"
                        className="p-1 bg-primary text-white rounded-md hover:bg-primary-dark"
                        aria-label="Tìm kiếm"
                    >
                        <Search />
                    </button>
                </div>
            </form>

            {query.trim().length > 1 && (
                <div className="absolute z-10 mt-2 w-full bg-white rounded-md shadow-lg max-h-60 overflow-auto border border-gray-200">
                    {isLoading ? (
                        <div className="p-3 space-y-2">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <div key={i} className="flex items-center space-x-3 animate-pulse">
                            <div className="w-12 h-12 bg-gray-200 rounded-md" />
                            <div className="flex-1 space-y-1">
                              <div className="h-4 bg-gray-200 rounded w-3/4" />
                              <div className="h-3 bg-gray-100 rounded w-1/2" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : suggestions.length > 0 ? (
                        suggestions.map(product => (
                            <div
                                key={product.slug}
                                className="flex items-center p-3 hover:bg-gray-100 cursor-pointer transition-all"
                                onClick={() => handleSuggestionClick(product.slug)}
                            >
                                <div className="relative w-12 h-12 mr-3">
                                    <Image
                                        src={product.media[0]}
                                        alt={product.name}
                                        fill
                                        sizes="48px"
                                        className="object-cover rounded-md"
                                        loading="lazy"
                                    />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{product.name}</p>
                                    <p className="text-sm text-gray-600">{formatMoney(product.price)}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="p-4 text-gray-500 text-center">Không có sản phẩm nào</p>
                    )}
                </div>
            )}
        </div>
    )
}

export default SearchBar
