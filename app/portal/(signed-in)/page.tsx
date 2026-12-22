import { DashboardStats } from "@/components/portal/dashboard-stats"
import { RecentAudits } from "@/components/portal/recent-audits"
import { WellSummary } from "@/components/portal/well-summary"
import { ActivityFeed } from "@/components/portal/activity-feed"
import { requireViewer } from "@/lib/session"

// Live data on every request — never serve a stale prerender
export const dynamic = "force-dynamic"

export default async function PortalPage() {
  const viewer = await requireViewer()
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here&apos;s an overview of your audit activity.</p>
      </div>

      <DashboardStats viewer={viewer} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RecentAudits viewer={viewer} />
          {/* Wells aren't tied to a client yet, so only admins see the list. */}
          {viewer.isAdmin && <WellSummary />}
        </div>
        <div>
          <ActivityFeed viewer={viewer} />
        </div>
      </div>
    </div>
  )
}
