'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

const banners = [
    {
        id: 1,
        title: "Khám Phá Bộ Sưu Tập Mới",
        description: "Sản phẩm đa dạng với chất lượng đảm bảo",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80",
        buttonText: "Xem Ngay",
        link: "/category/furniture"
    },
    {
        id: 2,
        title: "Ưu Đãi Đặc Biệt Tháng Này",
        description: "Giảm giá lên đến 30% cho tất cả các sản phẩm",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80",
        buttonText: "Mua Sắm",
        link: "/category/electronics"
    }
]

const Banner = () => {
    const [currentSlide, setCurrentSlide] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % banners.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className='relative overflow-hidden h-72 md:h-96'>
            {banners.map((banner, index) => (
                <div
                    key={banner.id}
                    className={cn(
                        "absolute inset-0 transition-opacity duration-1000",
                        index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    )}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${banner.image})` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
                    </div>

                    <div className="container-custom h-full flex items-center ml-10 relative z-10">
                        <div className="max-w-xl text-white">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{banner.title}</h2>
                            <p className="mb-6 text-white/90 text-lg">{banner.description}</p>
                            <Link
                                href={banner.link}
                                className="px-3 py-2 md:px-6 md:py-3 bg-white text-primary hover:bg-gray-200 rounded-md transition-colors font-medium inline-flex items-center"
                            >
                                {banner.buttonText}
                                <ArrowRight className="ml-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* Minimal Banner Navigation */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 container-custom">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={cn(
                            "w-10 h-1 rounded-full transition-all",
                            index === currentSlide ? 'bg-white' : 'bg-white/30'
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    ></button>
                ))}
            </div>
        </div>
    )
}

export default Banner