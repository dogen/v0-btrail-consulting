import type { Metadata } from "next"
import { LegalPage } from "@/components/marketing/legal-page"

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Btrail collects, who handles it, and what it is used for.",
}

export default function Page() {
  return (
    <LegalPage title="Privacy" updated="December 22, 2026">
      <h2>What we collect</h2>
      <p>
        When you use the contact form, we receive your name, email address, and anything else you
        choose to enter, such as your phone number, well location and message.
      </p>
      <p>
        If you become a client, we also hold your portal account details and the documents you give
        us, such as check statements, division orders, leases and joint interest bills.
      </p>
      <h2>What we use it for</h2>
      <p>
        We use contact details to answer you. We use your documents to do your audit. We don’t sell
        your information or use it for advertising.
      </p>
      <h2>Who handles it for us</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Netlify hosts this website and may log technical details such as your IP address.</li>
        <li>AgentMail and Google deliver and store email, including contact form messages.</li>
        <li>Neon stores portal accounts and the documents you upload.</li>
        <li>Anthropic provides the AI service that reads audit documents.</li>
      </ul>
      <p>
        We don’t share your findings with anyone else unless you ask us to or the law requires it.
      </p>
      <h2>Cookies</h2>
      <p>
        The client portal uses a cookie to keep you signed in. The public pages don’t use
        advertising or analytics cookies.
      </p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete what we hold about you, email{" "}
        <a href="mailto:austin@btrail.io">austin@btrail.io</a>. We may need to keep some records to
        meet legal or accounting duties, and we’ll tell you if that applies.
      </p>
    </LegalPage>
  )
}
