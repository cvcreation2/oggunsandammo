import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import TacticalAi from './components/TacticalAi';
import WeaponCustomizer from './components/WeaponCustomizer';
import { Page, Product, SortOption, CartItem } from './types';
import { PRODUCTS, CATEGORIES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All Products');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  
  // Theme State (Default to false = Light Mode based on prompt request)
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // Filtering & Sorting State
  const [sortBy, setSortBy] = useState<SortOption>('NAME');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [filterTags, setFilterTags] = useState<string[]>([]);
  
  const shopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Update body class for global styles
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const subtotal = cart.reduce((acc, item) => acc + (item.finalPrice || item.salePrice || item.price), 0);
  const cryptoDiscountedTotal = subtotal * 0.85;

  const scrollToShop = () => {
    if (currentPage !== Page.Home) {
      setCurrentPage(Page.Home);
      setTimeout(() => shopRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      shopRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: Product, options?: any, finalPrice?: number) => {
    const newItem: CartItem = {
        ...product,
        quantity: 1,
        selectedOptions: options,
        finalPrice: finalPrice
    };
    setCart([...cart, newItem]);
    setSelectedProduct(null);
    setIsCustomizing(false);
    setShowCartDrawer(true);
  };

  const handleBuyNow = (product: Product) => {
      handleAddToCart(product);
      setShowCartDrawer(false);
      setCurrentPage(Page.Checkout);
      window.scrollTo(0,0);
  };

  const renderStars = (rating: number, size: string = "text-[10px]") => (
    <div className={`flex items-center gap-0.5 text-[#D4AF37] ${size}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <i key={i} className={`fas fa-star ${i < Math.floor(rating) ? 'opacity-100' : 'opacity-20'}`}></i>
      ))}
      <span className="ml-2 text-gray-500 font-bold uppercase tracking-tighter text-[9px]">{rating.toFixed(1)} / 5.0</span>
    </div>
  );

  const getFilteredProducts = () => {
    let result = activeCategory === 'All Products' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
    
    // Price Filter
    result = result.filter(p => {
        const pPrice = p.salePrice || p.price;
        return pPrice >= priceRange[0] && pPrice <= priceRange[1];
    });

    // Rating Filter
    if (minRating > 0) {
        result = result.filter(p => p.rating >= minRating);
    }

    // Tag Filter
    if (filterTags.length > 0) {
        result = result.filter(p => filterTags.includes(p.tag || ''));
    }

    // Sorting
    result.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        switch (sortBy) {
            case 'PRICE_ASC': return priceA - priceB;
            case 'PRICE_DESC': return priceB - priceA;
            case 'RATING': return b.rating - a.rating;
            default: return a.name.localeCompare(b.name);
        }
    });

    return result;
  };

  const getCategoryCount = (category: string) => {
    if (category === 'All Products') return PRODUCTS.length;
    return PRODUCTS.filter(p => p.category === category).length;
  };

  const handleConfirmPayment = () => {
    // Redirect to BitPay as requested
    window.open('https://www.bitpay.com/buy-crypto', '_blank');
  };

  // Dynamic Class Helpers
  const textPrimary = isDarkMode ? 'text-white' : 'text-black';
  const textSecondary = 'text-gray-500';
  const bgPanel = isDarkMode ? 'bg-black/40' : 'bg-white shadow-xl border border-gray-200';
  const inputBg = isDarkMode ? 'bg-black/50 border-gray-800' : 'bg-gray-50 border-gray-300';
  const heroOverlay = isDarkMode ? 'bg-black/70' : 'bg-white/40';

  const renderContent = () => {
    // --- SINGLE PRODUCT VIEW (HOME/SHOP) ---
    if (selectedProduct) {
      // If we are in customization mode (which should only happen via Custom Gun Page now, but keeping safe logic)
      if (isCustomizing) {
        return (
            <WeaponCustomizer 
                product={selectedProduct} 
                onAddToCart={handleAddToCart}
                onBack={() => { setIsCustomizing(false); setSelectedProduct(null); }} 
                isDarkMode={isDarkMode}
            />
        );
      }

      return (
        <div className="max-w-7xl mx-auto px-4 py-12 animate-fade-in pb-32">
          <button onClick={() => setSelectedProduct(null)} className="text-[#D4AF37] font-black text-[10px] uppercase mb-12 flex items-center tracking-widest hover:text-red-500 transition-colors">
            <i className="fas fa-arrow-left mr-2"></i> BACK TO SHOP
          </button>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            <div className={`hud-border ${bgPanel} p-10 flex items-center justify-center relative overflow-hidden group`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <img src={selectedProduct.image} className="max-w-full h-auto object-contain shadow-2xl relative z-10" alt={selectedProduct.name} />
            </div>
            <div className="space-y-10">
              <div className="space-y-4">
                <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.3em] px-2 py-1 border border-[#D4AF37] inline-block">{selectedProduct.tag || 'STANDARD ISSUE'}</span>
                <h2 className={`text-4xl md:text-6xl font-black italic gold-gradient leading-none tracking-tighter uppercase`}>{selectedProduct.name}</h2>
                <div className="flex items-center gap-6">
                   <div className={`text-3xl font-black ${textPrimary} italic`}>${(selectedProduct.salePrice || selectedProduct.price).toLocaleString()}</div>
                   {renderStars(selectedProduct.rating, "text-sm")}
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className={`${textPrimary} text-xs font-black uppercase tracking-widest border-b border-[#D4AF37]/30 pb-2`}>Mission Brief (Description)</h4>
                <p className={`${textSecondary} text-sm leading-relaxed font-medium whitespace-pre-line`}>
                  {selectedProduct.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {/* On Home/Shop Product View, only Buy Now is available per request */}
                <button 
                  onClick={() => handleBuyNow(selectedProduct)} 
                  className="flex-grow hud-border bg-[#D4AF37] text-black font-black py-5 uppercase text-xs tracking-widest hover:brightness-110 transition-all"
                >
                  BUY NOW
                </button>
                 <button 
                  onClick={() => handleAddToCart(selectedProduct)} 
                  className={`flex-grow hud-border border-[#D4AF37] ${textPrimary} font-black py-5 uppercase text-xs tracking-widest hover:bg-[#D4AF37]/10 transition-all`}
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* REVIEWS SECTION */}
          <div className="max-w-4xl mx-auto border-t border-[#D4AF37]/20 pt-12">
             <h3 className={`text-3xl font-black italic ${textPrimary} uppercase tracking-tighter mb-8`}><span className="text-[#D4AF37]">OPERATOR LOGS</span> // REVIEWS</h3>
             <div className="space-y-6">
                {selectedProduct.reviews?.map((review, i) => (
                    <div key={i} className={`${isDarkMode ? 'bg-white/5' : 'bg-gray-50'} p-6 border-l-2 border-[#D4AF37]`}>
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-black font-black text-xs">
                                    {review.user.substring(0,2).toUpperCase()}
                                </div>
                                <div>
                                    <p className={`${textPrimary} text-xs font-black uppercase tracking-widest`}>{review.user}</p>
                                    <p className="text-gray-500 text-[9px] font-bold">{review.date} {review.verified && <span className="text-green-500 ml-2"><i className="fas fa-check-circle"></i> VERIFIED PURCHASE</span>}</p>
                                </div>
                            </div>
                            {renderStars(review.rating)}
                        </div>
                        <p className={`${textSecondary} text-sm italic`}>"{review.comment}"</p>
                    </div>
                ))}
                {(!selectedProduct.reviews || selectedProduct.reviews.length === 0) && (
                    <p className="text-gray-500 italic">No field reports submitted yet.</p>
                )}
             </div>
          </div>
        </div>
      );
    }

    switch (currentPage) {
      case Page.Home:
      case Page.Shop:
        const featured = PRODUCTS.slice(0, 5);
        const filteredProducts = getFilteredProducts();
        
        return (
          <div className="space-y-0">
            {currentPage === Page.Home && (
              <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-black">
                <div className="absolute inset-0 z-0">
                  <div className={`absolute inset-0 ${heroOverlay} z-10`}></div>
                  <img src="https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover grayscale opacity-40 animate-pulse" alt="hero" />
                </div>
                <div className="relative z-20 text-center px-4 max-w-6xl space-y-6">
                  <h1 className="text-[15vw] md:text-[12rem] font-black italic gold-gradient leading-[0.8] tracking-tighter uppercase drop-shadow-[0_0_50px_rgba(212,175,55,0.3)]">
                    O.G <span className={isDarkMode ? "text-white" : "text-black"}>BULLETS</span>
                  </h1>
                  <p className="text-sm md:text-xl text-[#D4AF37] font-bold uppercase tracking-[0.5em] pt-6 bg-black/50 inline-block px-4 py-2 backdrop-blur">
                    Elite Weaponry // Unrivaled Precision // Secure Procurement
                  </p>
                  <div className="flex flex-col md:flex-row gap-4 justify-center pt-10">
                    <button onClick={scrollToShop} className="hud-border bg-[#D4AF37] text-black font-black px-12 py-5 uppercase tracking-widest text-xs glitch-hover">SHOP NOW</button>
                    <button onClick={() => setCurrentPage(Page.HowToPay)} className="hud-border border-[#D4AF37] text-[#D4AF37] bg-black/50 font-black px-12 py-5 uppercase tracking-widest text-xs hover:bg-[#D4AF37]/10 transition-all">Payment Protocols</button>
                  </div>
                </div>
              </div>
            )}

            <div ref={shopRef} className="max-w-[1600px] mx-auto px-4 py-20 scroll-mt-20">
              {currentPage === Page.Home && (
                <div className="mb-24 space-y-10">
                  <div className="border-b border-[#D4AF37]/30 pb-4">
                    <h2 className="text-4xl font-black italic gold-gradient uppercase tracking-tighter">FEATURED PRODUCTS //</h2>
                    <p className="text-[10px] text-gray-500 font-black uppercase">Elite Tier Selection</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {featured.map(p => (
                      <div key={`featured-${p.id}`} className={`group hud-border ${bgPanel} p-4 flex flex-col h-full cursor-pointer`} onClick={() => setSelectedProduct(p)}>
                        <div className="aspect-square flex items-center justify-center p-4 mb-4 relative">
                          <img src={p.image} className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform" alt={p.name} />
                          <div className="absolute top-0 left-0 bg-[#D4AF37] text-black text-[8px] font-black px-2 py-0.5">FEATURED</div>
                        </div>
                        <h4 className={`text-[11px] font-black ${textPrimary} uppercase italic mb-1 line-clamp-1`}>{p.name}</h4>
                        <p className="text-[#D4AF37] font-black text-xs mb-4">${(p.salePrice || p.price).toLocaleString()}</p>
                        <div className="mt-auto space-y-2">
                           {/* Per request: Replace customizer button with Buy Now */}
                           <button onClick={(e) => {e.stopPropagation(); handleBuyNow(p);}} className="w-full bg-[#D4AF37] text-black text-[9px] font-black py-2 uppercase tracking-widest hover:brightness-110">BUY NOW</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col lg:flex-row gap-8">
                {/* Enhanced Sidebar / Filters */}
                <aside className="w-full lg:w-72 flex-shrink-0 space-y-10">
                  <div className="space-y-6">
                    <h3 className={`${textPrimary} font-black italic text-lg border-b border-[#D4AF37]/20 pb-2`}>OPERATIONAL FILTERS //</h3>
                    
                    {/* Category List */}
                    <div className="space-y-1 pb-6 border-b border-gray-700/20">
                      {CATEGORIES.map(cat => (
                        <button key={cat} onClick={() => setActiveCategory(cat)} className={`w-full text-left px-3 py-2 text-[10px] font-black uppercase tracking-widest transition-all relative flex justify-between items-center ${activeCategory === cat ? 'bg-[#D4AF37] text-black' : `${textSecondary} hover:${textPrimary} hover:bg-[#D4AF37]/10`}`}>
                          <span>{cat}</span>
                          <span className={`text-[9px] font-bold ${activeCategory === cat ? 'text-black/60' : 'text-gray-400'}`}>[{getCategoryCount(cat)}]</span>
                        </button>
                      ))}
                    </div>

                    {/* Price Range */}
                    <div className="space-y-3 pb-6 border-b border-gray-700/20">
                        <p className="text-[9px] text-[#D4AF37] font-black uppercase">Budget Cap</p>
                        <div className="flex gap-2">
                            <button onClick={() => setPriceRange([0, 500])} className={`flex-1 py-2 border text-[9px] font-bold ${priceRange[1] === 500 ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-gray-800 text-gray-500'}`}>Low</button>
                            <button onClick={() => setPriceRange([0, 5000])} className={`flex-1 py-2 border text-[9px] font-bold ${priceRange[1] === 5000 ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-gray-800 text-gray-500'}`}>Mid</button>
                            <button onClick={() => setPriceRange([0, 100000])} className={`flex-1 py-2 border text-[9px] font-bold ${priceRange[1] === 100000 ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-gray-800 text-gray-500'}`}>High</button>
                        </div>
                    </div>

                    {/* Rating Filter */}
                    <div className="space-y-3 pb-6 border-b border-gray-700/20">
                         <p className="text-[9px] text-[#D4AF37] font-black uppercase">Min. Performance</p>
                         <div className="space-y-2">
                             {[5, 4, 3].map(stars => (
                                 <button 
                                    key={stars}
                                    onClick={() => setMinRating(prev => prev === stars ? 0 : stars)}
                                    className={`w-full flex items-center justify-between text-[10px] p-2 border ${minRating === stars ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-transparent hover:bg-[#D4AF37]/10'}`}
                                 >
                                     <div className="flex text-[#D4AF37]">
                                         {Array.from({length: stars}).map((_,i) => <i key={i} className="fas fa-star"></i>)}
                                         <span className="ml-2 text-gray-500 font-bold">& Up</span>
                                     </div>
                                 </button>
                             ))}
                         </div>
                    </div>

                    {/* Tags */}
                    <div className="space-y-3">
                        <p className="text-[9px] text-[#D4AF37] font-black uppercase">Spec Tags</p>
                        <div className="flex flex-wrap gap-2">
                            {['24K', 'PRESTIGE', 'TACTICAL', 'CUSTOM'].map(tag => (
                                <button 
                                    key={tag} 
                                    onClick={() => setFilterTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag])}
                                    className={`px-3 py-1 border text-[8px] font-black uppercase transition-all ${filterTags.includes(tag) ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'border-gray-800 text-gray-500 hover:border-[#D4AF37]'}`}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                  </div>
                </aside>

                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                     <div>
                        <h2 className={`text-4xl font-black italic ${textPrimary} uppercase tracking-tighter`}>{activeCategory} //</h2>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">{filteredProducts.length} Units available for deployment</p>
                     </div>
                     <div className="flex gap-2">
                        <select 
                            value={sortBy} 
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className={`${isDarkMode ? 'bg-black text-gray-400' : 'bg-white text-gray-600'} border border-gray-800 text-[10px] font-black uppercase px-4 py-2 focus:outline-none focus:border-[#D4AF37]`}
                        >
                            <option value="NAME">Sort: Name (A-Z)</option>
                            <option value="PRICE_ASC">Sort: Price (Low-High)</option>
                            <option value="PRICE_DESC">Sort: Price (High-Low)</option>
                            <option value="RATING">Sort: Rating</option>
                        </select>
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                    {filteredProducts.map(p => (
                      <div key={p.id} className="group cursor-pointer flex flex-col h-full" onClick={() => setSelectedProduct(p)}>
                        <div className={`hud-border ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-gray-50'} aspect-[4/3] flex items-center justify-center p-8 overflow-hidden relative`}>
                          {p.isCustomizable && (
                             <div className="absolute top-0 right-0 bg-blue-900/80 text-blue-200 text-[8px] font-black px-2 py-1 z-10 backdrop-blur">CUSTOMIZABLE</div>
                          )}
                          <img src={p.image} className="max-w-full max-h-full object-contain transform group-hover:scale-110 transition-transform duration-700" alt={p.name} />
                        </div>
                        <div className="mt-4 space-y-2 flex-grow">
                          <div className="flex justify-between">
                            <p className="text-[#D4AF37] text-[9px] font-black uppercase tracking-[0.2em]">{p.category}</p>
                            {p.tag && <span className="text-gray-600 text-[8px] font-black uppercase border border-gray-800 px-1">{p.tag}</span>}
                          </div>
                          <h4 className={`text-sm font-black ${textPrimary} uppercase italic tracking-tight leading-tight group-hover:text-[#D4AF37] transition-colors`}>{p.name}</h4>
                          <div className="flex justify-between items-center pt-1">
                            {renderStars(p.rating)}
                            <p className={`${textPrimary} font-black text-xs italic`}>${(p.salePrice || p.price).toLocaleString()}</p>
                          </div>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row gap-2">
                           {/* Per request: Replace customizer button with Buy Now */}
                          <button onClick={(e) => {e.stopPropagation(); handleBuyNow(p);}} className="flex-grow bg-[#D4AF37] text-black text-[9px] font-black py-3 uppercase tracking-widest hover:brightness-110">BUY NOW</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      // --- CUSTOM GUN PAGE (NEW) ---
      case Page.Customizer:
        const customizableProducts = PRODUCTS.filter(p => p.isCustomizable);
        return (
          <div className="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
             <div className="text-center mb-16">
                <h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase tracking-tighter">CUSTOM ARMORY</h2>
                <p className="text-[#D4AF37] font-bold uppercase tracking-[0.3em]">Select base platform for modification</p>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {customizableProducts.map(p => (
                   <div key={p.id} className={`hud-border ${bgPanel} p-8 flex flex-col group cursor-pointer`} onClick={() => { setSelectedProduct(p); setIsCustomizing(true); }}>
                      <div className="aspect-[4/3] flex items-center justify-center mb-6 relative">
                         <img src={p.image} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" alt={p.name} />
                         <div className="absolute bottom-0 right-0">
                            <i className="fas fa-cog text-4xl text-[#D4AF37] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity"></i>
                         </div>
                      </div>
                      <h3 className={`text-2xl font-black italic ${textPrimary} uppercase`}>{p.name}</h3>
                      <p className="text-[#D4AF37] font-bold text-xs uppercase mb-4">Base Price: ${(p.salePrice || p.price).toLocaleString()}</p>
                      <button className="mt-auto w-full bg-[#D4AF37] text-black font-black py-4 uppercase text-xs tracking-widest hover:brightness-110">
                        <i className="fas fa-tools mr-2"></i> CONFIGURE
                      </button>
                   </div>
                ))}
             </div>
          </div>
        );

      // --- CHECKOUT PAGE (UPDATED) ---
      case Page.Checkout:
          return (
              <div className="max-w-5xl mx-auto px-4 py-16 animate-fade-in">
                  <div className="text-center mb-16">
                    <h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase tracking-tighter">SECURE CHECKOUT</h2>
                    <p className="text-[#D4AF37] font-bold uppercase tracking-[0.3em]">Encrypted Transaction Protocol</p>
                  </div>

                  <div className={`grid grid-cols-1 md:grid-cols-12 gap-12 ${bgPanel} p-8 border-t-4 border-[#D4AF37]`}>
                      {/* Left: Forms (Shipping) + Payment Below */}
                      <div className="md:col-span-7 space-y-12">
                          <div className="space-y-8">
                              <h3 className={`text-2xl font-black ${textPrimary} italic uppercase border-b border-[#D4AF37]/30 pb-2`}>1. Drop Coordinates</h3>
                              <div className="grid grid-cols-2 gap-4">
                                  <input type="text" placeholder="First Name" className={`${inputBg} p-4 text-xs font-bold ${textPrimary} uppercase focus:border-[#D4AF37] outline-none`} />
                                  <input type="text" placeholder="Last Name" className={`${inputBg} p-4 text-xs font-bold ${textPrimary} uppercase focus:border-[#D4AF37] outline-none`} />
                                  <input type="text" placeholder="Address Line 1" className={`col-span-2 ${inputBg} p-4 text-xs font-bold ${textPrimary} uppercase focus:border-[#D4AF37] outline-none`} />
                                  <input type="text" placeholder="City" className={`${inputBg} p-4 text-xs font-bold ${textPrimary} uppercase focus:border-[#D4AF37] outline-none`} />
                                  <input type="text" placeholder="Zip Code" className={`${inputBg} p-4 text-xs font-bold ${textPrimary} uppercase focus:border-[#D4AF37] outline-none`} />
                              </div>
                          </div>

                          {/* Payment Below Form */}
                          <div className="space-y-6 pt-8 border-t border-[#D4AF37]/10">
                              <h3 className={`text-2xl font-black ${textPrimary} italic uppercase border-b border-[#D4AF37]/30 pb-2`}>2. Payment</h3>
                              
                              <p className={`${textPrimary} font-bold uppercase text-sm`}>Copy Wallet Address</p>
                              
                              <div className="bg-[#111] p-4 border border-red-500/50 text-center">
                                  <code className="text-[#FF0000] font-black text-sm md:text-lg break-all select-all font-mono">
                                      bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                                  </code>
                              </div>

                              <div className="flex justify-center py-4">
                                  <img 
                                      src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" 
                                      alt="Payment QR" 
                                      className="w-48 h-48 border-4 border-white p-2 bg-white" 
                                  />
                              </div>

                              <button 
                                onClick={handleConfirmPayment}
                                className="w-full bg-[#D4AF37] text-black font-black py-6 text-xl uppercase tracking-[0.2em] hover:brightness-110 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] animate-pulse"
                              >
                                  CONFIRM PAYMENT
                              </button>
                          </div>
                      </div>

                      {/* Right: Payment Instructions / Guides */}
                      <div className="md:col-span-5 space-y-8">
                          <h3 className={`text-2xl font-black ${textPrimary} italic uppercase border-b border-[#D4AF37]/30 pb-2`}>Payment Guide</h3>
                          
                          <div className="space-y-8">
                              {/* Bitcoin Guide */}
                              <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                     <h4 className={`${textPrimary} font-bold uppercase text-xs`}>*Choose Bitcoin (BTC)</h4>
                                  </div>
                                  <p className={`${textSecondary} text-[10px] font-bold`}>Enter the same amount you have from out website</p>
                                  <div className="border border-gray-200 p-2 bg-white">
                                    <img src="https://framerusercontent.com/images/BxglwCrCpt9Tt3zZTzislu1AZOM.svg" alt="BTC Guide" className="w-full h-auto" />
                                  </div>
                              </div>

                              {/* Wallet Guide */}
                              <div className="space-y-2">
                                  <h4 className={`${textPrimary} font-bold uppercase text-xs`}>*Copy the Wallet Address</h4>
                                  <p className={`${textSecondary} text-[10px] font-bold`}>Make sure you copy the correct BTC wallet address</p>
                                  <div className="border border-gray-200 p-2 bg-white">
                                     <img src="https://framerusercontent.com/images/TI7jPU1WYENfHo8u9WfGBilvjQ0.svg" alt="QR Guide" className="w-full h-auto" />
                                  </div>
                              </div>

                              {/* Easy Pay Guide */}
                              <div className="space-y-2">
                                  <h4 className={`${textPrimary} font-bold uppercase text-xs`}>Pay Easily</h4>
                                  <div className="border border-gray-200 p-2 bg-white">
                                    <img src="https://framerusercontent.com/images/aFwVR9F3XUaWHo6DwAo8DCXKpCE.svg" alt="Payment Methods" className="w-full h-auto" />
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          );

      case Page.HowToPay:
        return (
          <div className="max-w-5xl mx-auto px-4 py-20 space-y-16 animate-fade-in">
            <h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase text-center tracking-tighter">HOW TO PAY</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className={`hud-border ${bgPanel} p-8 space-y-6`}>
                <h3 className="text-[#D4AF37] text-3xl font-black italic uppercase">1. Cash App</h3>
                <div className={`space-y-4 text-sm font-bold uppercase ${textSecondary}`}>
                  <p>• Open Cash App and enter amount.</p>
                  <p>• Tap Pay and enter the $Cashtag provided.</p>
                  <p>• Include Order Number in the "For" field.</p>
                </div>
                <a href="https://youtu.be/9LpC_5Ke5HE" target="_blank" className="block hud-border overflow-hidden">
                  <img src="https://img.youtube.com/vi/9LpC_5Ke5HE/maxresdefault.jpg" className="w-full grayscale hover:grayscale-0" alt="Guide" />
                </a>
              </div>
              <div className={`hud-border ${bgPanel} p-8 space-y-6`}>
                <h3 className="text-[#D4AF37] text-3xl font-black italic uppercase">2. Bitcoin</h3>
                <div className={`space-y-4 text-sm font-bold uppercase ${textSecondary}`}>
                  <p>• Select "Pay with Bitcoins" at checkout.</p>
                  <p>• Copy address or scan QR code.</p>
                  <p>• Send exact BTC amount.</p>
                </div>
                <a href="https://youtu.be/jhcYRj3sQaQ" target="_blank" className="block hud-border overflow-hidden">
                  <img src="https://img.youtube.com/vi/jhcYRj3sQaQ/maxresdefault.jpg" className="w-full grayscale hover:grayscale-0" alt="Guide" />
                </a>
              </div>
            </div>
          </div>
        );

      case Page.Bitcoin:
        return (
          <div className="max-w-5xl mx-auto px-4 py-20 space-y-12 animate-fade-in">
            <h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase text-center tracking-tighter">BUY BITCOIN</h2>
            
            <div className={`hud-border ${bgPanel} p-10 space-y-10`}>
              <div className="space-y-6">
                <h3 className="text-[#D4AF37] text-4xl font-black italic uppercase">How can I purchase BTC with Simplex?</h3>
                <p className={`${textSecondary} font-bold uppercase text-sm leading-relaxed`}>
                  Now purchasing BTC and depositing into your Abra wallet is even easier with Simplex. 
                  With certain exceptions (and depending on the terms with your card issuer), this service is available across the globe.
                </p>
                <div className={`${isDarkMode ? 'bg-white/5' : 'bg-gray-100'} border-l-4 border-[#D4AF37] p-6 italic text-gray-400 text-xs`}>
                  <p className="mb-2"><strong>PLEASE NOTE:</strong> While your purchase is immediate, funding your wallet may not be. Your transaction must be confirmed on the blockchain before the funds will reflect in your Abra wallet. Additionally, Simplex has the right to cancel a transaction for any reason. If a transaction is canceled your funds will be refunded to the card you used to purchase BTC with.</p>
                  <p>You must have the latest version of the Abra app to see this option. However, you can also fund your wallet using the Abra website.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <h4 className={`${textPrimary} text-2xl font-black italic uppercase underline`}>Deployment Steps</h4>
                  <ul className="space-y-4 text-sm font-bold uppercase text-[#D4AF37] tracking-tight">
                    <li>1. Open your Abra app to your portfolio view.</li>
                    <li>2. Tap: ‘+Add Money’ (located at the bottom).</li>
                    <li>3. Tap: ‘Visa/Mastercard’.</li>
                    <li>4. Tap: ‘Copy bitcoin (BTC) address’.</li>
                    <li>5. Tap: ‘Buy bitcoin through Simplex’.</li>
                    <li>6. Tap: ‘Continue’ on the landing page.</li>
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="hud-border"><img src="https://glizzybullets.com/wp-content/uploads/2022/12/portfolioscreen.jpg" className="w-full grayscale" alt="App View" /></div>
                  <div className="hud-border"><img src="https://glizzybullets.com/wp-content/uploads/2022/12/Simplex7.jpg" className="w-full grayscale" alt="Checkout" /></div>
                </div>
              </div>
            </div>
          </div>
        );

      case Page.Contact:
        return (
          <div className="max-w-5xl mx-auto px-4 py-24 animate-fade-in text-center">
            <h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase tracking-tighter mb-12">Tactical Comms</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className={`hud-border ${bgPanel} p-10`}><h4 className={`text-2xl font-black uppercase ${textPrimary} mb-2`}>Secure Email</h4><p className="text-xl font-black text-[#D4AF37]">comms@ogbullets.com</p></div>
              <div className={`hud-border ${bgPanel} p-10`}><h4 className={`text-2xl font-black uppercase ${textPrimary} mb-2`}>Direct Line</h4><p className="text-xl font-black text-[#D4AF37]">(772) 207-0558</p></div>
            </div>
          </div>
        );

      case Page.Testimonials:
        const TESTIMONIALS = [
          {name: "Sgt. Miller", text: "OGBullets is the only armory I trust. My 1911 Gold Edition arrived in record time.", rank: "Verified Operator", date: "Jan 02, 2026", rating: 5},
          {name: "Ghost_Walker", text: "The custom AK builds are unmatched. Precision work.", rank: "Field Specialist", date: "Dec 15, 2025", rating: 5},
          {name: "R. Jenkins", text: "Acquired a custom piece last month. The detail in the gold plating is surgical.", rank: "Private Security", date: "Nov 28, 2025", rating: 5},
          {name: "Major T. Brandt", text: "Reliability is my primary concern. Platform cycles perfectly.", rank: "Consultant", date: "Oct 10, 2025", rating: 4},
          {name: "VIP Protection 5", text: "Professional, discrete, and fast. The only way to procure elite assets.", rank: "Liaison", date: "Sept 04, 2025", rating: 5},
          {name: "S. O'Neill", text: "Flawless crypto payment experience.", rank: "Operator", date: "July 22, 2025", rating: 5}
        ];
        return (
          <div className="max-w-5xl mx-auto px-4 py-24 space-y-16 animate-fade-in">
             <div className="text-center"><h2 className="text-6xl md:text-8xl font-black italic gold-gradient uppercase tracking-tighter">Testimonials</h2></div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {TESTIMONIALS.map((t, idx) => (
                 <div key={idx} className={`hud-border ${bgPanel} p-8 space-y-4`}>
                    <div className="flex justify-between items-start"><h4 className="text-[#D4AF37] font-black uppercase">{t.name}</h4><p className="text-[8px] text-gray-600 font-bold">{t.date}</p></div>
                    <p className={`${textSecondary} font-bold italic text-sm`}>"{t.text}"</p>
                    <div className="flex justify-between items-center"><span className="text-[9px] text-gray-400 font-black uppercase">{t.rank}</span>{renderStars(t.rating)}</div>
                 </div>
               ))}
            </div>
          </div>
        );

      default:
        return <div className="p-40 text-center uppercase font-black tracking-widest opacity-20">Accessing tactical module...</div>;
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#050505]' : 'bg-white'} transition-colors duration-300`}>
      {showCartDrawer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[1000] flex justify-end">
          <div className={`w-full md:w-[450px] ${isDarkMode ? 'bg-[#0a0a0a]' : 'bg-white'} border-l border-[#D4AF37]/30 h-full p-8 flex flex-col relative animate-fade-in-right shadow-2xl`}>
            <button onClick={() => setShowCartDrawer(false)} className={`absolute top-6 right-6 ${isDarkMode ? 'text-white/40 hover:text-white' : 'text-black/40 hover:text-black'}`}><i className="fas fa-times text-2xl"></i></button>
            <h3 className="text-3xl font-black gold-gradient italic uppercase tracking-tighter mb-8">CART INVENTORY</h3>
            <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
               {cart.length === 0 ? <p className="text-center py-10 text-gray-500 font-black uppercase">No units assigned.</p> : cart.map((item, idx) => (
                 <div key={idx} className={`flex gap-4 p-4 border ${isDarkMode ? 'border-white/5 bg-black/30' : 'border-gray-200 bg-gray-50'}`}>
                    <img src={item.image} className="w-16 h-16 object-cover border border-[#D4AF37]/20" alt="" />
                    <div className="flex-1">
                        <div className="flex justify-between items-start">
                            <span className={`text-xs font-black ${textPrimary} uppercase leading-tight`}>{item.name}</span>
                            <span className="text-[#D4AF37] text-xs font-bold">${(item.finalPrice || item.salePrice || item.price).toLocaleString()}</span>
                        </div>
                        {item.selectedOptions && (
                            <span className="text-[9px] text-gray-500 uppercase mt-1 block">
                                Custom Build
                            </span>
                        )}
                    </div>
                 </div>
               ))}
            </div>
            {cart.length > 0 && (
              <div className={`space-y-4 pt-6 border-t ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] text-gray-500 uppercase font-black">Estimated Total</p>
                  <p className="text-2xl gold-gradient font-black italic tracking-tighter">${subtotal.toLocaleString()}</p>
                </div>
                <button onClick={() => { setShowCartDrawer(false); setCurrentPage(Page.Checkout); }} className="w-full bg-[#D4AF37] text-black font-black py-4 uppercase text-xs tracking-widest hover:brightness-110">PROCEED TO SECURE CHECKOUT</button>
              </div>
            )}
          </div>
        </div>
      )}
      <Navbar 
        currentPage={currentPage} 
        setPage={(p) => { setSelectedProduct(null); setCurrentPage(p); window.scrollTo(0,0); }} 
        cartCount={cart.length} 
        onCartClick={() => setShowCartDrawer(true)} 
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />
      <main className="min-h-[80vh]">{renderContent()}</main>
      <Footer isDarkMode={isDarkMode} />
      <TacticalAi />
    </div>
  );
};

export default App;