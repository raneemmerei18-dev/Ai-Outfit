import Link from 'next/link';
import { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card soft-card">
      <div className="stagger" style={{ display: 'grid', gap: '0.9rem' }}>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: '100%',
              height: '280px',
              objectFit: 'cover',
              borderRadius: 12,
              backgroundColor: '#f0f0f0',
            }}
          />
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start' }}>
          <div>
            <span className="product-badge">{product.category ?? 'Collection'}</span>
            <h3 style={{ margin: '0.7rem 0 0.2rem', fontSize: '1.2rem', letterSpacing: '-0.03em' }}>
              {product.name}
            </h3>
            <p className="muted" style={{ margin: 0, lineHeight: 1.6 }}>
              {product.description}
            </p>
          </div>
          <strong style={{ color: product.inStock ? 'var(--accent)' : '#ff8c8c' }}>{product.price}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <span className="muted">{product.inStock ? 'In stock' : 'Low stock'}</span>
        <Link className="btn btn-secondary" href={`/products/${product.slug}`}>
          View details
        </Link>
      </div>
    </article>
  );
}