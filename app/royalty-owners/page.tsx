import type { Metadata } from "next"
import { AudiencePage } from "@/components/marketing/audience-page"

export const metadata: Metadata = {
  title: "Royalty check audits",
  description:
    "Find out whether your oil royalty checks use the right decimal, volumes and deductions, then have it tracked every month. For mineral owners, heirs and family trusts.",
}

export default function Page() {
  return (
    <AudiencePage
      kind="royalty"
      title="Find out if your royalty check is right"
      intro="Your check statement shows what the operator decided to pay. We compare it with your division order, your lease and the state’s production records, and show you where they disagree. Then we can keep watching, every month."
    />
  )
}
