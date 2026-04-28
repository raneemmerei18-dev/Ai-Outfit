"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { readSession, clearSession } from '@/lib/session';
import { AuthSession } from '@/lib/types';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<AuthSession | null>(null);

  useEffect(() => {
    setSession(readSession());

    const onStorage = () => setSession(readSession());
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', onStorage);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('storage', onStorage);
      }
    };
  }, []);

  function handleLogout() {
    clearSession();
    setSession(null);
    router.push('/login');
  }

  return (
    <div className="page-shell">
      <header className="nav container">
        <div className="glass nav-inner">
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <strong style={{ fontSize: '1.1rem', letterSpacing: '-0.04em' }}>StyleMatch</strong>
            <span className="muted" style={{ fontSize: '0.85rem' }}>
              Fashion with a pulse
            </span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            <Link href="/products">Shop</Link>
            <Link href="/cart">Cart</Link>
            <Link href="/checkout">Checkout</Link>

            {session?.profile?.role && !['admin', 'manager'].includes(session.profile.role) && (
              <Link href="/user-dashboard">User Dashboard</Link>
            )}

            {session?.profile?.role && ['admin', 'manager'].includes(session.profile.role) && (
              <Link href="/dashboard">Admin Dashboard</Link>
            )}

            {!session && <Link href="/login">Login</Link>}
            {!session && <Link href="/signup">Signup</Link>}

            <Link href="/contact">Contact</Link>

            {session && (
              <button onClick={handleLogout} className="btn-logout" style={{ marginLeft: 8 }}>
                Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="footer container">
        <div className="glass footer-inner">
          <strong>ACC</strong>
          <span className="muted">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}