'use client'

import * as React from 'react'
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { useSettingsStore } from '@/stores/settings-store'

const Banner = () => {
  const { settings } = useSettingsStore()
  const banners = settings?.banners || []

  if (banners.length === 0) return null

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
      <div className="relative w-full rounded-2xl overflow-hidden shadow-md border border-slate-200/70 bg-slate-100">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="-ml-0">
            {banners.map((banner, index) => (
              <CarouselItem key={index} className="w-full pl-0">
                <div className="relative w-full aspect-[16/7] sm:aspect-[16/6] lg:aspect-[16/4.5] overflow-hidden">
                  <Image
                    src={banner}
                    alt={`Banner ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 95vw, 1280px"
                    className="object-cover object-center"
                    priority={index === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {banners.length > 1 && (
            <>
              <CarouselPrevious className="left-3 md:left-4 size-9 bg-black/35 hover:bg-black/60 text-white border-0 backdrop-blur-xs transition-colors" />
              <CarouselNext className="right-3 md:right-4 size-9 bg-black/35 hover:bg-black/60 text-white border-0 backdrop-blur-xs transition-colors" />
            </>
          )}
        </Carousel>
      </div>
    </section>
  )
}

export default Banner
