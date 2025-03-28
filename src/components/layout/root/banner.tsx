'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import useSettingsStore from '@/stores/settings-store'

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const { settings } = useSettingsStore();
    const banners = settings?.banners || []

    useEffect(() => {
        // Only start interval if there are multiple banners
        if (banners.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide(prev => (prev + 1) % banners.length)
            }, 5000)
            return () => clearInterval(interval)
        }
    }, [banners.length])

    // Do not render if no banners
    if (banners.length === 0) return null;

    return (
        <div className='relative w-full aspect-[820/312] overflow-hidden'>
            {banners.map((banner, index) => (
                <div
                    key={index}
                    className={cn(
                        "absolute inset-0 transition-opacity duration-1000",
                        index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    )}
                >
                    <Image
                        src={banner}
                        alt={`Banner ${index + 1}`}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 820px"
                        className="object-cover object-center"
                    />
                </div>
            ))}

            {/* Responsive Banner Navigation Dots */}
            {banners.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={cn(
                                "w-8 h-1 rounded-full transition-all",
                                index === currentSlide ? 'bg-white' : 'bg-white/30'
                            )}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Banner