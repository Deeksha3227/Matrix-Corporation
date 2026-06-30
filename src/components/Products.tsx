import React, { useState } from 'react';
import { Product, PRODUCTS } from '../data/products';
import { Search, Star, MessageCircle, Info, X, Sliders, CheckCircle2, ChevronRight, HelpCircle, Sparkles, XCircle } from 'lucide-react';

interface ProductsProps {
  initialCategory: string;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onBuyNow: (product: Product) => void;
  activeProduct: Product | null;
  setActiveProduct: (product: Product | null) => void;
}

export default function Products({
  initialCategory,
  searchQuery,
  setSearchQuery,
  onBuyNow,
  activeProduct,
  setActiveProduct
}: ProductsProps) {
  // FILTER STATES
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || '');
  const [maxPrice, setMaxPrice] = useState<number>(75000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('recommended');
  
  // Sync prop category to state
  React.useEffect(() => {
    setSelectedCategory(initialCategory || '');
  }, [initialCategory]);

  // EMI CALC STATES FOR MODAL
  const [emiTenure, setEmiTenure] = useState<number>(9); // Default 9 months

  // Filter products logic
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    const matchesRating = p.rating >= minRating;
    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sort logic
  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Image error state tracker to substitute fallbacks
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>, fallback: string) => {
    e.currentTarget.src = fallback;
  };

  const categories = ["Fans", "Coolers", "Kitchen Appliances", "Home Appliances", "Steamers", "Water Heaters"];

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* BANNER HEADER */}
      <section className="bg-[#0D1B3E] py-12 text-center text-white relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <span className="text-xs font-bold text-yellow-400 uppercase tracking-widest block mb-2">Matrix Catalog</span>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
            Kenstar Product <span className="text-yellow-400">Hub</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-300 max-w-lg mx-auto mt-2">
            Browse our officially authorised range of geysers, air coolers, ceiling fans, and smart kitchen helpers. Filter and enquire instantly.
          </p>
        </div>
      </section>

      {/* FILTER & GRID CONTAINER */}
      <div className="max-w-6xl mx-auto py-12 px-4 md:px-6 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* LEFT FILTER SIDEBAR */}
        <aside className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm self-start h-fit">
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
            <Sliders className="w-4 h-4 text-red-600" />
            <h3 className="font-extrabold text-sm text-[#0D1B3E] uppercase tracking-wider">
              Filter Catalog
            </h3>
          </div>

          {/* Search bar inside sidebar (for mobile accessibility) */}
          <div className="mb-6 lg:hidden relative flex items-center h-10 bg-slate-100 rounded-full px-3 border border-slate-200">
            <input 
              type="text" 
              placeholder="Search appliances..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs w-full outline-none text-[#0D1B3E]"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <h4 className="text-[11px] font-bold text-[#0D1B3E] uppercase tracking-wider mb-3">
              Categories
            </h4>
            <div className="flex flex-col gap-1.5">
              <button 
                onClick={() => setSelectedCategory('')}
                className={`w-full text-left text-xs font-semibold py-2 px-3 rounded-lg transition-colors ${selectedCategory === '' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                All Categories ({PRODUCTS.length})
              </button>
              {categories.map((cat, idx) => {
                const count = PRODUCTS.filter(p => p.category === cat).length;
                return (
                  <button 
                    key={idx}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left text-xs font-semibold py-2 px-3 rounded-lg transition-colors ${selectedCategory === cat ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Price Slider */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-[11px] font-bold text-[#0D1B3E] uppercase tracking-wider">
                Max Price
              </h4>
              <span className="text-xs font-extrabold text-red-600">
                ₹{maxPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <input 
              type="range" 
              min="800" 
              max="75000" 
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
            />
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-2">
              <span>₹800</span>
              <span>₹75,000</span>
            </div>
          </div>

          {/* Star Rating Filter */}
          <div className="mb-6">
            <h4 className="text-[11px] font-bold text-[#0D1B3E] uppercase tracking-wider mb-3">
              Min Rating
            </h4>
            <div className="flex flex-col gap-1.5">
              {[0, 4.5, 4.8].map((rate, idx) => (
                <button
                  key={idx}
                  onClick={() => setMinRating(rate)}
                  className={`w-full text-left text-xs font-semibold py-2 px-3 rounded-lg transition-colors flex items-center gap-1.5 ${minRating === rate ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <Star className={`w-3.5 h-3.5 fill-current ${rate > 0 ? 'text-yellow-500' : 'text-slate-400'}`} />
                  {rate === 0 ? "All Ratings" : `${rate} Stars & above`}
                </button>
              ))}
            </div>
          </div>

          {/* Sort By selector */}
          <div>
            <h4 className="text-[11px] font-bold text-[#0D1B3E] uppercase tracking-wider mb-3">
              Sort Results
            </h4>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 outline-none font-semibold focus:border-red-600"
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </aside>

        {/* RIGHT MAIN PRODUCTS GRID */}
        <main className="lg:col-span-3">
          {/* Top summary row */}
          <div className="flex justify-between items-center bg-white border border-slate-200/60 rounded-xl py-3 px-5 mb-6 shadow-sm">
            <span className="text-xs text-slate-500 font-semibold">
              Showing <span className="font-extrabold text-[#0D1B3E]">{filteredProducts.length}</span> matching Kenstar products
            </span>
            {selectedCategory && (
              <button 
                onClick={() => setSelectedCategory('')}
                className="text-xs text-red-600 hover:text-red-700 font-bold uppercase tracking-wider"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Products Empty State */}
          {filteredProducts.length === 0 && (
            <div className="bg-white border border-slate-200/60 rounded-2xl p-16 text-center shadow-sm">
              <Search className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-extrabold text-[#0D1B3E] text-lg mt-4 mb-2">No Products Found</h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto">
                We couldn't find any Kenstar appliances matching your search. Try resetting the filters or adjusting the price range.
              </p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setMaxPrice(75000);
                  setMinRating(0);
                }}
                className="mt-6 bg-[#0D1B3E] hover:bg-red-600 text-white font-bold text-xs uppercase py-2.5 px-6 rounded-lg transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const emi = Math.round(product.price / 9);
              return (
                <article 
                  key={product.id}
                  className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
                >
                  {/* Image container */}
                  <div className="relative bg-white p-6 flex items-center justify-center h-56 border-b border-slate-100 flex-shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      onError={(e) => handleImageError(e, product.fallbackImage)}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute top-3 right-3 text-[9px] font-bold py-1 px-2.5 rounded-full uppercase tracking-wider ${product.outOfStock ? 'bg-red-600 text-white animate-pulse' : 'bg-red-100 text-red-600'}`}>
                      {product.tag}
                    </div>
                  </div>

                  {/* Body container */}
                  <div className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      {/* Category Label */}
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest block mb-1">
                        {product.category}
                      </span>
                      <h3 
                        onClick={() => setActiveProduct(product)}
                        className="font-bold text-slate-900 text-sm leading-snug mb-3 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        {product.name}
                      </h3>

                      {/* Rating row */}
                      <div className="flex items-center gap-1 mb-3">
                        <div className="flex text-yellow-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3 h-3 fill-current ${i < Math.floor(product.rating) ? '' : 'opacity-30'}`} />
                          ))}
                        </div>
                        <span className="text-[9px] font-bold text-slate-400">
                          {product.reviewsCount}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100">
                      {/* Price Row */}
                      <div className="flex items-baseline gap-1.5 mb-3">
                        <span className="text-base font-extrabold text-[#0D1B3E]">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-slate-400 line-through">
                          ₹{product.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {/* EMI badge */}
                      <div className="text-[10px] text-slate-500 font-semibold mb-4">
                        EMI from <span className="font-extrabold text-slate-800">₹{emi}/mo</span>
                      </div>

                      {/* CTA Buttons */}
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => onBuyNow(product)}
                          className={`text-[10px] font-bold uppercase py-2.5 rounded-md text-center transition-colors cursor-pointer ${product.outOfStock ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100' : 'bg-[#0D1B3E] hover:bg-red-600 text-white'}`}
                        >
                          {product.outOfStock ? 'Restock Info' : 'Enquire'}
                        </button>
                        <button 
                          onClick={() => setActiveProduct(product)}
                          className="bg-slate-100 hover:bg-slate-200 text-[#0D1B3E] text-[10px] font-semibold py-2.5 rounded-md text-center transition-colors cursor-pointer"
                        >
                          Specs & Details
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      </div>

      {/* DYNAMIC PRODUCT DETAILS MODAL */}
      {activeProduct && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col animate-scaleUp">
            
            {/* Close Button */}
            <button 
              onClick={() => {
                setActiveProduct(null);
                setEmiTenure(9); // Reset tenure
              }}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Body Scroll Container */}
            <div className="overflow-y-auto p-6 md:p-10 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                
                {/* Left Product Image Area */}
                <div>
                  <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 flex items-center justify-center h-80 mb-4">
                    <img 
                      src={activeProduct.image} 
                      alt={activeProduct.name}
                      onError={(e) => handleImageError(e, activeProduct.fallbackImage)}
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="bg-red-50 p-4 rounded-xl border border-red-100 text-red-800 text-xs">
                    <h5 className="font-bold flex items-center gap-1.5 mb-1 text-red-900">
                      <Info className="w-3.5 h-3.5" />
                      Authorised Mangalore Supply
                    </h5>
                    <p className="leading-relaxed text-red-700">
                      Every appliance is sourced directly from Kenstar depots. Includes direct dealer GST invoicing, official accessories, and local area warranty coverage.
                    </p>
                  </div>
                </div>

                {/* Right Specifications and EMI Calculator */}
                <div>
                  <span className="text-xs uppercase font-extrabold text-red-600 tracking-wider block mb-1">
                    {activeProduct.category}
                  </span>
                  
                  {activeProduct.outOfStock && (
                    <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 mb-2.5 text-xs font-bold flex items-center gap-2 animate-pulse">
                      <span className="inline-block w-2 h-2 rounded-full bg-red-600" />
                      <span>OUT OF STOCK / SOLD OUT</span>
                    </div>
                  )}

                  <h2 className="font-extrabold text-xl text-[#0D1B3E] mb-3 leading-tight flex items-center gap-2">
                    <span>{activeProduct.name}</span>
                    {activeProduct.outOfStock && (
                      <span className="bg-red-600 text-white text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                        Sold Out
                      </span>
                    )}
                  </h2>

                  {/* Price */}
                  <div className="flex flex-col gap-0.5 mb-6">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-2xl font-extrabold text-slate-900">
                        ₹{activeProduct.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        ₹{activeProduct.mrp.toLocaleString('en-IN')}
                      </span>
                      {activeProduct.offPercentCustom ? (
                        <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded uppercase tracking-wide">
                          {activeProduct.offPercentCustom} Off
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-emerald-500 uppercase tracking-wide">
                          Save ₹{(activeProduct.mrp - activeProduct.price).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Inclusive of all Taxes
                    </span>
                  </div>

                  {/* Custom EMI, Cashbacks, and SKU badge */}
                  {(activeProduct.emiOptionCustom || activeProduct.flatCashback || activeProduct.sku) && (
                    <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 mb-6">
                      <h4 className="text-[10px] font-bold text-[#0D1B3E] uppercase tracking-wider mb-2.5">
                        Exclusive Offers & Identifiers
                      </h4>
                      <div className="space-y-2.5">
                        {activeProduct.emiOptionCustom && (
                          <div className="flex items-start gap-2.5 text-xs text-slate-600">
                            <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase mt-0.5">
                              EMI Option
                            </span>
                            <div>
                              <p className="font-bold text-slate-800">{activeProduct.emiOptionCustom}</p>
                              <p className="text-[10px] text-slate-400">0% EMI on Mokobara UPI / Debit & Credit Cards</p>
                            </div>
                          </div>
                        )}
                        {activeProduct.flatCashback && (
                          <div className="flex items-start gap-2.5 text-xs text-slate-600 border-t border-slate-200/40 pt-2.5">
                            <span className="bg-yellow-100 text-yellow-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase mt-0.5">
                              Cashback
                            </span>
                            <span className="font-semibold text-slate-800">{activeProduct.flatCashback}</span>
                          </div>
                        )}
                        {activeProduct.sku && (
                          <div className="flex items-center gap-2.5 text-[10px] text-slate-400 font-mono border-t border-slate-200/40 pt-2.5">
                            <span className="font-semibold uppercase tracking-wider text-slate-400">SKU Number:</span>
                            <span className="font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">{activeProduct.sku}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-slate-600 text-xs leading-relaxed mb-6">
                    {activeProduct.description}
                  </p>

                  {/* Key Features Bullets */}
                  <div className="mb-6">
                    <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest mb-3">
                      Key Highlights
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {activeProduct.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technical Specs Table */}
                  <div className="mb-8">
                    <h4 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest mb-3">
                      Technical Specifications
                    </h4>
                    <div className="border border-slate-200/60 rounded-xl overflow-hidden text-xs">
                      {Object.entries(activeProduct.specs).map(([key, val], idx) => (
                        <div 
                          key={idx} 
                          className={`grid grid-cols-2 p-3 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'} border-b border-slate-100 last:border-b-0`}
                        >
                          <span className="font-semibold text-slate-500">{key}</span>
                          <span className="font-bold text-slate-800">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* INTERACTIVE EMI CALCULATOR */}
                  <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-5 mb-8">
                    <h4 className="text-[11px] font-extrabold text-[#0D1B3E] uppercase tracking-widest mb-4 flex justify-between items-center">
                      <span>Interactive EMI Planner</span>
                      <span className="text-slate-400 font-normal">Calculated estimate</span>
                    </h4>
                    
                    {/* Down payment display */}
                    <div className="flex justify-between items-center mb-4 text-xs font-semibold text-slate-700">
                      <span>Zero Down Payment Plan</span>
                      <span className="font-extrabold text-emerald-600">₹0 Down</span>
                    </div>

                    {/* Tenure range slider */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
                        <span>Select Tenure Months:</span>
                        <span className="font-extrabold text-red-600">{emiTenure} Months</span>
                      </div>
                      <input 
                        type="range" 
                        min="3" 
                        max="12" 
                        step="3"
                        value={emiTenure}
                        onChange={(e) => setEmiTenure(Number(e.target.value))}
                        className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                      />
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 mt-1">
                        <span>3m</span>
                        <span>6m</span>
                        <span>9m</span>
                        <span>12m</span>
                      </div>
                    </div>

                    {/* EMI Output */}
                    <div className="bg-white p-3 rounded-lg border border-slate-200/60 flex items-center justify-between">
                      <div className="text-xs">
                        <span className="block text-slate-400 font-semibold">Your Monthly EMI:</span>
                        <span className="text-lg font-extrabold text-[#0D1B3E]">
                          ₹{Math.round(activeProduct.price / emiTenure).toLocaleString('en-IN')}/mo
                        </span>
                      </div>
                      <span className="bg-yellow-100 text-slate-900 text-[10px] font-extrabold py-1 px-2.5 rounded uppercase">
                        No Cost EMI
                      </span>
                    </div>
                  </div>

                  {/* Action CTA */}
                  {activeProduct.outOfStock ? (
                    <div className="space-y-3">
                      <button 
                        disabled
                        className="w-full bg-slate-100 text-slate-400 font-bold text-sm uppercase py-4 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed border border-slate-200"
                      >
                        <XCircle className="w-5 h-5 text-slate-400" />
                        Sold Out / Out of Stock
                      </button>
                      <button 
                        onClick={() => onBuyNow(activeProduct)}
                        className="w-full border-2 border-[#0D1B3E] hover:bg-slate-50 text-[#0D1B3E] font-bold text-sm uppercase py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Inquire / Get Restock Alert
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => onBuyNow(activeProduct)}
                      className="w-full bg-[#0D1B3E] hover:bg-red-600 text-white font-bold text-sm uppercase py-4 rounded-xl shadow-lg shadow-[#0D1B3E]/10 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Enquire on WhatsApp
                    </button>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
