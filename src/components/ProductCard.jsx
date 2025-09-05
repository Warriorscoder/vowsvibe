'use client';

import React from 'react';
import { HeartIcon } from './SvgIcons';

const ProductCard = ({ product }) => {
    return (
        // The card now takes the full width/height of its grid cell
        <div className="w-full">
            <div className="bg-white rounded-lg overflow-hidden border border-gray-200/80 h-full flex flex-col">
                <div className="relative">
                    <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
                    {/* Updated Ribbon Style */}
                    <div className="absolute top-3 -left-1 bg-[#b60101] text-white text-xs font-semibold px-4 py-1 shadow-md
                                     after:content-[''] after:absolute after:top-full after:left-0 after:border-[4px] 
                                     after:border-transparent after:border-t-[#8c0101] after:border-r-[#8c0101]">
                        BestSeller
                    </div>
                    <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md">
                        <HeartIcon className="w-5 h-5 text-gray-600" />
                    </button>
                </div>
                <div className="p-3 text-center flex-grow flex flex-col justify-between">
                    <div>
                        <h4 className="text-sm text-gray-700 truncate">{product.name}</h4>
                        <div className="flex items-center justify-center my-2 space-x-2">
                            <span className="font-bold text-gray-900">₹{product.price}</span>
                            <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
                        </div>
                        <div className="flex items-center justify-center text-xs text-gray-500 mb-4">
                            <span className="ml-1">({product.reviews})</span>
                        </div>
                    </div>
                    {/* Corrected button color and style */}
                    <button className="w-full font-semibold py-2 rounded-md transition-colors text-sm bg-[#c49a9a] text-white hover:bg-[#b88f8f]">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;

