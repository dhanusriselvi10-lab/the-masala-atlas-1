# THE MASALA ATLAS

**Discover India, One Spice at a Time.**

A modern, frontend-only React + TypeScript + Vite e-commerce showcase celebrating India's regional spice blends with photorealistic matte resealable pouch photography, a Flipkart-style promotional hero carousel, interactive animated ingredient exploration, and LocalStorage shopping bag & wishlist persistence.

---

## Features

- **Brand Identity & Colour System**: Deep Forest Green (`#193B2B`), Warm Gold (`#C49A45`), Cream (`#F7F1E5`), Spice Red (`#9D352A`), and Dark Charcoal (`#25251F`), paired with Playfair Display headings and DM Sans body typography.
- **Flipkart-Style Animated Hero Carousel**: Five auto-advancing horizontal-slide promotional banners with hover/focus pause, previous/next controls, pagination dots, and featured pouch spotlights.
- **Eight Core Photorealistic Masala Pouches** (`100g` & `200g` pack sizes):
  1. Chicken Biryani Masala
  2. Mutton Biryani Masala
  3. Donne Biryani Masala
  4. Naati Style Biryani Masala
  5. Fish Masala
  6. Chicken Masala
  7. Mutton Masala
  8. Andhra Style Masala
- **Animated Spice Ingredient Exploration**: Click any product image or **Explore Ingredients** button to animate illustrative whole spices (cardamom, cinnamon, star anise, cloves, bay leaf, coriander, black pepper, red chillies, turmeric, cumin, fenugreek, curry leaves) floating and rotating around the pouch with culinary role descriptions.
- **Interactive Shop, Search, Wishlist & Cart**: Instant live search dropdown, dedicated `/shop` storefront with category filtering, price sorting, 3D tilt hover cards, LocalStorage-persisted wishlist (`masala_atlas_wishlist_v1`) and shopping bag (`masala_atlas_cart_v1`), zoomable Product Details gallery, Explore India regional guide, and connected Recipes journal.

---

## Getting Started in VS Code

### Prerequisites
- **Node.js** 18+ and **npm** 9+

### Installation & Local Development

```bash
npm install
npm run dev
```

The development server runs locally (configured on port `3000`).

### Production Build & Type Check

```bash
npm run lint
npm run build
```

---

## Project Structure

```text
src/
├── assets/images/        # Photorealistic pouch and culinary photography
├── components/           # Navbar, HeroCarousel, ProductCard, IngredientExplorer, BrandMark, Footer
├── context/              # CartContext (cart + wishlist LocalStorage state)
├── data/                 # 8 products, regional profiles, and 6 connected recipes
├── hooks/                # Motion & reduced-motion preference helpers
├── pages/                # Home, Shop, ProductDetails, ExploreIndia, Recipes, About, Contact, Cart
└── utils/                # Multi-token case-insensitive product search
```

> **Demonstration Notice**: All prices, pack sizes, ingredients, and checkout summaries are frontend demonstration sample data. No real payments or personal data are processed or transmitted.
