import type { Metadata } from "next"
import { LegalPage } from "@/components/marketing/legal-page"

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using the Btrail website.",
}

export default function Page() {
  return (
    <LegalPage title="Terms" updated="December 22, 2026">
      <h2>What this website is</h2>
      <p>
        This website describes the services of Btrail Revenue Consulting. It is general information,
        not legal, tax or investment advice. Btrail is not a law firm.
      </p>
      <h2>When you become a client</h2>
      <p>
        Using this website or asking for a free review doesn’t make you a client. Audit work starts
        only after you and Btrail sign a written agreement. If that agreement and this website
        differ, the agreement applies.
      </p>
      <h2>Prices and examples</h2>
      <p>
        Prices shown here may change before you sign an agreement. The sample statements and reports
        are fictional and don’t predict what an audit of your records would find.
      </p>
      <h2>Deadlines</h2>
      <p>
        Contacting us doesn’t stop or extend any deadline for questioning a payment or a charge. If
        you think a deadline is close, talk to an attorney.
      </p>
      <h2>Client portal</h2>
      <p>
        Keep your portal password private, and upload only documents you have the right to share.
      </p>
      <h2>Questions</h2>
      <p>
        Email <a href="mailto:austin@btrail.io">austin@btrail.io</a>.
      </p>
    </LegalPage>
  )
}
