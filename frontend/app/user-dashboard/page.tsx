import { SiteShell } from '@/components/site-shell';
import { UserDashboardPanel } from '@/components/user-dashboard-panel';

export default function UserDashboardPage() {
  return (
    <SiteShell>
      <section className="container section">
        <UserDashboardPanel />
      </section>
    </SiteShell>
  );
}
