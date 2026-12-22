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
        choose to enter, such as your well location and message.
      </p>
      <p>
        If you become a client, we also hold your portal account details and the documents you give
        us, such as check statements, division orders, leases and joint interest bills. We ask only
        for what the audit needs.
      </p>
      <h2>Who can see it</h2>
      <p>
        You and Btrail. We create every portal account ourselves, and each client’s account opens
        only that client’s audits. We never give your records or findings to an operator, a buyer or
        another client unless you ask us to.
      </p>
      <h2>What we use it for</h2>
      <p>
        We use contact details to answer you. We use your documents to do your audit,
        and your monthly tracking if you sign up for it. We don’t sell
        your information or use it for advertising.
      </p>
      <h2>Who handles it for us</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Netlify hosts this website and may log technical details such as your IP address.</li>
        <li>AgentMail and Google deliver and store email, including contact form messages.</li>
        <li>
          An AI assistant that helps us manage email also gets a copy of each contact form message.
          It runs on outside AI services, so please don’t put account numbers or other sensitive
          details in the form.
        </li>
        <li>
          Neon stores portal accounts and the documents you upload. Connections are encrypted, and
          so is the stored data.
        </li>
        <li>
          Anthropic provides the AI service that reads audit documents. Its commercial terms bar it
          from training models on them. It normally deletes them within 30 days, but may keep them
          longer to investigate misuse or meet a legal duty.
        </li>
      </ul>
      <p>
        We may also work with your documents on Btrail’s own computers during an audit. We don’t
        share them with anyone else unless you ask us to or the law requires it.
      </p>
      <h2>Cookies</h2>
      <p>
        The client portal uses a cookie to keep you signed in. The public pages don’t use
        advertising or analytics cookies.
      </p>
      <h2>Seeing, correcting and deleting your records</h2>
      <p>
        You can delete any document you’ve uploaded from its audit page in the portal. To see, correct
        or delete anything else we hold about you, email{" "}
        <a href="mailto:austin@btrail.io">austin@btrail.io</a>. When we
        delete something, copies in our providers’ backups are removed on their normal schedule. If
        a legal or accounting duty makes us keep a record, we’ll tell you which one and why.
      </p>
    </LegalPage>
  )
}
