import { FICTIONAL, type MonthlyReport } from "@/lib/marketing-content"
import { Section } from "./section"

const services = [
  {
    title: "One person who knows your wells",
    body: "You work with Austin directly. Ask a question about a statement and get an answer from the person who read it.",
  },
  {
    title: "Judgment, not just math",
    body: "A charge can add up correctly and still be wrong. We question egregious line items: costs that are inflated, unexplained or don’t belong to your well.",
  },
  {
    title: "Nothing gets dropped",
    body: "We keep a running record of every open issue, what the operator said, and what to do next, until it’s settled.",
  },
]

export function MonthlyTracking({ report }: { report: MonthlyReport }) {
  return (
    <Section id="tracking" title="After the audit, we keep watch every month">
      <p className="max-w-[62ch] text-[21px] leading-[1.45]">
        Btrail isn’t only a one-time check of the math. Our concierge tracking service reads every
        statement as it comes in and sends you a plain-English report each month.
      </p>
      <div className="mt-9 grid gap-x-10 gap-y-7 md:grid-cols-3">
        {services.map((service) => (
          <div key={service.title}>
            <h3 className="mb-2 text-[21px] font-bold leading-tight">{service.title}</h3>
            <p>{service.body}</p>
          </div>
        ))}
      </div>

      <article className="mt-12 border border-foreground p-6 sm:p-9">
        <header className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b-2 border-foreground pb-3">
          <h3 className="font-bold">Monthly report</h3>
          <span>{report.subject}</span>
        </header>
        <p className="border-b border-border py-4 text-lg font-bold leading-snug">{report.summary}</p>
        <ul>
          {report.lines.map((line) => (
            <li
              key={line.well}
              className="grid gap-x-6 gap-y-1 border-b border-border py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]"
            >
              <span className="font-bold">{line.well}</span>
              <div>
                <p>{line.saw}</p>
                <p className={line.flagged ? "mt-1.5 font-hand text-[19px] leading-snug text-accent" : "mt-1.5"}>
                  {line.action}
                </p>
              </div>
              <span className={line.flagged ? "font-bold text-accent md:text-right" : "md:text-right"}>
                {line.amount}
              </span>
            </li>
          ))}
        </ul>
        <footer className="pt-4 text-sm">{FICTIONAL}</footer>
      </article>
    </Section>
  )
}
