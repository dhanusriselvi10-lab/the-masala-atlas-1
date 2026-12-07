import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { PRODUCTS, WHOLE_SPICES_IMAGE } from '../data/products';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { SmartImage } from '../components/SmartImage';

export function About() {
  const featuredPouch = PRODUCTS[0];

  useEffect(() => {
    document.title = 'About Us — THE MASALA ATLAS';
  }, []);

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#193B2B]/12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9D352A]">
                Our Heritage &amp; Philosophy
              </p>
              <h1 className="mt-3 font-serif-display text-4xl sm:text-5xl font-semibold text-[#193B2B] leading-[1.12] [text-wrap:balance]">
                From India’s Kitchens to Every Curious Kitchen.
              </h1>
              <p className="mt-4 font-serif-display italic text-lg text-[#C49A45]">
                Discover India, One Spice at a Time.
              </p>
              <p className="mt-5 text-base text-[#25251F]/80 leading-relaxed">
                THE MASALA ATLAS began as a tribute to the regional spice boxes found in Indian homes—where every state, coastline, and family kitchen holds its own treasured balance of warmth, aroma, and heat.
              </p>
              <p className="mt-4 text-base text-[#25251F]/80 leading-relaxed">
                Rather than flattening India’s diverse cuisines into a single generic curry powder, our curated spice line honours distinct regional identities—from Chicken, Mutton, Donne, and Naati Style Biryani Masalas to coastal Fish Masala and bold Andhra Style Masala.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-[#193B2B]/12 bg-[#ECE2CF]">
                <SmartImage
                  src={WHOLE_SPICES_IMAGE}
                  alt="Assorted whole Indian spices in wooden bowls"
                  loading="eager"
                  className="w-full h-full"
                  label="The Masala Atlas Spice Heritage"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Story, Mission & Vision */}
        <section className="py-16 border-b border-[#193B2B]/12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delayMs={0}>
              <div className="h-full bg-white rounded-2xl border border-[#193B2B]/12 p-7 shadow-sm">
                <Compass className="w-6 h-6 text-[#193B2B]" />
                <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#193B2B]">
                  Our Story
                </h2>
                <p className="mt-3 text-sm text-[#25251F]/80 leading-relaxed">
                  Every pouch in our demonstration catalogue celebrates classic Indian spice craft: sun-cured turmeric rhizomes, fragrant green cardamom, dark-roasted cloves, and stone-milled coriander seeds.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="h-full bg-white rounded-2xl border border-[#193B2B]/12 p-7 shadow-sm">
                <HeartHandshake className="w-6 h-6 text-[#9D352A]" />
                <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#193B2B]">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm text-[#25251F]/80 leading-relaxed">
                  To make authentic-inspired Indian regional cooking approachable, transparent, and joyful—pairing thoughtfully colour-coded pouches with interactive ingredient storytelling and recipes.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="h-full bg-white rounded-2xl border border-[#193B2B]/12 p-7 shadow-sm">
                <Leaf className="w-6 h-6 text-[#C49A45]" />
                <h2 className="mt-4 font-serif-display text-2xl font-semibold text-[#193B2B]">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm text-[#25251F]/80 leading-relaxed">
                  To foster deeper appreciation for regional Indian spice culture while championing refined, purposeful resealable packaging that protects aroma and reduces kitchen clutter.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Brand Philosophy & Packaging Showcase */}
        <section className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#193B2B]/12 bg-[#ECE2CF] shadow-sm">
                <SmartImage
                  src={featuredPouch.image}
                  alt={featuredPouch.name}
                  className="w-full h-full"
                  label={featuredPouch.name}
                />
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7">
              <SectionHeading
                kicker="Brand Philosophy & Quality Approach"
                title="Thoughtful Presentation. Honest Craft."
                subtitle="We design packaging concepts, practical pack weights, and interactive ingredient education with care."
              />

              <div className="mt-6 space-y-4 text-base text-[#25251F]/80 leading-relaxed">
                <p>
                  Our visual identity blends deep forest green, warm brushed gold, and rich regional spice hues across practical 100g and 200g resealable pouches. Rather than making unverified commercial claims, all pricing, pack sizes, and ingredient notes are transparently presented as demonstration content.
                </p>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#193B2B]/12">
                  <ShieldCheck className="w-5 h-5 text-[#193B2B] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#25251F]/85">
                    <strong>Quality Approach:</strong> Every blend profile highlights its regional inspiration, heat intensity, aroma notes, and animated whole-spice breakdown so home cooks know what character each pouch brings.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#193B2B] text-[#F7F1E5] text-sm font-medium hover:bg-[#132C20] transition-colors"
                >
                  <span>Shop All 8 Masalas</span>
                  <ArrowRight className="w-4 h-4 text-[#C49A45]" />
                </Link>
                <Link
                  to="/explore-india"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#193B2B]/20 text-[#193B2B] text-sm font-medium hover:bg-[#E8DEC9]/70 transition-colors"
                >
                  <span>Explore Regional Cuisines</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
