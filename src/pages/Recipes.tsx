import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Clock, ShoppingBag, Users } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { RECIPES } from '../data/recipes';
import { useCart } from '../context/CartContext';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';

export function Recipes() {
  const { addToCart } = useCart();
  const location = useLocation();
  const [expandedSlug, setExpandedSlug] = useState<string>(RECIPES[0].slug);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Recipes — THE MASALA ATLAS';
    const hashSlug = location.hash.replace('#', '');
    if (hashSlug && RECIPES.some((r) => r.slug === hashSlug)) {
      setExpandedSlug(hashSlug);
      const target = document.getElementById(hashSlug);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [location.hash]);

  const handleQuickAdd = (productSlug: string) => {
    const product = PRODUCTS.find((p) => p.slug === productSlug);
    if (!product) return;
    addToCart(product, product.defaultPackSize, 1);
    setAddedSlug(productSlug);
    window.setTimeout(() => setAddedSlug(null), 1300);
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl pb-10 border-b border-[#193B2B]/12">
            <SectionHeading
              kicker="Demonstration Kitchen Journal · THE MASALA ATLAS"
              title="Step-by-Step Recipes for Every Masala"
              subtitle="Simple, easy-to-follow demonstration recipes showing ingredients, preparation steps, and cooking instructions paired with THE MASALA ATLAS spice pouches."
            />
          </div>
        </Reveal>

        <div className="mt-12 space-y-12 sm:space-y-16">
          {RECIPES.map((recipe, idx) => {
            const recommendedProduct = PRODUCTS.find(
              (p) => p.slug === recipe.recommendedProductSlug
            );
            const isExpanded = expandedSlug === recipe.slug;
            const isJustAdded = recommendedProduct && addedSlug === recommendedProduct.slug;

            return (
              <Reveal key={recipe.id} delayMs={idx * 40}>
                <article
                  id={recipe.slug}
                  className="scroll-mt-24 bg-white rounded-2xl border border-[#193B2B]/12 overflow-hidden shadow-sm"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#ECE2CF] overflow-hidden">
                      <SmartImage
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-full lg:h-full hover:scale-105 transition-transform duration-700"
                        label={recipe.title}
                      />
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9D352A]">
                          {recipe.region} · Demonstration Recipe
                        </p>
                        <h2 className="mt-2 font-serif-display text-3xl font-semibold text-[#193B2B]">
                          {recipe.title}
                        </h2>
                        <p className="mt-3 text-base text-[#25251F]/80 leading-relaxed">
                          {recipe.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#5E7059] font-medium">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-[#193B2B]" />
                            Prep: {recipe.prepTime}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-[#C49A45]" />
                            Cook: {recipe.cookTime}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-4 h-4 text-[#193B2B]" />
                            {recipe.servings}
                          </span>
                        </div>

                        {recommendedProduct && (
                          <div className="mt-5 p-3.5 rounded-xl bg-[#F7F1E5]/80 border border-[#193B2B]/12 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-14 h-12 rounded-lg overflow-hidden bg-[#ECE2CF] shrink-0">
                                <SmartImage
                                  src={recommendedProduct.image}
                                  alt={recommendedProduct.name}
                                  className="w-full h-full"
                                  label={recommendedProduct.name}
                                />
                              </div>
                              <div>
                                <p className="text-[11px] uppercase tracking-[0.1em] text-[#9D352A] font-semibold">
                                  Suitable THE MASALA ATLAS Blend
                                </p>
                                <Link
                                  to={`/product/${recommendedProduct.slug}`}
                                  className="font-serif-display text-base font-semibold text-[#193B2B] hover:text-[#9D352A] transition-colors"
                                >
                                  {recommendedProduct.name}
                                </Link>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleQuickAdd(recommendedProduct.slug)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                isJustAdded
                                  ? 'bg-[#C49A45] text-[#193B2B]'
                                  : 'bg-white text-[#193B2B] border border-[#193B2B]/20 hover:bg-[#ECE2CF]'
                              }`}
                            >
                              {isJustAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                  <span>Add Masala (₹{recommendedProduct.price})</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="mt-7 pt-6 border-t border-[#193B2B]/10 flex flex-wrap items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug((prev) =>
                              prev === recipe.slug ? '' : recipe.slug
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Cooking Steps' : 'View Recipe'}</span>
                          <ArrowRight
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </button>

                        {recommendedProduct && (
                          <Link
                            to={`/product/${recommendedProduct.slug}`}
                            className="text-xs font-medium text-[#193B2B] hover:text-[#9D352A] underline underline-offset-4"
                          >
                            View {recommendedProduct.name} Details
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[#193B2B]/10 bg-[#F7F1E5]/65 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-5">
                        <h3 className="font-serif-display text-xl font-semibold text-[#193B2B]">
                          Required Ingredients (Sample)
                        </h3>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#25251F]/85">
                          {recipe.sampleIngredients.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C49A45] mt-2 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="lg:col-span-7">
                        <h3 className="font-serif-display text-xl font-semibold text-[#193B2B]">
                          Preparation &amp; Cooking Instructions
                        </h3>
                        <ol className="mt-4 space-y-4">
                          {recipe.steps.map((step, stepIdx) => (
                            <li
                              key={step}
                              className="flex items-start gap-3.5 text-sm leading-relaxed text-[#25251F]/85"
                            >
                              <span className="w-6 h-6 rounded-full bg-[#193B2B] text-[#F7F1E5] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                                {stepIdx + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
