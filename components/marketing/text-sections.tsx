import Link from "next/link"
import type { OwnerKind } from "@/lib/marketing-content"
import { documents } from "@/lib/marketing-content"
import { Section } from "./section"

function Columns({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className={`grid gap-x-10 gap-y-7 ${items.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="mb-2 text-[21px] font-bold leading-tight">{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  )
}

export function HowItWorks() {
  return (
    <Section id="how" title="How it works">
      <Columns
        items={[
          {
            title: "Free review",
            body: "We look at a few recent statements and tell you whether an audit is likely to be worth the cost. We ask only for the pages we need.",
          },
          {
            title: "Audit",
            body: "Software reads every line and does the arithmetic. A person checks each finding against the source document.",
          },
          {
            title: "Recovery",
            body: "The report goes to you alone. You decide what the operator sees, and we help you respond to what comes back.",
          },
          {
            title: "Monthly tracking",
            body: "If you want it, we read every new statement, question the line items that don’t belong, and send you a report each month.",
          },
        ]}
      />
    </Section>
  )
}

export function DocumentsSection({ kind }: { kind: OwnerKind }) {
  return (
    <Section title="What to have on hand" className="lg:pt-0">
      <Columns items={documents[kind].map((d) => ({ title: d.name, body: d.why }))} />
      <p className="mt-8 max-w-[66ch]">
        Don’t send anything yet. We’ll set up a private portal account for you first. If your statements come from an online portal, tell us which one,
        because its terms may limit how they can be shared.
      </p>
    </Section>
  )
}

export function PricingSection() {
  return (
    <Section id="price" title="What it costs" className="bg-accent text-accent-foreground">
      <p className="mb-5 text-[clamp(2rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]">
        <span className="block">$1,500 flat</span>
        <span className="block text-balance">plus 20% of money you actually collect</span>
      </p>
      <p className="max-w-[62ch]">
        The review is free. The flat fee covers the audit and applies even if we find nothing. The
        20% applies only to money recovered from the audit, and is owed only after the operator pays
        you.
      </p>
      <div className="mt-9 max-w-[62ch] border-t border-white/50 pt-5">
        <h3 className="mb-2 text-[clamp(1.5rem,2.4vw,2.1rem)] font-bold leading-tight tracking-[-0.025em]">
          Monthly tracking: $300 a month
        </h3>
        <p>
          Optional, after the audit, for owners with fewer than 20 wells. It covers reading each new
          statement, a written report every month, and direct access to the person who prepared it.
          If you have 20 wells or more, we’ll quote a price after the free review.
        </p>
      </div>
    </Section>
  )
}

export function OwnersOnly() {
  return (
    <Section title="We used to work for operators. Now we work for owners." className="lg:pb-0">
      <p className="max-w-[62ch] text-[21px] leading-[1.45]">
        We’ve seen from the operator’s side how decimals get set and checks go out. Now we use that
        experience for the people who receive the check or the bill.
      </p>
    </Section>
  )
}

export function AboutSection() {
  return (
    <Section id="who" title="Who does the work">
      <h3 className="mb-2 text-[21px] font-bold leading-tight">Austin Fay, founder</h3>
      <p className="max-w-[62ch]">
        I started in division orders in 2018: reviewing title opinions, clearing up title
        problems, and running title by hand in Western North Dakota courthouses. I started Btrail
        because the records that show an underpayment rarely sit in the same place. You’ll work with
        me directly, from the first review through each monthly report.
      </p>
    </Section>
  )
}

const protections = [
  {
    title: "Only you and Btrail can see your audit",
    body: "We create each portal account ourselves. Your account opens your audits and no one else’s.",
  },
  {
    title: "Encrypted on the way and in storage",
    body: "Your uploads travel over an encrypted connection and are stored encrypted with Neon, our database provider.",
  },
  {
    title: "Not used to train AI",
    body: "An AI service from Anthropic reads your documents. Its terms bar it from training models on what we send.",
  },
  {
    title: "Never sold, never passed to an operator",
    body: "We use your records only for the work you hire us to do. Findings go to you, and to no one else unless you ask or the law requires it.",
  },
  {
    title: "Checked by a person",
    body: "Software does the arithmetic. No finding reaches your report until a person has checked it against the document.",
  },
  {
    title: "Deleted when you ask",
    body: "Delete a document yourself in the portal, or email us and we’ll delete everything. If the law makes us keep something, we’ll tell you what and why.",
  },
]

export function RecordsSection() {
  return (
    <Section
      id="records"
      title="Your records stay under strict control"
      className="bg-primary text-primary-foreground"
    >
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {protections.map((item) => (
          <div key={item.title} className="border-t border-white/40 pt-4">
            <h3 className="mb-2 text-[21px] font-bold leading-tight">{item.title}</h3>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
      <p className="mt-9">
        <Link href="/privacy" className="font-bold underline underline-offset-[5px]">
          Read exactly who handles your records
        </Link>
      </p>
    </Section>
  )
}
