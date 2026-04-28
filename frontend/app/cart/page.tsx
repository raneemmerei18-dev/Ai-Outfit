import { CartPageClient } from '@/components/cart-page-client';
import { SiteShell } from '@/components/site-shell';

export default function CartPage() {
  return (
    <SiteShell>
      <CartPageClient />
    </SiteShell>
  );
}