import { DashboardPanel } from '@/components/dashboard-panel';
import { SiteShell } from '@/components/site-shell';
import { loadCategories, loadProducts } from '@/lib/storefront';

export default async function DashboardPage() {
  const [categories, products] = await Promise.all([loadCategories(), loadProducts()]);

  return (
    <SiteShell>
      <section className="container section">
        <DashboardPanel categories={categories} products={products} />
      </section>
    </SiteShell>
  );
}