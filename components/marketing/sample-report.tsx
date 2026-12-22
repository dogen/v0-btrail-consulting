import { FICTIONAL, type Report } from "@/lib/marketing-content"
import { Section } from "./section"

export function SampleReport({ report }: { report: Report }) {
  const rows = [
    ["What did we check?", report.checked],
    ["What did we find?", report.found],
    ["What is it worth?", null],
    ["What happens next?", report.next],
  ] as const
  return (
    <Section id="report" title="The first page of your report answers four questions" className="bg-muted">
      <article className="bg-card p-6 shadow-[0_14px_34px_-18px_rgb(21_23_28/0.35)] sm:p-11">
        <header className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-b-2 border-foreground pb-3">
          <span className="font-bold">Audit report</span>
          <span>{report.subject}</span>
        </header>
        <dl>
          {rows.map(([question, answer]) => (
            <div
              key={question}
              className="grid gap-x-6 gap-y-1 border-b border-border py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
            >
              <dt className="font-bold">{question}</dt>
              <dd>
                {answer ?? (
                  <>
                    <strong className="mb-1 block text-[40px] leading-none tracking-[-0.03em] text-accent">
                      {report.worth}
                    </strong>
                    {report.worthDetail}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <footer className="pt-4 text-sm">{FICTIONAL}</footer>
      </article>
    </Section>
  )
}
