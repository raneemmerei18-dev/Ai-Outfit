import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '@/components/add-to-cart-button';
import { SiteShell } from '@/components/site-shell';
import { loadProducts } from '@/lib/storefront';

export default async function ProductDetailsPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const product = (await loadProducts()).find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="container section">
        <div className="checkout-layout">
          <div className="soft-card" style={{ padding: '1.2rem' }}>
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', minHeight: '32rem', objectFit: 'cover', borderRadius: 28 }}
              />
            ) : (
              <div className="product-media" style={{ minHeight: '32rem', borderRadius: 28 }} />
            )}
          </div>
          <div className="soft-card" style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}>
            <span className="eyebrow">{product.category}</span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.4rem, 4vw, 4rem)' }}>
              {product.name}
            </h1>
            <p className="muted" style={{ lineHeight: 1.8 }}>
              {product.description}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: '1.8rem', color: 'var(--accent)' }}>{product.price}</strong>
              <span className="pill">{product.inStock ? 'In stock' : 'Low stock'}</span>
            </div>
            <div className="hero-actions">
              <AddToCartButton product={product} />
              <Link className="btn btn-secondary" href="/products">
                Back to products
              </Link>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 20 }}>
              <strong>Design note</strong>
              <p className="muted" style={{ marginBottom: 0, lineHeight: 1.7 }}>
                This page is intentionally built as an editorial product spotlight, with enough space and contrast for
                photography, copy, and a premium CTA hierarchy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}