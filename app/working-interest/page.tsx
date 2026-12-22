import type { Metadata } from "next"
import { AudiencePage } from "@/components/marketing/audience-page"

export const metadata: Metadata = {
  title: "Joint interest bill audits",
  description:
    "Check your joint interest bills for the wrong interest, repeat charges and costs your operating agreement doesn’t allow, with monthly tracking. For working-interest owners.",
}

export default function Page() {
  return (
    <AudiencePage
      kind="working"
      title="Check the bill before your time to question it runs out"
      intro="We compare your joint interest bills with your operating agreement and ownership records, line by line. You get a written list of exceptions for the operator, and we can keep reading every new bill as it arrives."
    />
  )
}
