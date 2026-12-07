import { Product } from '../types';

export function searchProducts(products: Product[], rawQuery: string): Product[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return products;

  const tokens = query.split(/\s+/).filter(Boolean);

  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.category,
      product.region,
      product.shortDescription,
      product.description,
      product.aromaNotes,
      product.heatLevel,
      ...product.sampleIngredients,
      ...product.recommendedDishes,
      ...product.ingredientShowcase.map((i) => `${i.name} ${i.role}`),
      ...(product.searchKeywords || []),
    ]
      .join(' ')
      .toLowerCase();

    return tokens.every((token) => searchableText.includes(token));
  });
}
