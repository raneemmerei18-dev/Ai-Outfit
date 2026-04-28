import { SiteShell } from '@/components/site-shell';
import { ProductsPageClient } from '@/components/products-page-client';
import { loadProducts } from '@/lib/storefront';

export default async function ProductsPage() {
  const products = await loadProducts();

  return (
    <SiteShell>
      <ProductsPageClient products={products} />
    </SiteShell>
  );
}