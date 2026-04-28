import Link from 'next/link';
import { SiteShell } from '@/components/site-shell';
import { HeroShowcase } from '@/components/hero-showcase';
import { ProductCard } from '@/components/product-card';
import { loadCategories, loadProducts } from '@/lib/storefront';

export default async function HomePage() {
  const [categories, featuredProducts] = await Promise.all([loadCategories(), loadProducts()]);

  return (
    <SiteShell>
      <section className="container hero-layout">
        <div className="hero-copy stagger">
          <span className="eyebrow">Next.js storefront · Django API powered</span>
          <h1 className="hero-title">
            Shopping that feels like a <span className="hero-accent">fashion film</span>.
          </h1>
          <p className="muted">
            StyleMatch is designed as a bold, emotional storefront with motion, layers, and glassy surfaces.
            It keeps the Django backend in the center while the frontend does the storytelling.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" href="/products">
              Explore the collection
            </Link>
            <Link className="btn btn-secondary" href="/checkout">
              Start checkout
            </Link>
          </div>

          <div className="hero-stats">
            <div className="glass stat">
              <strong>120+</strong>
              <span className="muted">curated looks</span>
            </div>
            <div className="glass stat">
              <strong>24h</strong>
              <span className="muted">fast fulfillment cue</span>
            </div>
            <div className="glass stat">
              <strong>4.9</strong>
              <span className="muted">customer rating vibe</span>
            </div>
          </div>
        </div>

        <HeroShowcase />
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Categories</span>
            <h2>Shop by atmosphere</h2>
          </div>
          <p className="muted" style={{ maxWidth: 520 }}>
            Not just categories, but different style worlds. Each one gets its own visual tone.
          </p>
        </div>
        <div className="info-grid stagger">
          {categories.map((category) => (
            <div key={category.id} className="info-card glass">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{category.name}</h3>
                <span className="pill">{category.productCount} items</span>
              </div>
              <p className="muted" style={{ lineHeight: 1.7 }}>
                Explore a curated lane for {category.slug.replace('-', ' ')} with mood-driven visuals and quick filters.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Statement pieces with motion</h2>
          </div>
          <p className="muted" style={{ maxWidth: 520 }}>
            Product cards are intentionally editorial, not standard marketplace tiles.
          </p>
        </div>
        <div className="product-grid stagger">
          {featuredProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}