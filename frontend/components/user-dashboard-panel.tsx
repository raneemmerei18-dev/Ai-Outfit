'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearSession, readSession } from '@/lib/session';
import { orders } from '@/lib/mock-data';
import { AuthProfile } from '@/lib/types';

export function UserDashboardPanel() {
  const router = useRouter();
  const [profile, setProfile] = useState<AuthProfile | null>(null);

  useEffect(() => {
    const session = readSession();
    if (!session) {
      router.replace('/login');
      return;
    }

    if (session.profile.role === 'admin' || session.profile.role === 'manager') {
      router.replace('/dashboard');
      return;
    }

    setProfile(session.profile);
  }, [router]);

  if (!profile) {
    return <p className="muted">Loading your dashboard...</p>;
  }

  return (
    <div className="page-header">
      <span className="eyebrow">User dashboard</span>
      <h1 className="hero-title" style={{ fontSize: 'clamp(2.6rem, 5vw, 4.8rem)' }}>
        Welcome back, {profile.username}.
      </h1>

      <div className="checkout-layout" style={{ marginTop: '1.5rem' }}>
        <div className="soft-card" style={{ padding: '1.4rem', display: 'grid', gap: '0.9rem' }}>
          <span className="eyebrow">Profile</span>
          <input className="input" value={profile.username} readOnly />
          <input className="input" value={profile.email ?? ''} readOnly />
          <input className="input" value={profile.phone ?? ''} readOnly />
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => {
              clearSession();
              router.push('/login');
            }}
          >
            Logout
          </button>
        </div>
        <div className="soft-card" style={{ padding: '1.4rem', display: 'grid', gap: '0.9rem' }}>
          <span className="eyebrow">Recent orders</span>
          {orders.map((order) => (
            <div key={order.id} className="glass" style={{ padding: '1rem', borderRadius: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <strong>{order.number}</strong>
                  <p className="muted" style={{ margin: '0.3rem 0 0' }}>
                    {order.status}
                  </p>
                </div>
                <strong style={{ color: 'var(--accent)' }}>{order.total}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
