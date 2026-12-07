import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Leaf,
  Package,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, REGIONS, WHOLE_SPICES_IMAGE } from '../data/products';
import { RECIPES } from '../data/recipes';
import { Product } from '../types';
import { HeroCarousel } from '../components/HeroCarousel';
import { IngredientExplorer } from '../components/IngredientExplorer';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';

const WHY_CHOOSE_US = [
  {
    title: 'Photorealistic Resealable Packaging',
    description:
      'Matte resealable stand-up pouches in rich regional colours displaying THE MASALA ATLAS botanical crest.',
    icon: Package,
  },
  {
    title: 'Regional Flavour Mastery',
    description:
      'Distinct profiles from Hyderabad, Bengaluru, Coastal Malabar, Maharashtra, and Andhra kitchens.',
    icon: Flame,
  },
  {
    title: 'Interactive Ingredient Transparency',
    description:
      'Explore each blend’s demonstration spice notes with animated botanical ingredient breakdowns.',
    icon: Sparkles,
  },
  {
    title: 'Crafted for Everyday Meals',
    description:
      'Convenient 100g & 200g packs built for comforting family curries and festive weekend biryanis.',
    icon: Leaf,
  },
];

export function Home() {
  const [exploringProduct, setExploringProduct] = useState<Product | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  useEffect(() => {
    document.title = 'THE MASALA ATLAS — Discover India, One Spice at a Time';
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!trimmed) {
      setNewsletterError('Please enter your email address.');
      setNewsletterSuccess(false);
      return;
    }
    if (!valid) {
      setNewsletterError('Please enter a valid email address (for example, name@example.com).');
      setNewsletterSuccess(false);
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Flipkart-Style Animated Promotional Hero Carousel */}
      <HeroCarousel />

      {/* 2. Featured Masala Products (All 8 Realistic Retail Pouches) */}
      <section className="py-16 sm:py-20 bg-[#F7F1E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                kicker="THE MASALA ATLAS · Signature Pouches"
                title="Featured Indian Masala Blends"
                subtitle="Explore all eight realistic stand-up spice pouches in 100g and 200g pack sizes. Click Explore Ingredients on any blend to see its aromatic spices come to life."
              />
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Shop &amp; Filter</span>
                <ArrowRight className="w-4 h-4 text-[#C49A45]" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onExploreIngredients={setExploringProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Bestselling Collections */}
      <section className="py-16 sm:py-20 bg-[#ECE2CF]/60 border-y border-[#193B2B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              kicker="Curated Spice Families"
              title="Bestselling Masala Collections"
              subtitle="Grouped by kitchen style—from royal dum biryani blends to tangy coastal curries and fiery Andhra classics."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.title} delayMs={idx * 70}>
                <Link
                  to={`/shop?category=${encodeURIComponent(cat.title)}`}
                  className="group flex flex-col h-full bg-white rounded-2xl border border-[#193B2B]/12 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE2CF]">
                    <SmartImage
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                      label={cat.title}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9D352A]">
                      {cat.sampleProductName}
                    </p>
                    <h3 className="mt-1.5 font-serif-display text-2xl font-semibold text-[#193B2B]">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#25251F]/75 leading-relaxed flex-1">
                      {cat.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#193B2B] group-hover:text-[#9D352A] transition-colors">
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Explore Regional Indian Flavours */}
      <section className="py-16 sm:py-20 bg-[#193B2B] text-[#F7F1E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                light
                kicker="Regional Spice Atlas"
                title="Explore Regional Indian Flavours"
                subtitle="Discover the regional culinary traditions behind every pouch—click any state to view traditional dishes and paired recipes."
              />
              <Link
                to="/explore-india"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C49A45] text-[#193B2B] text-sm font-semibold hover:bg-[#d5ac56] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Regional Guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {REGIONS.map((region, idx) => {
              const paired = PRODUCTS.find((p) => p.slug === region.featuredProductSlug);
              return (
                <Reveal key={region.id} delayMs={idx * 60}>
                  <Link
                    to={`/explore-india#${region.id}`}
                    className="group flex flex-col h-full rounded-xl overflow-hidden bg-[#132C20] border border-[#C49A45]/20 hover:border-[#C49A45]/60 p-5 transition-all duration-300 hover:-translate-y-1"
                  >
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#C49A45]">
                      {region.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#F7F1E5]">
                      {region.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#F7F1E5]/75 leading-relaxed flex-1">
                      {region.tagline}
                    </p>
                    {paired && (
                      <div className="mt-4 pt-3 border-t border-[#F7F1E5]/12 flex items-center justify-between text-xs">
                        <span className="text-[#C49A45] font-medium truncate pr-2">
                          {paired.name}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#F7F1E5] shrink-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    )}
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose The Masala Atlas? */}
      <section className="py-16 sm:py-20 bg-[#F7F1E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              align="center"
              kicker="The Masala Atlas Standard"
              title="Why Choose The Masala Atlas?"
              subtitle="Authentic regional inspiration paired with refined packaging clarity and interactive culinary storytelling."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 70}>
                  <div className="h-full p-6 rounded-xl bg-white border border-[#193B2B]/12 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-[#193B2B] text-[#C49A45] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 font-serif-display text-lg font-semibold text-[#193B2B]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#25251F]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Authentic Recipe Highlights */}
      <section className="py-16 sm:py-20 bg-[#ECE2CF]/55 border-y border-[#193B2B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeading
                kicker="Step-by-Step Culinary Guides"
                title="Authentic Recipe Highlights"
                subtitle="Cook along with six curated recipes crafted around THE MASALA ATLAS biryani, curry, and regional spice blends."
              />
              <Link
                to="/recipes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-[#C49A45]" />
                <span>Open Recipes Journal</span>
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RECIPES.map((recipe, idx) => {
              const pairedBlend = PRODUCTS.find(
                (p) => p.slug === recipe.recommendedProductSlug
              );
              return (
                <Reveal key={recipe.id} delayMs={(idx % 3) * 65}>
                  <article className="group flex flex-col h-full bg-white rounded-xl border border-[#193B2B]/12 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#9D352A] font-semibold">
                          {recipe.region} · {recipe.prepTime}
                        </p>
                        <h3 className="mt-1.5 font-serif-display text-xl font-semibold text-[#193B2B]">
                          {recipe.title}
                        </h3>
                      </div>
                      {pairedBlend && (
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#ECE2CF] shrink-0">
                          <SmartImage
                            src={pairedBlend.image}
                            alt={pairedBlend.name}
                            className="w-full h-full"
                            label={pairedBlend.name}
                          />
                        </div>
                      )}
                    </div>

                    {pairedBlend && (
                      <p className="mt-2 text-xs font-medium text-[#5E7059]">
                        Paired Pouch: {pairedBlend.name}
                      </p>
                    )}

                    <p className="mt-2.5 text-sm text-[#25251F]/75 leading-relaxed flex-1">
                      {recipe.summary}
                    </p>

                    <Link
                      to={`/recipes#${recipe.slug}`}
                      className="mt-4 pt-3 border-t border-[#193B2B]/10 inline-flex items-center gap-1.5 text-sm font-medium text-[#193B2B] hover:text-[#9D352A] transition-colors"
                    >
                      <span>View Recipe</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Brand Story */}
      <section className="py-16 sm:py-20 bg-[#F7F1E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-lg border border-[#193B2B]/12 bg-[#ECE2CF]">
                <SmartImage
                  src={WHOLE_SPICES_IMAGE}
                  alt="Whole Indian spices including cinnamon bark, green cardamom, star anise, cloves, black peppercorns, and turmeric powder in teak bowls"
                  className="w-full h-full hover:scale-[1.03] transition-transform duration-700"
                  label="Whole Spices Heritage"
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <SectionHeading
                kicker="Our Brand Story"
                title="Discover India, One Spice at a Time."
                subtitle="Crafted to honour India's regional spice boxes with honest culinary detail."
              />
              <p className="mt-5 text-base text-[#25251F]/80 leading-relaxed">
                THE MASALA ATLAS brings together whole-spice heritage and contemporary resealable pantry design. Each pouch wears a distinct colour rooted in its culinary region—from deep forest green biryani blends to bold Andhra spice red—so every cook can reach for authentic regional character effortlessly.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors"
                >
                  <span>Read Full Brand Story</span>
                  <ArrowRight className="w-4 h-4 text-[#C49A45]" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9D352A] hover:underline"
                >
                  <span>Browse All 8 Blends</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Newsletter Subscription */}
      <section className="py-16 sm:py-20 bg-[#ECE2CF]/50 border-t border-[#193B2B]/10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-white border border-[#193B2B]/12 p-8 sm:p-12 text-center shadow-sm">
              <SectionHeading
                align="center"
                kicker="Seasonal Spice Notes"
                title="Bring More Flavour to Your Inbox."
                subtitle="Join our demonstration newsletter for regional spice stories, sample recipes, and pantry updates. No email is stored or transmitted."
              />

              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterError) setNewsletterError('');
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg bg-[#F7F1E5]/70 border border-[#193B2B]/20 text-sm text-[#25251F] placeholder:text-[#5E7059] focus:outline-none focus:border-[#193B2B]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Subscribe
                </button>
              </form>

              {newsletterError && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#9D352A]">
                  {newsletterError}
                </p>
              )}

              {newsletterSuccess && (
                <p
                  role="status"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#193B2B]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C49A45]" />
                  <span>
                    Thank you! This demonstration subscription succeeded locally (no data transmitted).
                  </span>
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick Animated Ingredient Explorer Modal */}
      {exploringProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Animated ingredients inside ${exploringProduct.name}`}
          onClick={() => setExploringProduct(null)}
          className="fixed inset-0 z-50 bg-[#25251F]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl my-auto">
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
