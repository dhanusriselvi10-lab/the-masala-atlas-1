import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Heart, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product, ProductCategory } from '../types';
import { useCart } from '../context/CartContext';
import { searchProducts } from '../utils/productSearch';
import { IngredientExplorer } from '../components/IngredientExplorer';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';

type CategoryFilter = 'All' | ProductCategory;
type SortOption = 'default' | 'price-asc' | 'price-desc';

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Biryani Masalas',
  'Coastal & Curry Masalas',
  'Regional Specials',
];

export function Shop() {
  const { wishlistIds } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (searchParams.get('category') as CategoryFilter) || 'All';
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState<CategoryFilter>(
    CATEGORY_FILTERS.includes(initialCategory) ? initialCategory : 'All'
  );
  const [wishlistOnly, setWishlistOnly] = useState(searchParams.get('wishlist') === '1');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [exploringProduct, setExploringProduct] = useState<Product | null>(null);

  useEffect(() => {
    document.title = 'Shop All Masalas — THE MASALA ATLAS';
  }, []);

  useEffect(() => {
    const paramCat = (searchParams.get('category') as CategoryFilter) || 'All';
    const paramQ = searchParams.get('q') || '';
    const paramWishlist = searchParams.get('wishlist') === '1';
    if (CATEGORY_FILTERS.includes(paramCat)) {
      setCategory(paramCat);
    }
    setQuery(paramQ);
    setWishlistOnly(paramWishlist);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = searchProducts(PRODUCTS, query);
    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (wishlistOnly) {
      list = list.filter((p) => wishlistIds.includes(p.id));
    }
    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [query, category, wishlistOnly, wishlistIds, sortBy]);

  const handleReset = () => {
    setQuery('');
    setCategory('All');
    setWishlistOnly(false);
    setSortBy('default');
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#193B2B]/12">
            <SectionHeading
              kicker="THE MASALA ATLAS · Complete Collection"
              title="Shop Authentic Indian Masala Pouches"
              subtitle="Browse all eight colour-coded stand-up masala pouches in 100g and 200g pack sizes. Hover cards for 3D depth or click Explore Ingredients to watch each blend's spices come alive."
            />
            <p className="text-sm font-medium text-[#5E7059] tabular-nums whitespace-nowrap">
              Showing {filteredProducts.length} of {PRODUCTS.length} blends
            </p>
          </div>
        </Reveal>

        {/* Search, Category Filter, Wishlist & Price Sort Toolbar */}
        <div className="mt-8 bg-white rounded-2xl border border-[#193B2B]/12 p-4 sm:p-5 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#5E7059] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search Products"
                placeholder="Search Chicken Biryani, Donne, Fish Masala, Andhra, Pepper..."
                className="w-full pl-10 pr-10 py-3 rounded-lg bg-[#F7F1E5]/70 border border-[#193B2B]/20 text-sm text-[#25251F] placeholder:text-[#5E7059] focus:outline-none focus:border-[#193B2B]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search text"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[#5E7059] hover:text-[#193B2B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setWishlistOnly((w) => !w)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  wishlistOnly
                    ? 'bg-[#9D352A] text-white border-[#9D352A]'
                    : 'bg-[#F7F1E5]/70 text-[#25251F] border-[#193B2B]/15 hover:border-[#9D352A]/50'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlistOnly ? 'fill-current' : 'text-[#9D352A]'}`} />
                <span>Saved ({wishlistIds.length})</span>
              </button>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#5E7059]" />
                <label htmlFor="shop-sort" className="text-xs font-medium text-[#5E7059] sr-only">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3.5 py-2.5 rounded-lg bg-[#F7F1E5]/70 border border-[#193B2B]/20 text-sm text-[#25251F] focus:outline-none focus:border-[#193B2B] cursor-pointer"
                >
                  <option value="default">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter blends by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_FILTERS.map((catOption) => {
              const active = category === catOption;
              return (
                <button
                  key={catOption}
                  type="button"
                  onClick={() => {
                    setCategory(catOption);
                    if (catOption === 'All') {
                      setSearchParams({}, { replace: true });
                    } else {
                      setSearchParams({ category: catOption }, { replace: true });
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#193B2B] text-[#F7F1E5]'
                      : 'bg-[#F7F1E5]/70 text-[#25251F]/80 border border-[#193B2B]/12 hover:bg-[#E8DEC9]'
                  }`}
                >
                  {catOption === 'All' ? 'All 8 Masalas' : catOption}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid or Helpful Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onExploreIngredients={setExploringProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 py-14 px-6 rounded-2xl bg-white border border-[#193B2B]/12 text-center max-w-xl mx-auto shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D352A]">
              No products found
            </p>
            <h2 className="mt-2 font-serif-display text-2xl font-semibold text-[#193B2B]">
              No masala pouches match your selection
            </h2>
            <p className="mt-2 text-sm text-[#25251F]/75">
              Try searching for &ldquo;Chicken Biryani&rdquo;, &ldquo;Donne&rdquo;, &ldquo;Fish Masala&rdquo;, or &ldquo;Andhra&rdquo;, or reset filters to browse all blends.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Animated Ingredient Exploration Modal */}
      {exploringProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Animated ingredients inside ${exploringProduct.name}`}
          onClick={() => setExploringProduct(null)}
          className="fixed inset-0 z-50 bg-[#25251F]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl my-auto"
          >
            <IngredientExplorer
              product={exploringProduct}
              isModal
              onClose={() => setExploringProduct(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
