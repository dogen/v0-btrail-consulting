import Link from "next/link"
import { Section } from "./section"

const paths = [
  {
    href: "/royalty-owners",
    title: "I get royalty checks",
    body: "For mineral owners, heirs and family trusts. We check that you were paid on the right decimal, volume and deductions.",
    link: "Royalty check audits",
  },
  {
    href: "/working-interest",
    title: "I get billed for my share of costs",
    body: "For working-interest owners. We check your joint interest bills for the wrong interest, repeat charges and costs your agreement doesn’t allow.",
    link: "Joint interest audits",
  },
]

export function AudienceSplit() {
  return (
    <Section title="Which one lands in your mailbox?">
      <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
        {paths.map((path) => (
          <Link key={path.href} href={path.href} className="group block border-t-2 border-foreground pt-4">
            <h3 className="mb-2 text-[21px] font-bold leading-tight">{path.title}</h3>
            <p>{path.body}</p>
            <span className="mt-4 inline-block font-bold text-accent underline underline-offset-[5px] group-hover:decoration-[3px]">
              {path.link}
            </span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
