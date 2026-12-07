import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, REGIONS } from '../data/products';
import { useCart } from '../context/CartContext';
import { searchProducts } from '../utils/productSearch';
import { BrandMark } from './BrandMark';
import { SmartImage } from './SmartImage';

export function Navbar() {
  const { totalQuantity, wishlistIds, cartPulse, addToCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [accountNoteOpen, setAccountNoteOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'shop' | 'explore' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [resultsOpen, setResultsOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [isCartAnimating, setIsCartAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mobileInputRef = useRef<HTMLInputElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setResultsOpen(false);
    setAccountNoteOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (mobileSearchOpen) {
      mobileInputRef.current?.focus();
    }
  }, [mobileSearchOpen]);

  useEffect(() => {
    if (cartPulse === 0) return;
    setIsCartAnimating(true);
    const timer = window.setTimeout(() => setIsCartAnimating(false), 450);
    return () => window.clearTimeout(timer);
  }, [cartPulse]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setResultsOpen(false);
        setAccountNoteOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const matchedProducts = useMemo(
    () => searchProducts(PRODUCTS, searchQuery),
    [searchQuery]
  );

  const handleClearSearch = () => {
    setSearchQuery('');
    setResultsOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setResultsOpen(false);
    setMobileSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const handleQuickAdd = (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    addToCart(product, product.defaultPackSize, 1);
    setJustAddedId(productId);
    window.setTimeout(() => setJustAddedId(null), 1200);
  };

  const showLivePanel = (resultsOpen || mobileSearchOpen) && searchQuery.trim().length > 0;

  return (
    <header
      ref={containerRef}
      className="sticky top-0 z-40 bg-[#F7F1E5]/95 backdrop-blur-md border-b border-[#193B2B]/14 shadow-[0_2px_14px_-6px_rgba(25,59,43,0.08)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-3 lg:gap-5">
          {/* Brand Logo */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[#193B2B] whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#193B2B] rounded"
          >
            <BrandMark className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-serif-display text-sm sm:text-base xl:text-lg font-bold tracking-[0.06em] text-[#193B2B]">
              THE MASALA ATLAS
            </span>
          </Link>

          {/* Desktop Navigation with Shop & Explore India Dropdowns */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                  isActive ? 'text-[#193B2B]' : 'text-[#25251F]/80 hover:text-[#193B2B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49A45] origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>

            {/* Shop Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('shop')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `relative py-1 inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    isActive ? 'text-[#193B2B]' : 'text-[#25251F]/80 hover:text-[#193B2B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Shop</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === 'shop' ? 'rotate-180 text-[#C49A45]' : ''
                      }`}
                    />
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49A45] origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>

              {openDropdown === 'shop' && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="bg-white rounded-xl border border-[#193B2B]/15 shadow-xl p-2">
                    <Link
                      to="/shop"
                      className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#193B2B] hover:bg-[#F7F1E5] transition-colors"
                    >
                      All 8 Masala Blends
                    </Link>
                    <div className="my-1 border-t border-[#193B2B]/10" />
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.title}
                        to={`/shop?category=${encodeURIComponent(cat.title)}`}
                        className="block px-3.5 py-2 rounded-lg text-sm text-[#25251F]/85 hover:bg-[#F7F1E5] hover:text-[#193B2B] transition-colors"
                      >
                        {cat.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Explore India Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('explore')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/explore-india"
                className={({ isActive }) =>
                  `relative py-1 inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    isActive ? 'text-[#193B2B]' : 'text-[#25251F]/80 hover:text-[#193B2B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>Explore India</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        openDropdown === 'explore' ? 'rotate-180 text-[#C49A45]' : ''
                      }`}
                    />
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49A45] origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>

              {openDropdown === 'explore' && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div className="bg-white rounded-xl border border-[#193B2B]/15 shadow-xl p-2">
                    <Link
                      to="/explore-india"
                      className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-[#193B2B] hover:bg-[#F7F1E5] transition-colors"
                    >
                      All Regional Guides
                    </Link>
                    <div className="my-1 border-t border-[#193B2B]/10" />
                    {REGIONS.map((region) => (
                      <Link
                        key={region.id}
                        to={`/explore-india#${region.id}`}
                        className="block px-3.5 py-2 rounded-lg text-sm text-[#25251F]/85 hover:bg-[#F7F1E5] hover:text-[#193B2B] transition-colors"
                      >
                        {region.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {[
              { to: '/recipes', label: 'Recipes' },
              { to: '/about', label: 'About Us' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 group ${
                    isActive ? 'text-[#193B2B]' : 'text-[#25251F]/80 hover:text-[#193B2B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C49A45] origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2 shrink-0 relative">
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-48 xl:w-60">
              <Search className="w-4 h-4 text-[#5E7059] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setResultsOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setResultsOpen(true);
                  setAccountNoteOpen(false);
                }}
                aria-label="Search masala products"
                placeholder="Search masalas..."
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-[#193B2B]/20 text-xs sm:text-sm text-[#25251F] placeholder:text-[#5E7059] focus:outline-none focus:border-[#193B2B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-[#5E7059] hover:text-[#193B2B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={() => {
                setMobileSearchOpen((prev) => !prev);
                setAccountNoteOpen(false);
              }}
              aria-label="Toggle product search"
              aria-expanded={mobileSearchOpen}
              className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#193B2B] hover:bg-[#E8DEC9]/70 transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setAccountNoteOpen((prev) => !prev);
                setResultsOpen(false);
              }}
              aria-label="Guest profile and saved spices"
              aria-expanded={accountNoteOpen}
              className="hidden sm:inline-flex relative w-10 h-10 items-center justify-center rounded-lg text-[#193B2B] hover:bg-[#E8DEC9]/70 transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" />
              {wishlistIds.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#9D352A]" />
              )}
            </button>

            <Link
              to="/cart"
              aria-label={`Shopping bag with ${totalQuantity} items`}
              className={`relative inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#193B2B] text-[#F7F1E5] hover:bg-[#132C20] transition-all duration-200 whitespace-nowrap shrink-0 ${
                isCartAnimating ? 'scale-105 ring-2 ring-[#C49A45]' : ''
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#C49A45]" />
              <span className="text-xs font-semibold tabular-nums">{totalQuantity}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#193B2B] hover:bg-[#E8DEC9]/70 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {accountNoteOpen && (
              <div className="absolute right-0 top-12 w-72 bg-white border border-[#193B2B]/15 rounded-xl p-4 shadow-xl z-50">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#9D352A]">
                  Guest Pantry Session
                </p>
                <p className="mt-1.5 text-sm text-[#25251F]/85 leading-relaxed">
                  No account sign-in is required. Your bag and saved wishlist are stored locally in this browser.
                </p>
                <div className="mt-3 pt-3 border-t border-[#193B2B]/10 flex items-center justify-between text-xs">
                  <Link
                    to="/shop?wishlist=1"
                    className="inline-flex items-center gap-1 font-medium text-[#9D352A] hover:underline"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>Wishlist ({wishlistIds.length})</span>
                  </Link>
                  <Link to="/cart" className="font-medium text-[#193B2B] hover:underline">
                    View Bag ({totalQuantity})
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <form onSubmit={handleSearchSubmit} className="md:hidden pb-3 pt-1 border-t border-[#193B2B]/10">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#5E7059] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={mobileInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setResultsOpen(true);
                }}
                aria-label="Search masalas on mobile"
                placeholder="Search Chicken Biryani, Fish, Andhra..."
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white border border-[#193B2B]/20 text-sm text-[#25251F] placeholder:text-[#5E7059] focus:outline-none focus:border-[#193B2B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="Clear mobile search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded text-[#5E7059] hover:text-[#193B2B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        )}

        {/* Instant Live Search Results Dropdown */}
        {showLivePanel && (
          <div
            role="region"
            aria-label="Live product search results"
            className="pb-4 pt-2 border-t border-[#193B2B]/10"
          >
            <div className="bg-white rounded-xl border border-[#193B2B]/15 shadow-xl max-h-[70vh] overflow-y-auto p-4">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#193B2B]/10">
                <p className="text-xs font-medium text-[#5E7059] tabular-nums">
                  {matchedProducts.length > 0
                    ? `${matchedProducts.length} matching ${
                        matchedProducts.length === 1 ? 'product' : 'products'
                      } for "${searchQuery.trim()}"`
                    : `Results for "${searchQuery.trim()}"`}
                </p>
                <div className="flex items-center gap-3">
                  <Link
                    to={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                    onClick={() => {
                      setResultsOpen(false);
                      setMobileSearchOpen(false);
                    }}
                    className="text-xs font-semibold text-[#9D352A] hover:underline"
                  >
                    Open in Shop
                  </Link>
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="text-xs font-medium text-[#193B2B] hover:underline cursor-pointer"
                  >
                    Clear search
                  </button>
                </div>
              </div>

              {matchedProducts.length > 0 ? (
                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {matchedProducts.map((product) => {
                    const added = justAddedId === product.id;
                    return (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => {
                          setResultsOpen(false);
                          setMobileSearchOpen(false);
                        }}
                        className="group flex items-center gap-3.5 p-2.5 rounded-xl border border-[#193B2B]/10 hover:border-[#193B2B]/30 hover:bg-[#F7F1E5]/60 transition-colors"
                      >
                        <div className="w-20 h-16 rounded-lg overflow-hidden bg-[#ECE2CF] shrink-0">
                          <SmartImage
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full"
                            label={product.name}
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="font-serif-display text-sm sm:text-base font-semibold text-[#193B2B] truncate">
                              {product.name}
                            </h4>
                            <span className="text-sm font-bold text-[#193B2B] tabular-nums shrink-0">
                              ₹{product.price}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#25251F]/75 line-clamp-1">
                            {product.shortDescription}
                          </p>
                          <div className="mt-2 flex items-center justify-between gap-2">
                            <span className="text-[11px] text-[#5E7059]">
                              {product.category} · 100g / 200g
                            </span>
                            <button
                              type="button"
                              onClick={(e) => handleQuickAdd(e, product.id)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                added
                                  ? 'bg-[#C49A45] text-[#193B2B]'
                                  : 'bg-[#193B2B] text-[#F7F1E5] hover:bg-[#132C20]'
                              }`}
                            >
                              {added ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3 h-3" />
                                  <span>Add to Cart</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <p className="font-serif-display text-lg font-semibold text-[#193B2B]">
                    No products found
                  </p>
                  <p className="mt-1 text-xs text-[#25251F]/75">
                    Try searching for &ldquo;Chicken Biryani&rdquo;, &ldquo;Donne&rdquo;, &ldquo;Fish Masala&rdquo;, or &ldquo;Andhra&rdquo;.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-[#F7F1E5] border-t border-[#193B2B]/10 ${
          mobileOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
          {[
            { to: '/', label: 'Home' },
            { to: '/shop', label: 'Shop All Masalas' },
            { to: '/explore-india', label: 'Explore India' },
            { to: '/recipes', label: 'Recipes' },
            { to: '/about', label: 'About Us' },
            { to: '/contact', label: 'Contact' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#193B2B] text-[#F7F1E5]'
                    : 'text-[#25251F] hover:bg-[#E8DEC9]/70'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
