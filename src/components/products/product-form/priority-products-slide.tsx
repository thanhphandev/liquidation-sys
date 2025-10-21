'use client';

import React from 'react';
import ProductCard from '@/components/products/product-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { IProductDetails } from '@/types';

interface PriorityProductsSliderProps {
  products: IProductDetails[];
}

const PriorityProductsSlider = ({ products }: PriorityProductsSliderProps) => {
  if (products.length === 0) return null;

  const handleNavButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  return (
    <section className="px-4 py-6 md:px-6 md:py-8 lg:px-8 rounded-lg mb-12">
      <div className="mb-6">
        <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500 md:text-3xl">
          Sản phẩm nổi bật
        </h2>
        <p className="text-gray-600 mt-1">Khám phá những sản phẩm nổi bật nhất của chúng tôi</p>
      </div>

      <Carousel
        opts={{
          align: 'start',
          loop: true,
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-3 lg:-ml-4">
          {products.map((product) => (
            <CarouselItem
              key={product._id}
              className="pl-2 md:pl-3 lg:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/2 lg:basis-1/3 xl:basis-1/5"
            >
              <div className="px-1">
                <ProductCard product={product} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious
          onClick={handleNavButtonClick}
          className="left-0 md:left-2 z-10 bg-white/80 hover:bg-white shadow-md"
        />
        <CarouselNext
          onClick={handleNavButtonClick}
          className="right-0 md:right-2 z-10 bg-white/80 hover:bg-white shadow-md"
        />
      </Carousel>
    </section>
  );
};

export default PriorityProductsSlider;