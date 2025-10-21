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
import { cn } from '@/lib/utils'
import { useSettingsStore } from '@/stores/settings-store'

const Banner = () => {
  const { settings } = useSettingsStore()
  const banners = settings?.banners || []

  if (banners.length === 0) return null

  return (
    <section className="w-full flex justify-center px-2 sm:px-4 lg:px-0">
      <div
        className={cn(
          "relative w-full max-w-[1200px] mx-auto rounded-xl overflow-hidden shadow-md"
        )}
      >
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
          <CarouselContent>
            {banners.map((banner, index) => (
              <CarouselItem
                key={index}
                className="w-full"
              >
                <div className="relative w-full aspect-[16/6] md:aspect-[16/5] lg:aspect-[16/4] overflow-hidden rounded-xl">
                  <Image
                    src={banner}
                    alt={`Banner ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    priority={index === 0}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Buttons */}
          {banners.length > 1 && (
            <>
              <CarouselPrevious className="left-2 md:left-4 bg-black/30 hover:bg-black/50 text-white rounded-full p-2" />
              <CarouselNext className="right-2 md:right-4 bg-black/30 hover:bg-black/50 text-white rounded-full p-2" />
            </>
          )}
        </Carousel>
      </div>
    </section>
  )
}

export default Banner
