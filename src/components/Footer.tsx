import { Link } from 'react-router-dom';
import { Globe, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#193B2B] text-[#F7F1E5] border-t border-[#C49A45]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#F7F1E5]">
              <BrandMark variant="light" className="w-8 h-8" />
              <span className="font-serif-display text-lg font-bold tracking-[0.06em]">
                THE MASALA ATLAS
              </span>
            </Link>
            <p className="mt-3 text-sm text-[#C49A45] font-medium">
              Discover India, One Spice at a Time.
            </p>
            <p className="mt-3 text-sm text-[#F7F1E5]/75 leading-relaxed">
              An editorial Indian spice house celebrating regional culinary traditions, resealable matte packaging, and authentic home cooking.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram (Demo link)"
                className="w-9 h-9 rounded-lg border border-[#F7F1E5]/20 inline-flex items-center justify-center text-[#F7F1E5]/85 hover:border-[#C49A45] hover:text-[#C49A45] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube (Demo link)"
                className="w-9 h-9 rounded-lg border border-[#F7F1E5]/20 inline-flex items-center justify-center text-[#F7F1E5]/85 hover:border-[#C49A45] hover:text-[#C49A45] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#journal"
                onClick={(e) => e.preventDefault()}
                aria-label="Culinary Journal (Demo link)"
                className="w-9 h-9 rounded-lg border border-[#F7F1E5]/20 inline-flex items-center justify-center text-[#F7F1E5]/85 hover:border-[#C49A45] hover:text-[#C49A45] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif-display text-base font-semibold text-[#F7F1E5]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F1E5]/75">
              <li>
                <Link to="/" className="hover:text-[#C49A45] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-[#C49A45] transition-colors">
                  Shop All Masalas
                </Link>
              </li>
              <li>
                <Link to="/explore-india" className="hover:text-[#C49A45] transition-colors">
                  Explore India
                </Link>
              </li>
              <li>
                <Link to="/recipes" className="hover:text-[#C49A45] transition-colors">
                  Culinary Recipes
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C49A45] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C49A45] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-serif-display text-base font-semibold text-[#F7F1E5]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F1E5]/75">
              <li>
                <Link
                  to="/shop?category=Biryani%20Masalas"
                  className="hover:text-[#C49A45] transition-colors"
                >
                  Biryani Masalas
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Coastal%20%26%20Curry%20Masalas"
                  className="hover:text-[#C49A45] transition-colors"
                >
                  Coastal &amp; Curry Masalas
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Regional%20Specials"
                  className="hover:text-[#C49A45] transition-colors"
                >
                  Regional Specials
                </Link>
              </li>
              <li>
                <Link
                  to="/product/andhra-style-masala"
                  className="hover:text-[#C49A45] transition-colors"
                >
                  Andhra Style Masala
                </Link>
              </li>
              <li>
                <Link
                  to="/product/donne-biryani-masala"
                  className="hover:text-[#C49A45] transition-colors"
                >
                  Donne Biryani Masala
                </Link>
              </li>
            </ul>
          </div>

          {/* Demonstration Contact Info */}
          <div>
            <h3 className="font-serif-display text-base font-semibold text-[#F7F1E5]">
              Demonstration Studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F1E5]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C49A45] shrink-0 mt-0.5" />
                <span>42 Spice Route Lane, Indiranagar, Bengaluru 560038 (Demo Address)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C49A45] shrink-0" />
                <span>hello@themasalaatlas.example</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C49A45] shrink-0" />
                <span className="tabular-nums">+91 80 0000 0000 (Demo)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#F7F1E5]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F7F1E5]/65">
          <p>
            © {new Date().getFullYear()} THE MASALA ATLAS. Frontend demonstration project — all prices, pack weights, and ingredients are sample content.
          </p>
          <p className="whitespace-nowrap">No real payments or personal data collected.</p>
        </div>
      </div>
    </footer>
  );
}
