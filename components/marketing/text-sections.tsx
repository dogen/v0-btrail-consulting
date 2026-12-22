import type { OwnerKind } from "@/lib/marketing-content"
import { documents } from "@/lib/marketing-content"
import { Section } from "./section"

function Columns({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="grid gap-x-10 gap-y-7 md:grid-cols-3">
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
            body: "We look at a few recent statements and tell you whether an audit is likely to be worth the cost.",
          },
          {
            title: "Audit",
            body: "Software reads every line and does the arithmetic. A person checks each finding against the source document.",
          },
          {
            title: "Recovery",
            body: "You take the report to the operator with our help, and we help you respond to what comes back.",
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
        Don’t send anything yet. If your statements come from an online portal, tell us which one,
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
        20% is owed only after the operator pays you.
      </p>
    </Section>
  )
}

export function OwnersOnly() {
  return (
    <Section title="We work for owners, never operators" className="lg:pb-0">
      <p className="max-w-[62ch] text-[21px] leading-[1.45]">
        Operators have accountants. Btrail’s only clients are the people on the receiving end of the
        check or the bill.
      </p>
    </Section>
  )
}

export function AboutSection() {
  return (
    <Section id="who" title="Who does the work">
      <h3 className="mb-2 text-[21px] font-bold leading-tight">Austin Fay, founder</h3>
      <p className="max-w-[62ch]">
        I’ve worked in division orders since 2018: reviewing title opinions, clearing up title
        problems, and running title by hand in Western North Dakota courthouses. I started Btrail
        because the records that show an underpayment rarely sit in the same place.
      </p>
    </Section>
  )
}

export function RecordsSection() {
  return (
    <Section id="records" title="Where your records go" className="border-t border-input">
      <Columns
        items={[
          {
            title: "Stored",
            body: "Files you upload are stored with Neon, our cloud database provider.",
          },
          {
            title: "Read",
            body: "An AI service from Anthropic reads them. A person checks every finding.",
          },
          {
            title: "Used",
            body: "Only for your audit. Findings go to you, and to no one else unless you ask.",
          },
        ]}
      />
    </Section>
  )
}
