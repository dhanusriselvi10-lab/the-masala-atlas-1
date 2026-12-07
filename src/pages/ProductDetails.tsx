import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { useCart } from '../context/CartContext';
import { IngredientExplorer } from '../components/IngredientExplorer';
import { ProductCard } from '../components/ProductCard';
import { SmartImage } from '../components/SmartImage';

type ShowcaseMode = 'pouch' | 'ingredients' | 'dish';

export function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, isWishlisted, toggleWishlist } = useCart();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug),
    [slug]
  );

  const recommendedRecipe = useMemo(
    () => (product ? RECIPES.find((r) => r.recommendedProductSlug === product.slug) : undefined),
    [product]
  );

  const [selectedSize, setSelectedSize] = useState<'100g' | '200g'>('100g');
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<ShowcaseMode>('pouch');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.defaultPackSize);
      setQuantity(1);
      setViewMode('pouch');
      setIsZoomed(false);
      document.title = `${product.name} — THE MASALA ATLAS`;
    } else {
      document.title = 'Product Not Found — THE MASALA ATLAS';
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif-display text-3xl font-semibold text-[#193B2B]">
          Masala packet not found
        </h1>
        <p className="mt-3 text-sm text-[#25251F]/75">
          The product you requested may have moved. Browse all eight blends in our spice storefront.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </Link>
      </div>
    );
  }

  const activePack =
    product.packOptions.find((opt) => opt.size === selectedSize) || product.packOptions[0];

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 3);

  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart(product, activePack.size, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handlePointerMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#193B2B] hover:text-[#9D352A] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all masala blends</span>
        </Link>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Showcase: Zoomable Pouch, Animated Ingredients, Dish Pairing */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            {viewMode === 'ingredients' ? (
              <IngredientExplorer
                product={product}
                onClose={() => setViewMode('pouch')}
              />
            ) : (
              <div
                onMouseMove={handlePointerMoveZoom}
                onMouseLeave={() => setIsZoomed(false)}
                className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#ECE2CF] border border-[#193B2B]/15 shadow-sm group"
              >
                <div
                  onClick={() => {
                    if (viewMode === 'pouch') {
                      setViewMode('ingredients');
                    }
                  }}
                  role={viewMode === 'pouch' ? 'button' : undefined}
                  tabIndex={viewMode === 'pouch' ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (viewMode === 'pouch' && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setViewMode('ingredients');
                    }
                  }}
                  aria-label={
                    viewMode === 'pouch'
                      ? `Click to animate ingredients inside ${product.name}`
                      : undefined
                  }
                  className={`w-full h-full ${viewMode === 'pouch' ? 'cursor-pointer' : ''}`}
                >
                  <img
                    src={viewMode === 'pouch' ? product.image : product.dishImage}
                    alt={
                      viewMode === 'pouch'
                        ? `${product.name} resealable pouch`
                        : `Dish cooked with ${product.name}`
                    }
                    referrerPolicy="no-referrer"
                    style={
                      isZoomed
                        ? {
                            transform: 'scale(1.65)',
                            transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                          }
                        : undefined
                    }
                    className="w-full h-full object-cover transition-transform duration-300 ease-out"
                  />
                </div>

                {/* Zoom Toggle & Click-to-Animate Prompt */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((z) => !z);
                  }}
                  aria-label={isZoomed ? 'Reset image zoom' : 'Zoom in on packaging'}
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#193B2B]/90 text-[#F7F1E5] text-xs font-medium backdrop-blur-sm border border-[#C49A45]/40 hover:bg-[#193B2B] cursor-pointer"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5 text-[#C49A45]" />
                      <span>Reset Zoom</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5 text-[#C49A45]" />
                      <span>Zoom</span>
                    </>
                  )}
                </button>

                {viewMode === 'pouch' && !isZoomed && (
                  <button
                    type="button"
                    onClick={() => setViewMode('ingredients')}
                    className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#193B2B]/92 text-[#F7F1E5] text-xs font-semibold backdrop-blur-sm border border-[#C49A45]/50 shadow-md hover:bg-[#193B2B] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C49A45]" />
                    <span>Click Pouch to Explore Animated Ingredients</span>
                  </button>
                )}
              </div>
            )}

            {/* Thumbnail Switcher Bar (Diaspora / Luxury PDP inspired) */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => {
                  setViewMode('pouch');
                  setIsZoomed(false);
                }}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  viewMode === 'pouch'
                    ? 'bg-[#193B2B] text-[#F7F1E5] border-[#193B2B] shadow-sm'
                    : 'bg-white text-[#25251F] border-[#193B2B]/15 hover:border-[#C49A45]'
                }`}
              >
                <div className="w-11 h-9 rounded-md overflow-hidden shrink-0 bg-[#ECE2CF]">
                  <SmartImage src={product.image} alt="Pouch thumbnail" className="w-full h-full" />
                </div>
                <span className="text-xs font-medium leading-tight">Retail Pouch</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setViewMode('ingredients');
                  setIsZoomed(false);
                }}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  viewMode === 'ingredients'
                    ? 'bg-[#193B2B] text-[#F7F1E5] border-[#193B2B] shadow-sm'
                    : 'bg-white text-[#25251F] border-[#193B2B]/15 hover:border-[#C49A45]'
                }`}
              >
                <div className="w-11 h-9 rounded-md bg-[#25251F] text-[#C49A45] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium leading-tight">Explore Ingredients</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setViewMode('dish');
                  setIsZoomed(false);
                }}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  viewMode === 'dish'
                    ? 'bg-[#193B2B] text-[#F7F1E5] border-[#193B2B] shadow-sm'
                    : 'bg-white text-[#25251F] border-[#193B2B]/15 hover:border-[#C49A45]'
                }`}
              >
                <div className="w-11 h-9 rounded-md overflow-hidden shrink-0 bg-[#ECE2CF]">
                  <SmartImage src={product.dishImage} alt="Culinary dish pairing" className="w-full h-full" />
                </div>
                <span className="text-xs font-medium leading-tight">Dish Pairing</span>
              </button>
            </div>
          </div>

          {/* Right Purchase, Pack Size & Culinary Information Module */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#193B2B]/12 p-6 sm:p-8 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9D352A]">
                THE MASALA ATLAS · {product.category} · {product.region}
              </p>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  wishlisted
                    ? 'bg-[#9D352A] text-white border-[#9D352A]'
                    : 'bg-[#F7F1E5] text-[#25251F] border-[#193B2B]/15 hover:border-[#9D352A]'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-current' : ''}`} />
                <span>{wishlisted ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            <h1 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#193B2B] leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-[#193B2B] tabular-nums">
                ₹{activePack.price}
              </span>
              <span className="text-xs text-[#5E7059]">
                Demonstration Price ({activePack.size} resealable pouch)
              </span>
            </div>

            <p className="mt-5 text-base text-[#25251F]/80 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-6 py-4 border-y border-[#193B2B]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#5E7059]">Aroma Notes</p>
                <p className="mt-1 font-medium text-[#25251F]">{product.aromaNotes}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.08em] text-[#5E7059]">Spice Intensity</p>
                <p className="mt-1 font-medium text-[#9D352A]">{product.heatLevel} Heat Profile</p>
              </div>
            </div>

            {/* 100g & 200g Pack Size Selector */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7059]">
                Select Demonstration Pack Size
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-3 max-w-md">
                {product.packOptions.map((option) => {
                  const selected = option.size === activePack.size;
                  return (
                    <button
                      key={option.size}
                      type="button"
                      onClick={() => setSelectedSize(option.size)}
                      className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all tabular-nums cursor-pointer border ${
                        selected
                          ? 'bg-[#193B2B] text-[#F7F1E5] border-[#193B2B] shadow-sm'
                          : 'bg-[#F7F1E5] text-[#25251F] border-[#193B2B]/15 hover:border-[#C49A45]'
                      }`}
                    >
                      {option.size} — ₹{option.price}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper & Add to Cart */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <div className="inline-flex items-center justify-between border border-[#193B2B]/20 rounded-lg bg-[#F7F1E5]/70 px-2 h-12 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#193B2B] hover:bg-[#E8DEC9] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold tabular-nums text-[#193B2B]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#193B2B] hover:bg-[#E8DEC9] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  justAdded
                    ? 'bg-[#C49A45] text-[#193B2B]'
                    : 'bg-[#193B2B] text-[#F7F1E5] hover:bg-[#132C20] active:scale-[0.99]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Shopping Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#C49A45]" />
                    <span className="tabular-nums">
                      Add to Cart — ₹{activePack.price * quantity}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Recommended Dishes */}
            <div className="mt-7 pt-6 border-t border-[#193B2B]/10">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="w-4 h-4 text-[#9D352A]" />
                <h2 className="font-serif-display text-lg font-semibold text-[#193B2B]">
                  Recommended Dishes
                </h2>
              </div>
              <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[#25251F]/85">
                {product.recommendedDishes.map((dish) => (
                  <li key={dish} className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C49A45] shrink-0" />
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Ingredient Exploration Prompt + Demonstration List */}
            <div className="mt-6 pt-6 border-t border-[#193B2B]/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif-display text-lg font-semibold text-[#193B2B]">
                    Key Spice Ingredients (Demonstration)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5E7059]">
                    Illustrative ingredient notes for demonstration purposes only.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode('ingredients')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F7F1E5] border border-[#C49A45]/60 text-xs font-semibold text-[#193B2B] hover:bg-[#ECE2CF] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>Animate Ingredients</span>
                </button>
              </div>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#25251F]/85">
                {product.sampleIngredients.map((ing) => (
                  <li key={ing} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9D352A] shrink-0" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {recommendedRecipe && (
              <div className="mt-6 p-4 rounded-xl bg-[#F7F1E5] border border-[#193B2B]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] font-semibold text-[#9D352A]">
                    Paired Demonstration Recipe
                  </p>
                  <p className="mt-0.5 font-serif-display text-base font-semibold text-[#193B2B]">
                    {recommendedRecipe.title}
                  </p>
                  <p className="text-xs text-[#25251F]/75">
                    Prep: {recommendedRecipe.prepTime} · Cook: {recommendedRecipe.cookTime}
                  </p>
                </div>
                <Link
                  to={`/recipes#${recommendedRecipe.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-xs font-medium hover:bg-[#132C20] transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#C49A45]" />
                  <span>View Recipe</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-12 border-t border-[#193B2B]/12">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#193B2B]">
            Complementary Masala Pouches
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
