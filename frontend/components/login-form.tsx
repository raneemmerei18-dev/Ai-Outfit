'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/api';
import { clearSession, saveSession } from '@/lib/session';

export function LoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  return (
    <form
      className="soft-card"
      style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}
      onSubmit={async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');

        try {
          const session = await login(username, password);
          saveSession(session);
          router.push(session.profile.role === 'admin' || session.profile.role === 'manager' ? '/dashboard' : '/user-dashboard');
        } catch {
          clearSession();
          setError('Login failed. Check your username and password.');
        } finally {
          setLoading(false);
        }
      }}
    >
      <span className="eyebrow">Authentication</span>
      <h1 className="hero-title" style={{ fontSize: 'clamp(2.4rem, 4vw, 4rem)' }}>
        Sign in with style.
      </h1>
      <p className="muted" style={{ lineHeight: 1.8 }}>
        This form talks to Django JWT login and sends admin users to the frontend dashboard.
      </p>
      <input className="input" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Username" />
      <input
        className="input"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Password"
      />
      {error ? <p style={{ margin: 0, color: '#ff8c8c' }}>{error}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? 'Signing in...' : 'Login'}
      </button>
      <p className="muted" style={{ margin: 0 }}>
        First time here? <Link href="/signup">Create an account</Link>
      </p>
    </form>
  );
}