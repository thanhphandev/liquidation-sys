'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import type { IProductDetails } from '@/types'
import { searchProducts } from '@/actions/products.action'

interface SearchBarProps {
    onClose: () => void
}

const SearchBar = ({ onClose }: SearchBarProps) => {
    const [query, setQuery] = useState('')
    const [suggestions, setSuggestions] = useState<IProductDetails[]>([])
    const inputRef = useRef<HTMLInputElement>(null)
    const router = useRouter()

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    useEffect(() => {
        if (query.trim().length > 3) {
            const fetchSuggestions = async () => {
                const results = await searchProducts(query)
                setSuggestions(results)
            }
            fetchSuggestions()
        } else {
            setSuggestions([])
        }
    }, [query])

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query.trim())}`)
            onClose()
        }
    }

    const handleSuggestionClick = (slug: string) => {
        router.push(`/product/${slug}`)
        onClose()
    }

    return (
        <div className="relative w-full max-w-lg mx-auto">
            <form onSubmit={handleSearch} className="relative">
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
                            onClick={() => setQuery('')}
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
                    {suggestions.length > 0 ? (
                        suggestions.map(product => (
                            <div
                                key={product.slug}
                                className="flex items-center p-3 hover:bg-gray-100 cursor-pointer transition-all"
                                onClick={() => handleSuggestionClick(product.slug)}
                            >
                                <Image
                                    src={product.media[0]}
                                    alt={product.name}
                                    width={48}
                                    height={48}
                                    className="w-12 h-12 object-cover rounded-md mr-3"
                                />
                                <div>
                                    <p className="font-medium text-gray-900">{product.name}</p>
                                    <p className="text-sm text-gray-600">{product.price.toLocaleString('vi-VN')}₫</p>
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
