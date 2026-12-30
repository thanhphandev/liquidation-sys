'use client'

import React from 'react'
import ProductCard from '@/components/products/product-card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import type { IProductDetails } from '@/types'

interface PriorityProductsSliderProps {
  products: IProductDetails[]
}

const PriorityProductsSlider = ({ products }: PriorityProductsSliderProps) => {
  if (products.length === 0) return null

  const handleNavButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-4">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-5 sm:mb-6">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-7 rounded-full bg-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              Sản phẩm nổi bật
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Hàng mới nhập &amp; ưu đãi tốt nhất tại kho
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: products.length > 5,
            dragFree: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-3 sm:-ml-4 items-stretch">
            {products.map((product) => (
              <CarouselItem
                key={product._id}
                className="pl-3 sm:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 flex"
              >
                <div className="w-full">
                  <ProductCard product={product} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            onClick={handleNavButtonClick}
            className="left-1 sm:-left-3 z-10 size-9 bg-white/95 hover:bg-white text-slate-700 border border-slate-200 shadow-md"
          />
          <CarouselNext
            onClick={handleNavButtonClick}
            className="right-1 sm:-right-3 z-10 size-9 bg-white/95 hover:bg-white text-slate-700 border border-slate-200 shadow-md"
          />
        </Carousel>
      </div>
    </section>
  )
}

export default PriorityProductsSlider
