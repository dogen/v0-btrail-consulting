import { ChevronDown } from "lucide-react"
import type { Question } from "@/lib/marketing-content"
import { Section } from "./section"

export function FaqSection({
  questions,
  className,
}: {
  questions: Question[]
  className?: string
}) {
  return (
    <Section id="faq" title="Questions owners ask" className={className}>
      {questions.map((item, i) => (
        <details key={item.q} open={i === 0} className="group border-t border-input">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[19px] font-bold leading-snug [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <p className="max-w-[66ch] pb-6">{item.a}</p>
        </details>
      ))}
    </Section>
  )
}
