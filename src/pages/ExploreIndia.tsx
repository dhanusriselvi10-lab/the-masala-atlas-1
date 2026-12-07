import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Check, ShoppingBag } from 'lucide-react';
import { PRODUCTS, REGIONS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { useCart } from '../context/CartContext';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';

export function ExploreIndia() {
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Explore India — THE MASALA ATLAS';
  }, []);

  const handleQuickAdd = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    addToCart(product, product.defaultPackSize, 1);
    setAddedId(productId);
    window.setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl pb-10 border-b border-[#193B2B]/12">
            <SectionHeading
              kicker="Regional Culinary Journey · THE MASALA ATLAS"
              title="Five Regions. Countless Traditions."
              subtitle="Explore India’s regional food cultures, popular traditional dishes, suitable THE MASALA ATLAS demonstration spice pouches, and connected step-by-step recipes."
            />
          </div>
        </Reveal>

        <div className="mt-12 space-y-14 sm:space-y-18">
          {REGIONS.map((region, idx) => {
            const reverse = idx % 2 === 1;
            const featuredBlend = PRODUCTS.find((p) => p.slug === region.featuredProductSlug);
            const relatedRecipe = RECIPES.find((r) => r.slug === region.relatedRecipeSlug);
            const isAdded = featuredBlend && addedId === featuredBlend.id;

            return (
              <Reveal key={region.id}>
                <section
                  id={region.id}
                  className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-2xl border border-[#193B2B]/12 p-6 sm:p-8 lg:p-10 shadow-sm"
                >
                  <div
                    className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#ECE2CF]">
                      <SmartImage
                        src={region.image}
                        alt={`${region.name} — ${region.subtitle}`}
                        focusClass={region.imageFocusClass}
                        className="w-full h-full hover:scale-105 transition-transform duration-700"
                        label={region.name}
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9D352A]">
                      {region.subtitle}
                    </p>
                    <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-semibold text-[#193B2B]">
                      {region.name}
                    </h2>
                    <p className="mt-2 font-serif-display italic text-base text-[#5E7059]">
                      {region.tagline}
                    </p>
                    <p className="mt-4 text-base text-[#25251F]/80 leading-relaxed">
                      {region.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-[#193B2B]/10 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7059]">
                          Popular Traditional Dishes
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#193B2B] leading-relaxed">
                          {region.popularDishes.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5E7059]">
                          Signature Spice Notes
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-[#193B2B] leading-relaxed">
                          {region.signatureNotes.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#193B2B]/10 space-y-4">
                      {featuredBlend && (
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#F7F1E5]/80 border border-[#193B2B]/10">
                          <div className="flex items-center gap-3.5">
                            <div className="w-16 h-14 rounded-lg overflow-hidden bg-[#ECE2CF] shrink-0">
                              <SmartImage
                                src={featuredBlend.image}
                                alt={featuredBlend.name}
                                className="w-full h-full"
                                label={featuredBlend.name}
                              />
                            </div>
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9D352A]">
                                Recommended THE MASALA ATLAS Blend
                              </p>
                              <Link
                                to={`/product/${featuredBlend.slug}`}
                                className="mt-0.5 font-serif-display text-base font-semibold text-[#193B2B] hover:text-[#9D352A] transition-colors block"
                              >
                                {featuredBlend.name} ·{' '}
                                <span className="tabular-nums font-sans text-sm">
                                  ₹{featuredBlend.price}
                                </span>{' '}
                                <span className="font-sans text-xs font-normal text-[#5E7059]">
                                  ({featuredBlend.defaultPackSize} Demo)
                                </span>
                              </Link>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <Link
                              to={`/product/${featuredBlend.slug}`}
                              className="px-3.5 py-2 rounded-lg border border-[#193B2B]/20 text-xs font-medium text-[#193B2B] bg-white hover:bg-[#E8DEC9]/50 transition-colors whitespace-nowrap"
                            >
                              Product Details
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(featuredBlend.id)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                isAdded
                                  ? 'bg-[#C49A45] text-[#193B2B]'
                                  : 'bg-[#193B2B] text-[#F7F1E5] hover:bg-[#132C20]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3.5 h-3.5 text-[#C49A45]" />
                                  <span>Add to Cart</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-3">
                        {relatedRecipe && (
                          <Link
                            to={`/recipes#${relatedRecipe.slug}`}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors"
                          >
                            <BookOpen className="w-4 h-4 text-[#C49A45]" />
                            <span>View Recipe: {relatedRecipe.title}</span>
                          </Link>
                        )}
                        <Link
                          to={`/shop?category=${encodeURIComponent(region.featuredCategory)}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#193B2B]/20 text-sm font-medium text-[#193B2B] hover:bg-[#F7F1E5] transition-colors"
                        >
                          <span>Explore {region.featuredCategory}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
