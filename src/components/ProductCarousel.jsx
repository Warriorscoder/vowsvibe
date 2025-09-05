'use client';

import React from 'react';
import ProductCard from '@/components/ProductCard';
import { ChevronLeftIcon, ChevronRightIcon } from './SvgIcons';

const ProductCarousel = ({ title, products }) => (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-20">
        <div className="container mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8">{title}</h3>
            <div className="relative">
                <div className="flex overflow-x-auto  pb-4 -mx-2 px-2 snap-x snap-mandatory">
                    {products.map(p => (
                         <div key={p.id} className="snap-start w-10/12 sm:w-1/2 md:w-1/3 lg:w-1/4 flex-shrink-0 p-2">
                            <ProductCard product={p} />
                         </div>
                    ))}
                </div>
                <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden md:flex items-center justify-center transition-all -ml-2">
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden md:flex items-center justify-center transition-all -mr-2">
                    <ChevronRightIcon className="w-6 h-6 text-gray-700" />
                </button>
            </div>
        </div>
    </div>
);

export default ProductCarousel;
