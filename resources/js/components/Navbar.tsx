import React from 'react';
import { Link } from '@inertiajs/react';

const navStyle = {
  backgroundColor: 'rgb(0, 0, 0)',
  borderBottom: '1.5px solid rgb(255, 255, 255)',
  pointerEvents: 'none'
} as React.CSSProperties;

const Navbar = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4" style={navStyle}>
      <a href="#" onClick={scrollToTop} className="flex items-center cursor-pointer pointer-events-auto">
        <img src="/assets/logo.png" alt="TradeTracker Logo" className="w-9 h-9 rounded" />
        <span className="text-xl font-bold">TradeTracker</span>
      </a>
      <div className="hidden md:flex items-center space-x-8 pointer-events-auto">
        <Link href="#" className="text-gray-300 hover:text-white nav-link style">Home</Link>
        <Link href="/about" className="text-gray-300 hover:text-white nav-link">About</Link>
        <Link href="/contact" className="text-gray-300 hover:text-white nav-link">Contact</Link>
      </div>
      <div className="flex items-center space-x-4 pointer-events-auto">
        <button className="px-4 py-2 text-sm border border-gray-600 rounded hover:bg-gray-800 cursor-pointer">
          Start Free Trial
        </button>
        <button className="px-4 py-2 text-sm rounded hover:bg-blue-700 cursor-pointer" style={{backgroundColor: '#1A1AE5'}}>
          Log In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;