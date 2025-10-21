"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { debounce } from "lodash";

import type { IProductDetails } from "@/types";
import { searchProducts } from "@/actions/products.action";
import { formatMoney } from "@/lib/utils";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

export default function SearchDialog({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState<IProductDetails[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    // ✅ Correctly create a stable debounced function
    const debouncedSearch = useRef(
        debounce(async (searchQuery: string) => {
            if (searchQuery.trim().length > 1) {
                setIsLoading(true);
                try {
                    const results = await searchProducts({ query: searchQuery, limit: 5 });
                    setSuggestions(results);
                } catch (error) {
                    console.error("Error searching products:", error);
                    setSuggestions([]);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setSuggestions([]);
            }
        }, 300)
    ).current;

    useEffect(() => {
        // Cancel any pending debounce on unmount
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    useEffect(() => {
        debouncedSearch(query);
    }, [query, debouncedSearch]);

    const handleSelect = (slug: string) => {
        router.push(`/product/${slug}`);
        setOpen(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim().length > 0) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
                <DialogHeader className="border-b px-4 py-3">
                    <DialogTitle className="flex items-center justify-between w-full">
                        <span>Tìm kiếm sản phẩm</span>
                    </DialogTitle>
                </DialogHeader>

                <div className="p-4">
                    <form onSubmit={handleSubmit} className="relative mb-3">
                        <Input
                            ref={inputRef}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Nhập tên sản phẩm..."
                            className="pr-10"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery("");
                                    setSuggestions([]);
                                    inputRef.current?.focus();
                                }}
                                className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            type="submit"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <Search className="w-4 h-4" />
                        </button>
                    </form>

                    <div className="max-h-72 overflow-y-auto">
                        {isLoading ? (
                            <div className="space-y-3 animate-pulse">
                                {Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-muted rounded-md" />
                                        <div className="flex-1 space-y-2">
                                            <div className="h-4 bg-muted rounded w-3/4" />
                                            <div className="h-3 bg-muted rounded w-1/2" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : suggestions.length > 0 ? (
                            suggestions.map((p) => (
                                <div
                                    key={p.slug}
                                    onClick={() => handleSelect(p.slug)}
                                    className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer transition"
                                >
                                    <div className="relative w-12 h-12">
                                        <Image
                                            src={p.media[0]}
                                            alt={p.name}
                                            fill
                                            sizes="48px"
                                            className="object-cover rounded-md"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-medium">{p.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {formatMoney(p.price)}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : query.trim().length > 1 ? (
                            <p className="text-center text-muted-foreground py-6">
                                Không có sản phẩm nào
                            </p>
                        ) : (
                            <p className="text-center text-muted-foreground py-6">
                                Nhập từ khóa để tìm kiếm
                            </p>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
