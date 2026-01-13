import React, { useState } from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  cartCount: number;
  onCartClick?: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, cartCount, onCartClick, isDarkMode, toggleTheme }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNav = (page: Page) => {
    setPage(page);
    setIsMobileMenuOpen(false);
  };

  const bgColor = isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white';
  const borderColor = isDarkMode ? 'border-[#D4AF37]/30' : 'border-gray-200';
  const textColor = isDarkMode ? 'text-gray-400' : 'text-gray-600';
  const hoverColor = isDarkMode ? 'hover:text-white' : 'hover:text-black';

  return (
    <nav className={`sticky top-0 z-50 ${bgColor} border-b ${borderColor} shadow-2xl transition-colors duration-300`}>
      <div className="bg-[#D4AF37] text-black text-[10px] py-1 px-4 text-center font-black uppercase tracking-[0.3em]">
        CRYPTO PAYMENTS: 15% OFF // FREE FFL TRANSFERS ON ALL GOLD PLATED ORDERS
      </div>
      
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center py-5">
          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-[#D4AF37] text-xl"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>

          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNav(Page.Home)}
          >
            <div className="relative">
               <div className="bg-gradient-to-tr from-[#D4AF37] to-[#fcf6ba] p-2 rounded transform group-hover:scale-110 transition-all duration-500">
                <i className="fas fa-crosshairs text-black text-2xl"></i>
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-black leading-none tracking-tighter italic">
                O.G <span className="gold-gradient">BULLETS</span>
              </h1>
              <p className={`text-[9px] ${textColor} font-bold tracking-widest uppercase`}>Elite Weaponry</p>
            </div>
          </div>

          {/* Desktop Items */}
          <div className="hidden lg:flex items-center space-x-8 text-[11px] font-black uppercase tracking-widest">
            {Object.values(Page).map((page) => (
              <button
                key={page}
                onClick={() => handleNav(page)}
                className={`transition-colors whitespace-nowrap ${currentPage === page ? 'text-[#D4AF37]' : `${textColor} ${hoverColor}`}`}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Right Side Widgets */}
          <div className="flex items-center space-x-6">
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className={`text-xl transition-transform hover:rotate-12 ${isDarkMode ? 'text-white' : 'text-black'}`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            {/* Cart */}
            <div 
              className="relative cursor-pointer group flex items-center space-x-2"
              onClick={onCartClick}
            >
              <div className="relative">
                <i className={`fas fa-shopping-bag text-2xl text-[#D4AF37] group-hover:scale-110 transition-transform`}></i>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full border border-black">
                    {cartCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 top-[84px] ${isDarkMode ? 'bg-black/95' : 'bg-white/95'} transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col p-8 space-y-6">
          {Object.values(Page).map((page) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`text-left text-2xl font-black italic tracking-tighter uppercase ${currentPage === page ? 'text-[#D4AF37]' : isDarkMode ? 'text-white/60' : 'text-black/60'}`}
            >
              {page}
            </button>
          ))}
          <button 
            onClick={toggleTheme} 
            className={`text-left text-lg font-bold uppercase ${isDarkMode ? 'text-white' : 'text-black'}`}
          >
            Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;