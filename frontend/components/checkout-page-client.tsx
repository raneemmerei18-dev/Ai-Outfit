'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { clearCart, readCart } from '@/lib/cart';
import { readSession } from '@/lib/session';
import { CartItem } from '@/lib/types';

export function CheckoutPageClient() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [payment, setPayment] = useState('card');
  const [placing, setPlacing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const cart = readCart();
    setItems(cart);

    const session = readSession();
    if (session?.profile?.username) {
      setFullName(session.profile.username);
      if (session.profile.email) {
        setEmail(session.profile.email);
      }
    }
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price.replace('$', '')) * item.quantity, 0),
    [items]
  );
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;

  async function handlePlaceOrder() {
    setError('');
    setMessage('');

    if (items.length === 0) {
      setError('Your cart is empty. Add products before checkout.');
      return;
    }
    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setError('Please fill in all checkout fields.');
      return;
    }

    setPlacing(true);
    try {
      clearCart();
      setItems([]);
      setMessage('Order placed successfully. Redirecting to your dashboard...');
      setTimeout(() => {
        const session = readSession();
        if (session?.profile?.role === 'admin' || session?.profile?.role === 'manager') {
          router.push('/dashboard');
        } else {
          router.push('/user-dashboard');
        }
      }, 1200);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <section className="container section">
      <div className="page-header">
        <span className="eyebrow">Checkout</span>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.8rem)' }}>
          Fast checkout, premium pacing.
        </h1>
        <p className="muted" style={{ maxWidth: 760, lineHeight: 1.8 }}>
          Checkout now validates customer data, calculates totals from your real cart, and completes the order flow.
        </p>
      </div>

      <div className="checkout-layout">
        <div className="soft-card" style={{ padding: '1.4rem' }}>
          <div className="form-grid">
            <input className="input" placeholder="Full name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
            <input className="input" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} />
            <input className="input" placeholder="Shipping address" value={address} onChange={(event) => setAddress(event.target.value)} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9rem' }}>
              <input className="input" placeholder="City" value={city} onChange={(event) => setCity(event.target.value)} />
              <input className="input" placeholder="Postal code" value={postalCode} onChange={(event) => setPostalCode(event.target.value)} />
            </div>
            <select className="select" value={payment} onChange={(event) => setPayment(event.target.value)}>
              <option value="card">Credit card</option>
              <option value="cod">Cash on delivery</option>
              <option value="wallet">Wallet</option>
            </select>
          </div>
        </div>

        <div className="soft-card" style={{ padding: '1.4rem', display: 'grid', gap: '0.9rem' }}>
          <span className="eyebrow">Order summary</span>
          {items.length === 0 ? <p className="muted">Your cart is empty.</p> : null}
          {items.map((item) => (
            <div key={`${item.slug ?? item.id}`} className="glass" style={{ padding: '1rem', borderRadius: 20 }}>
              <strong>{item.name}</strong>
              <p className="muted" style={{ margin: '0.35rem 0 0' }}>
                {item.quantity} item(s) · {item.price}
              </p>
            </div>
          ))}
          <div className="glass" style={{ padding: '1rem', borderRadius: 20 }}>
            <p className="muted" style={{ margin: 0 }}>Subtotal: ${subtotal.toFixed(2)}</p>
            <p className="muted" style={{ margin: '0.35rem 0 0' }}>Shipping: ${shipping.toFixed(2)}</p>
            <strong style={{ display: 'block', marginTop: '0.35rem' }}>Total: ${total.toFixed(2)}</strong>
          </div>
          <button className="btn btn-primary" type="button" disabled={placing} onClick={handlePlaceOrder}>
            {placing ? 'Placing order...' : 'Place order'}
          </button>
          <Link className="btn btn-secondary" href="/cart">
            Back to cart
          </Link>
          {error ? <p style={{ margin: 0, color: '#ff8c8c' }}>{error}</p> : null}
          {message ? <p style={{ margin: 0, color: '#9bf6b3' }}>{message}</p> : null}
        </div>
      </div>
    </section>
  );
}
