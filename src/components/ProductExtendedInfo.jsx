'use client';

import React from 'react';
// Corrected the import path for the icons file
import { CheckCircleIcon } from './SvgIcons';

const ReviewCard = ({ name, date, review, images }) => (
  <div className="border-b border-gray-200 last:border-b-0 py-6">
        <div className="flex items-center mb-3">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600 mr-4">
                {name.charAt(0).toUpperCase()}
            </div>
            <div>
                <p className="font-semibold text-gray-800">{name}</p>
                <p className="text-sm text-gray-500">{date}</p>
            </div>
        </div>
        <p className="text-gray-600 mb-4">{review}</p>
        {images && images.length > 0 && (
            <div className="flex space-x-3 overflow-x-auto">
                {images.map((img, index) => (
                    <img key={index} src={img.src} alt={img.alt} className="w-24 h-24 rounded-md object-cover flex-shrink-0"/>
                ))}
            </div>
        )}
    </div>
);

const ProductExtendedInfo = () => {
    const reviews = [
        { name: "Anu", date: "15/08/24", review: "Such a gorgeous necklace. Got many compliments as well. Absolutely loved it", images: [{ src: "https://placehold.co/100x100/e2e8f0/4a5568?text=Img", alt: "review image 1" }, { src: "https://placehold.co/100x100/e2e8f0/4a5568?text=Img", alt: "review image 2" }] },
        { name: "Anu", date: "15/08/24", review: "Looks beautiful ❤️❤️❤️ Go for it girls 😍😍😍 the quality is good ..", images: [{ src: "https://placehold.co/100x100/e2e8f0/4a5568?text=Img", alt: "review image 3" }] }
    ];

    return (
        <div className="pt-8 lg:ml-2">
            <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800">
                        Offers <span className="text-sm font-medium  text-gray-400 px-2 py-1 ml-2">2 available</span>
                    </h3>
                    <a href="#" className="font-semibold text-[#E53E3E] hover:text-[#C53030]">Check</a>
                </div>
                <p className="text-gray-600 mt-1">Coupon can be applied at checkout</p>
            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Product Description</h3>
                <ul className="space-y-3 text-gray-400">
                    <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" /><strong className="w-24 text-black flex-shrink-0">Material:</strong> 925 Sterling Silver</li>
                    <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" /><strong className="w-24 text-black flex-shrink-0">Plating:</strong> 18K Gold</li>
                    <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" /><strong className="w-24 text-black flex-shrink-0">Weight:</strong> 10grams</li>
                    <li className="flex items-start"><CheckCircleIcon className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-1" /><strong className="w-24 text-black flex-shrink-0">Stone Type:</strong> Premium Jerkin</li>
                </ul>
            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Shipping</h3>
                <p className="text-gray-400">Get it by <span className="font-semibold text-[#E53E3E]">25 Sept</span></p>
            </div>

            <div className="border-t border-gray-200 mt-6 pt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Customer Ratings</h3>
                <div>
                    {reviews.map((r, i) => <ReviewCard key={i} {...r} />)}
                </div>
            </div>
        </div>

    );
};

export default ProductExtendedInfo;

