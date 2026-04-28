import { ContactForm } from '@/components/contact-form';
import { SiteShell } from '@/components/site-shell';

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="container section">
        <div className="checkout-layout">
          <ContactForm />
          <div className="soft-card" style={{ padding: '1.5rem' }}>
            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&h=1000&fit=crop"
              alt="Contact editorial mood"
              style={{ width: '100%', minHeight: '32rem', objectFit: 'cover', borderRadius: 28 }}
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}