import { getCategories, getProducts } from './api';
import { categories as fallbackCategories, featuredProducts as fallbackProducts } from './mock-data';
import { Category, Product } from './types';

function normalizeProduct(item: Partial<Product> & Record<string, unknown>): Product {
  const category = item.category as Record<string, unknown> | string | undefined;
  const primaryImage = item.primary_image ?? item.primaryImage ?? item.image;
  const rawCategoryId = typeof category === 'object' && category !== null && 'id' in category ? category.id : undefined;

  return {
    id: Number(item.id ?? Math.random() * 100000),
    name: String(item.name ?? 'Untitled product'),
    slug: String(item.slug ?? String(item.name ?? 'product').toLowerCase().replace(/\s+/g, '-')),
    price: String(item.price ?? '$0'),
    image: typeof primaryImage === 'string' ? primaryImage : undefined,
    categoryId: rawCategoryId !== undefined ? Number(rawCategoryId) : undefined,
    category:
      typeof category === 'string'
        ? category
        : typeof category === 'object' && category !== null && 'name' in category
          ? String(category.name)
          : undefined,
    inStock: Boolean(item.inStock ?? item.is_active ?? true),
    isActive: Boolean(item.is_active ?? true),
    isFeatured: Boolean(item.is_featured ?? false),
    gender: typeof item.gender === 'string' ? item.gender : undefined,
    season: typeof item.season === 'string' ? item.season : undefined,
    style: typeof item.style === 'string' ? item.style : undefined,
    baseColor: typeof item.base_color === 'string' ? item.base_color : undefined,
    material: typeof item.material === 'string' ? item.material : undefined,
    rating: Number(item.rating ?? 4.8),
    description: String(item.description ?? 'A carefully styled product with a premium feel.'),
  };
}

function normalizeCategory(item: Partial<Category> & Record<string, unknown>): Category {
  return {
    id: Number(item.id ?? Math.random() * 100000),
    name: String(item.name ?? 'Collection'),
    slug: String(item.slug ?? String(item.name ?? 'collection').toLowerCase().replace(/\s+/g, '-')),
    productCount: Number(item.productCount ?? item.product_count ?? 0),
  };
}

export async function loadCategories(): Promise<Category[]> {
  try {
    const items = await getCategories();
    return items.map((item) => normalizeCategory(item as Partial<Category> & Record<string, unknown>));
  } catch {
    return fallbackCategories;
  }
}

export async function loadProducts(): Promise<Product[]> {
  try {
    const items = await getProducts();
    const normalized = items.map((item) => normalizeProduct(item as Partial<Product> & Record<string, unknown>));
    return normalized.length > 0 ? normalized : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}