import { SiteShell } from '@/components/site-shell';
import { CheckoutPageClient } from '@/components/checkout-page-client';

export default function CheckoutPage() {
  return (
    <SiteShell>
      <CheckoutPageClient />
    </SiteShell>
  );
}