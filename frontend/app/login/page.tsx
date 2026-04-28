import { LoginForm } from '@/components/login-form';
import { SiteShell } from '@/components/site-shell';

export default function LoginPage() {
  return (
    <SiteShell>
      <section className="container section">
        <div className="checkout-layout">
          <LoginForm />
          <div className="soft-card" style={{ padding: '1.5rem' }}>
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&h=1000&fit=crop"
              alt="Editorial fashion"
              style={{ width: '100%', minHeight: '32rem', objectFit: 'cover', borderRadius: 28 }}
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}