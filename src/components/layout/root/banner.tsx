'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import useSettingsStore from '@/stores/settings-store'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const { settings } = useSettingsStore();
    const banners = settings?.banners || []

    useEffect(() => {
        if (banners.length > 1) {
            const interval = setInterval(() => {
                setCurrentSlide(prev => (prev + 1) % banners.length)
            }, 5000)
            return () => clearInterval(interval)
        }
    }, [banners.length])

    const goToNextSlide = () => {
        setCurrentSlide(prev => (prev + 1) % banners.length)
    }

    const goToPrevSlide = () => {
        setCurrentSlide(prev => (prev - 1 + banners.length) % banners.length)
    }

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
                        priority={index === currentSlide}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 820px"
                        className="object-cover object-center"
                        onLoad={() => index === currentSlide}
                        fetchPriority={index === 0 ? "high" : "auto"}
                    />
                </div>
            ))}

            {/* Navigation Buttons */}
            {banners.length > 1 && (
                <>
                    <button 
                        onClick={goToPrevSlide}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 transition-all z-10 focus:outline-none focus:ring-2 focus:ring-white md:left-4"
                        aria-label="Previous banner"
                    >
                        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                    <button 
                        onClick={goToNextSlide}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 transition-all z-10 focus:outline-none focus:ring-2 focus:ring-white md:right-4"
                        aria-label="Next banner"
                    >
                        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
                    </button>
                </>
            )}

            {/* Responsive Banner Navigation Dots */}
            {banners.length > 1 && (
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {banners.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={cn(
                                "w-2 h-2 md:w-8 md:h-1 rounded-full transition-all",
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