'use client';

import React from 'react';
import { LinkedinIcon, FacebookIcon, InstagramIcon } from './SvgIcons';

const Footer = () => (
    <footer className="bg-[#F7F8FA] text-gray-700">
        <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-23 border-[#8B4545] border-t-2">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                
                {/* Column 1: Quick Links & Socials */}
                <div className="space-y-10">
                    <div>
                        <h4 className="font-semibold text-[#8B4545] mb-4 pb-2 inline-block">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><a href="#" className="hover:text-[#8B4545]">Customer Reviews</a></li>
                            <li><a href="#" className="hover:text-[#8B4545]">Our Blogs</a></li>
                            <li><a href="#" className="hover:text-[#8B4545]">Store Locator</a></li>
                            <li><a href="#" className="hover:text-[#8B4545]">Jewellery Care</a></li>
                            <li><a href="#" className="hover:text-[#8B4545]">Join Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-[#8B4545] mb-4 pb-2 inline-block">Our Social Links</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="text-[#8B4545] hover:opacity-75"><LinkedinIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-[#8B4545] hover:opacity-75"><FacebookIcon className="w-6 h-6" /></a>
                            <a href="#" className="text-[#8B4545] hover:opacity-75"><InstagramIcon className="w-6 h-6" /></a>
                        </div>
                    </div>
                </div>

                {/* Column 2: Details */}
                <div>
                    <h4 className="font-semibold text-[#8B4545] mb-4 pb-2 inline-block">Details</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-[#8B4545]">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">International Shipping</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">FAQ's and Support</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">Terms of Service</a></li>
                    </ul>
                </div>
                
                {/* Column 3: Details (Duplicate) */}
                <div>
                    <h4 className="font-semibold text-[#8B4545] mb-4 pb-2 inline-block">Details</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#" className="hover:text-[#8B4545]">Shipping & Returns</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">International Shipping</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">FAQ's and Support</a></li>
                        <li><a href="#" className="hover:text-[#8B4545]">Terms of Service</a></li>
                    </ul>
                </div>
                
                {/* Column 4: Contact Us */}
                <div>
                    <h4 className="font-semibold text-[#8B4545] mb-4 pb-2 inline-block">Contact Us</h4>
                    <div className="text-sm space-y-3 text-gray-600">
                        <p className="font-bold text-gray-800">Elegant Jewels</p>
                        <p>SF-11, Ansal Fortune Arcade, K Block, K-27, Sector 18, Noida, Uttar Pradesh 201301</p>
                        <p className="pt-2">For any suggestions, queries or complaints please contact us:</p>
                        <p className="font-semibold text-gray-800">Elegantjewel Private Limited</p>
                        <p><a href="mailto:contact@elegantjewels.com" className="hover:text-[#8B4545]">contact@elegantjewels.com</a></p>
                        <p><a href="tel:+15551234567" className="hover:text-[#8B4545]">+1 (555) 123-4567</a></p>
                    </div>
                </div>

            </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="bg-[#c08484] text-center py-4 text-sm text-white">
            © 2024 Elegant Jewels. All Rights Reserved.
        </div>
    </footer>
);

export default Footer;