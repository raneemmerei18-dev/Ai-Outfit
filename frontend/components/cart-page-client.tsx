'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { readCart, removeFromCart } from '@/lib/cart';
import { CartItem } from '@/lib/types';

export function CartPageClient() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readCart());
  }, []);

  const subtotal = items.reduce((sum, item) => sum + Number(item.price.replace('$', '')) * item.quantity, 0);

  return (
    <section className="container section">
      <div className="page-header">
        <span className="eyebrow">Cart</span>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.8rem)' }}>
          Your selected pieces, staged beautifully.
        </h1>
      </div>

      <div className="checkout-layout">
        <div className="soft-card" style={{ padding: '1.2rem', display: 'grid', gap: '0.9rem' }}>
          {items.length === 0 ? <p className="muted">Your cart is empty. Add a product to see it here.</p> : null}
          {items.map((item) => (
            <div key={`${item.slug ?? item.id}`} className="glass" style={{ padding: '1rem', borderRadius: 22, display: 'flex', gap: '1rem', alignItems: 'start' }}>
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: '100px', height: '120px', objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                />
              ) : null}
              <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start' }}>
                <div>
                  <strong>{item.name}</strong>
                  <p className="muted" style={{ margin: '0.3rem 0 0' }}>
                    Quantity: {item.quantity}
                  </p>
                  <button
                    className="btn btn-secondary"
                    type="button"
                    style={{ marginTop: '0.75rem' }}
                    onClick={() => setItems(removeFromCart(item.slug, item.id))}
                  >
                    Remove
                  </button>
                </div>
                <strong style={{ color: 'var(--accent)' }}>{item.price}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="soft-card" style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}>
          <span className="eyebrow">Summary</span>
          <div style={{ display: 'grid', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="muted">Subtotal</span>
              <strong>${subtotal}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="muted">Shipping</span>
              <strong>Calculated at checkout</strong>
            </div>
          </div>
          <Link className="btn btn-primary" href="/checkout">
            Proceed to checkout
          </Link>
          <Link className="btn btn-secondary" href="/products">
            Keep shopping
          </Link>
        </div>
      </div>
    </section>
  );
}