'use client';

import React, { useState } from 'react';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon, PlayIcon } from './SvgIcons';
import ProductExtendedInfo from './ProductExtendedInfo';


const ProductImageGallery = () => {
    // An array to hold all gallery items, including the video placeholder
   const galleryItems = [
        { type: 'video', id: 'video' },
        { type: 'image', id: 1 },
        { type: 'image', id: 2 },
        { type: 'image', id: 3 },
        { type: 'image', id: 4 },
    ];
    const [currentIndex, setCurrentIndex] = useState(1);

    const goToNext = () => setCurrentIndex((currentIndex + 1) % galleryItems.length);
    const goToPrevious = () => setCurrentIndex((currentIndex - 1 + galleryItems.length) % galleryItems.length);

    const currentItem = galleryItems[currentIndex];

    return (
        // RESPONSIVE: lg:w-1/2 ensures this takes full width on mobile and half on large screens.
        <div className="w-full lg:w-1/2">
            <div className="relative">
                <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    {currentItem.type === 'video' ? (
                        <div className="w-full h-full flex items-center justify-center bg-black rounded-lg">
                            <PlayIcon className="w-16 h-16 text-white" />
                        </div>
                    ) : (
                        <img
                            src={`https://placehold.co/600x600/f7fafc/333?text=Product+Image+${currentItem.id}`}
                            alt={`Product Image ${currentItem.id}`}
                            className="w-full h-full object-cover rounded-lg"
                        />
                    )}
                </div>
                <button onClick={goToPrevious} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-gray-100 transition-all">
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <button onClick={goToNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-gray-100 transition-all">
                    <ChevronRightIcon className="w-6 h-6 text-gray-700" />
                </button>
            </div>

            {/* RESPONSIVE: Dots for mobile, thumbnails (commented out) for desktop. This is correct. */}
            <div className="flex md:hidden justify-center items-center space-x-2 mt-4">
                {galleryItems.map((item, index) => (
                    <button
                        key={item.id}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${currentIndex === index ? 'bg-gray-800 scale-125' : 'bg-gray-300'}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};



const ProductInfo = () => (
     <div className="w-full lg:pl-12 mt-8 lg:mt-0">
        {/* RESPONSIVE: Adjusted heading sizes for better mobile viewing */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Gold-Plated Pearls Necklace</h1>
        <h2 className="text-xl md:text-2xl text-gray-600 mb-3">Made with 925 Silver</h2>

        <div className="flex items-center mb-4">
            <div className="flex items-center bg-[#2F855A] text-white px-2 py-1 rounded text-sm font-semibold">
                <span>4.1</span>
                <StarIcon className="w-4 h-4 ml-1" filled={true} />
            </div>
            <span className="ml-3 text-gray-500 text-sm">(23)</span>
        </div>

        <div className="flex items-baseline mb-6 space-x-3">
            <span className="text-3xl md:text-4xl font-bold text-gray-900">₹1,600</span>
            <span className="text-lg md:text-xl text-gray-400 line-through">₹2,000</span>
            <span className="text-lg md:text-xl font-semibold text-green-600">(20% off)</span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8 text-sm text-gray-700">
            <div className="flex items-center"><img src="https://placehold.co/24x24/FED7D7/C53030?text=R" className="rounded-full mr-2" alt="icon" />Easy 30 Day Return</div>
            <div className="flex items-center"><img src="https://placehold.co/24x24/FED7D7/C53030?text=925" className="rounded-full mr-2" alt="icon" />925 Silver Plating</div>
            <div className="flex items-center"><img src="https://placehold.co/24x24/FED7D7/C53030?text=W" className="rounded-full mr-2" alt="icon" />6- Month Warranty</div>
            <div className="flex items-center"><img src="https://placehold.co/24x24/FED7D7/C53030?text=G" className="rounded-full mr-2" alt="icon" />Premium Gold</div>
        </div>
        
        {/* RESPONSIVE: Buttons stack on small screens and go side-by-side on larger ones */}
        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mb-6">
            <button className="w-full py-3 border border-[#f48282] text-[#E53E3E] font-semibold rounded-md hover:bg-red-50 transition-colors">ADD TO CART</button>
            <button className="w-full py-3 bg-[#f48282] text-white font-semibold rounded-md hover:bg-[#f48282] transition-colors">BUY NOW</button>
        </div>

        <div>
            <label htmlFor="pincode" className="font-semibold text-gray-800">Estimated Delivery Time</label>
            <div className="relative mt-2">
                <input id="pincode" type="text" placeholder="Enter Pincode" className="w-full p-3 pr-24 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500 text-gray-500" />
                <button className="absolute right-1 top-1 bottom-1 px-5 font-semibold text-[#E53E3E] hover:text-[#C53030]">Check</button>
            </div>
        </div>
    </div>
);


const ProductDetails = () => {
    return (
        <div className="py-8 px-4 sm:px-6 lg:px-20">
            <div className="text-xs sm:text-sm text-gray-500 mb-6 whitespace-nowrap overflow-x-auto pb-2">
                Home / Jewellery / Gifts / Necklace / Chains / <span className="text-gray-800 font-medium">Shining Diva...</span>
            </div>
            {/* RESPONSIVE: flex-col on mobile, lg:flex-row on large screens. This is correct. */}
            <div className="flex flex-col lg:flex-row">
                <ProductImageGallery />
                {/* RESPONSIVE: This div wraps the info sections to stack them vertically */}
                <div className="w-full lg:w-1/2">
                    <ProductInfo />
                    <ProductExtendedInfo />
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;

