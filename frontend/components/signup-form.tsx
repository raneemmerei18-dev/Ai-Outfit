'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerAndLogin } from '@/lib/api';
import { clearSession, saveSession } from '@/lib/session';

export function SignupForm() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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

        if (password !== confirmPassword) {
          setLoading(false);
          setError('Password confirmation does not match.');
          return;
        }

        try {
          const session = await registerAndLogin({ username, email, password });
          saveSession(session);
          router.push(session.profile.role === 'admin' || session.profile.role === 'manager' ? '/dashboard' : '/user-dashboard');
        } catch {
          clearSession();
          setError('Signup failed. Use a new username and a stronger password (8+ chars).');
        } finally {
          setLoading(false);
        }
      }}
    >
      <span className="eyebrow">Create account</span>
      <h1 className="hero-title" style={{ fontSize: 'clamp(2.4rem, 4vw, 4rem)' }}>
        Start your style profile.
      </h1>
      <p className="muted" style={{ lineHeight: 1.8 }}>
        New users sign up here first, then they are logged in automatically and redirected to their own dashboard.
      </p>
      <input className="input" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Username" required />
      <input className="input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" required />
      <input className="input" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" minLength={8} required />
      <input
        className="input"
        type="password"
        value={confirmPassword}
        onChange={(event) => setConfirmPassword(event.target.value)}
        placeholder="Confirm password"
        minLength={8}
        required
      />
      {error ? <p style={{ margin: 0, color: '#ff8c8c' }}>{error}</p> : null}
      <button className="btn btn-primary" type="submit" disabled={loading}>
        {loading ? 'Creating account...' : 'Sign up'}
      </button>
      <p className="muted" style={{ margin: 0 }}>
        Already have an account? <Link href="/login">Go to login</Link>
      </p>
    </form>
  );
}
