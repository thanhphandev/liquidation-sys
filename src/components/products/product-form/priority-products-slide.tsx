'use client'

import React from 'react';
import ProductCard from '@/components/products/product-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import type { IProductDetails } from '@/types';

interface PriorityProductsSliderProps {
  products: IProductDetails[];
}

const PriorityProductsSlider = ({ products } : PriorityProductsSliderProps) => {
  if (products.length === 0) return null;

  const handleNavButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
  };

  return (
    <section className="w-full py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Sản phẩm nổi bật</h2>
        <p className="text-gray-600 mb-6">Khám phá những sản phẩm nổi bật nhất của chúng tôi</p>
        <Carousel
          opts={{
            align: "start",
            loop: true,
            dragFree: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {products.map((product) => (
              <CarouselItem
                key={product._id}
                className="pl-2 md:pl-4 
                           basis-[calc(50%-0.5rem)] 
                           sm:basis-[calc(33.333%-1rem)] 
                           md:basis-1/2 
                           lg:basis-1/3 
                           xl:basis-1/4"
              >
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious
            onClick={handleNavButtonClick}
            className="left-2 z-10 bg-white/70 hover:bg-white shadow-md"
          />
          <CarouselNext
            onClick={handleNavButtonClick}
            className="right-2 z-10 bg-white/70 hover:bg-white shadow-md"
          />
        </Carousel>
      </div>
    </section>
  );
};

export default PriorityProductsSlider;