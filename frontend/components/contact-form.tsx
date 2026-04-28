'use client';

import { useState } from 'react';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="soft-card"
      style={{ padding: '1.5rem', display: 'grid', gap: '1rem' }}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <span className="eyebrow">Contact us</span>
      <h1 className="hero-title" style={{ fontSize: 'clamp(2.4rem, 4vw, 4rem)' }}>
        We keep the experience human.
      </h1>
      <p className="muted" style={{ lineHeight: 1.8 }}>
        This form is now interactive on the frontend and can later be connected to the Django contact endpoint.
      </p>
      <input className="input" placeholder="Your name" />
      <input className="input" placeholder="Email" />
      <textarea className="textarea" placeholder="Tell us what you need" rows={6} />
      <button className="btn btn-primary" type="submit">
        Send message
      </button>
      {submitted ? <p style={{ margin: 0, color: 'var(--accent)' }}>Message captured on the frontend.</p> : null}
    </form>
  );
}