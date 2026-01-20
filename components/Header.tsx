import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav h-[52px] md:h-[48px] transition-all duration-300">
      <div className="max-w-[1024px] mx-auto px-4 h-full flex justify-between md:justify-center items-center">
        
        {/* Mobile: Logo Left */}
        <div className="md:hidden text-apple-black font-semibold tracking-tight text-lg">
          DESHIYING
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-between w-full text-[12px] font-medium tracking-wide text-apple-gray">
          <a href="#" className="text-apple-black hover:text-apple-blue transition-colors">
            <span className="font-bold text-base tracking-tight">DESHIYING</span>
          </a>
          <div className="flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.label}
                href={item.href}
                className="hover:text-apple-black transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-apple-black"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`md:hidden absolute top-[52px] left-0 right-0 bg-white/95 backdrop-blur-xl h-screen transition-all duration-300 ease-in-out ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="p-8 flex flex-col space-y-6">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-2xl font-medium text-apple-black border-b border-gray-100 pb-4"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;