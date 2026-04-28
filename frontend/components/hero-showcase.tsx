export function HeroShowcase() {
  return (
    <div className="hero-showcase glass grid-lines">
      <div className="hero-card card-a soft-card">
        <div className="pill">Drop 01 · New season</div>
        <h3 style={{ margin: '0.9rem 0 0.5rem', fontSize: '1.5rem', letterSpacing: '-0.04em' }}>
          Vapor satin with sculpted lines.
        </h3>
        <p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>
          A visual language designed to feel editorial instead of generic e-commerce.
        </p>
      </div>
      <div className="hero-card card-b soft-card">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&h=500&fit=crop"
          alt="Featured fashion look"
          style={{ width: '100%', height: '10rem', objectFit: 'cover', borderRadius: 18 }}
        />
        <p className="muted" style={{ margin: '0.8rem 0 0' }}>
          Quick add · 1 tap checkout · live stock cues
        </p>
      </div>
      <div className="hero-card card-c soft-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'end' }}>
          <div>
            <span className="eyebrow">Trending now</span>
            <h3 style={{ margin: '0.65rem 0 0', fontSize: '1.3rem', letterSpacing: '-0.04em' }}>
              Midnight layering built for motion.
            </h3>
          </div>
          <strong style={{ color: 'var(--accent)' }}>4.9</strong>
        </div>
      </div>
    </div>
  );
}