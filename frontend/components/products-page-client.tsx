'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ProductCard } from '@/components/product-card';
import { Product } from '@/lib/types';

export function ProductsPageClient({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const names = new Set<string>();
    products.forEach((product) => {
      if (product.category) {
        names.add(product.category);
      }
    });
    return ['all', ...Array.from(names).sort((a, b) => a.localeCompare(b))];
  }, [products]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchCategory = category === 'all' || (product.category ?? '').toLowerCase() === category.toLowerCase();
      if (!matchCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const haystack = `${product.name} ${product.description} ${product.category ?? ''} ${product.material ?? ''} ${product.baseColor ?? ''}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [products, query, category]);

  return (
    <>
      <section className="container page-header">
        <span className="eyebrow">Products</span>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.8rem)' }}>
          A product grid that feels premium.
        </h1>
        <p className="muted" style={{ maxWidth: 760, lineHeight: 1.8 }}>
          Search and filtering are now fully interactive. Type anything like color, name, category, or material and the
          grid updates instantly.
        </p>
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search products, materials, vibes..."
            aria-label="Search products"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select className="select" aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((name) => (
              <option key={name} value={name}>
                {name === 'all' ? 'All categories' : name}
              </option>
            ))}
          </select>
          <Link className="btn btn-primary" href="/cart">
            View cart
          </Link>
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        {filtered.length === 0 ? (
          <div className="soft-card" style={{ padding: '1.2rem' }}>
            <p className="muted" style={{ margin: 0 }}>No products match your search. Try another keyword.</p>
          </div>
        ) : null}
        <div className="product-grid stagger">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
