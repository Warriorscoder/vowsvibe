'use client'; 

import React, { useState } from 'react';
import {MenuIcon} from './SvgIcons';
import {XIcon} from './SvgIcons';

// A simple chevron down icon for the dropdowns
const ChevronDownIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
);

// AnnouncementBar with corrected, more accurate colors from the image
const AnnouncementBar = () => (
    <div className="bg-[#ae6c6c] text-center p-2 text-xs sm:text-sm text-white font-medium">
        50% off on all items Only Limited Time Deal Offer ending in 03:34:15
    </div>
);


const Navbar = () => {
    // State to manage dropdown visibility (for future use)
      const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: 'Collections', dropdown: true },
        { name: 'Categories', dropdown: true },
        { name: 'Hot Picks', dropdown: false },
        { name: 'Gifts', dropdown: false },
        { name: 'Shop All', dropdown: false }
    ];

    const mobileNavItems = [
        'Gifts Jewellery', 'Shop Jewellery', 'Trending Collection', 'Blog', 'Become a member'
    ];

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            {/* RESPONSIVE: Changed padding from px-20 to responsive values */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-20">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-4">
                        {/* RESPONSIVE: Hamburger menu button for mobile */}
                        <button onClick={() => setIsMenuOpen(true)} className="md:hidden p-1">
                            <MenuIcon className="w-6 h-6 text-gray-700"/>
                        </button>
                        <div className="text-2xl font-bold text-gray-800 tracking-wider">LOGO</div>
                    </div>
                    
                    {/* RESPONSIVE: Hide desktop navigation on mobile */}
                    <nav className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
                        {navItems.map(item => (
                            <a key={item.name} href="#" className="flex items-center space-x-1.5 hover:text-[#E53E3E]">
                                <span>{item.name}</span>
                                {item.dropdown && <ChevronDownIcon className="w-4 h-4 text-gray-500" />}
                            </a>
                        ))}
                    </nav>

                    {/* RESPONSIVE: Hide desktop auth buttons on mobile */}
                    <div className="hidden md:flex items-center space-x-3">
                        <button className="px-5 py-2 text-[#f48282] border border-[#f48282] rounded-md hover:bg-pink-50 text-sm font-semibold transition-colors">LOGIN</button>
                        <button className="px-5 py-2 bg-[#f48282] text-white rounded-md hover:bg-[#ef6363] text-sm font-semibold transition-colors">REGISTER</button>
                    </div>
                </div>
            </div>

            {/* --- RESPONSIVE: Mobile Navigation Drawer --- */}
            <div className={`fixed inset-0 z-50 transition-transform transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
                {/* Overlay */}
                <div onClick={() => setIsMenuOpen(false)} className="fixed inset-0 bg-black/40"></div>
                
                {/* Menu Panel */}
                <div className="relative w-72 max-w-[80vw] h-full bg-[#c49a9a] text-white flex flex-col">
                    <div className="p-4 flex justify-end">
                        <button onClick={() => setIsMenuOpen(false)}>
                            <XIcon className="w-6 h-6"/>
                        </button>
                    </div>
                    <nav className="flex flex-col text-lg p-4 space-y-4">
                        {mobileNavItems.map(item => (
                             <a key={item} href="#" className="p-2 hover:bg-white/10 rounded-md">{item}</a>
                        ))}
                    </nav>
                    <div className="mt-auto p-4 border-t border-white/20">
                         <a href="#" className="block text-center w-full p-3 bg-white/90 text-[#ae6c6c] font-bold rounded-md">
                            Login / Signup
                         </a>
                    </div>
                </div>
            </div>
        </header>
    );
};


const Header = () => {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
    </>
  )
}

export default Header;

